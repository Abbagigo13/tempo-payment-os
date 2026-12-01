import { useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./dashboard.css";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Payments from "./pages/Payments";
import Policies from "./pages/Policies";
import Automation from "./pages/Automation";
import Developers from "./pages/Developers";
import { usePayments } from "./hooks/usePayments";
import { usePolicies } from "./hooks/usePolicies";
import { useActivity } from "./hooks/useActivity";
import { useWorkflows } from "./hooks/useWorkflows";
import { useTempoStatus } from "./hooks/useTempoStatus";
import { useWallet } from "./hooks/useWallet";
import { useVault } from "./hooks/useVault";
import { sendTip20Transfer } from "./lib/wallet";
import { vaultPaymentsAsRecords } from "./lib/vaultPayments";
import { clearStored } from "./lib/storage";

const PAGE_IDS = ["payments", "policies", "automation", "developers"];

// /app -> dashboard, /app/payments -> payments, and so on.
function pageFromPath(pathname) {
  const segment = pathname.replace(/^\/app\/?/, "").split("/")[0];
  return PAGE_IDS.includes(segment) ? segment : "dashboard";
}

export default function DashboardApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const activePage = pageFromPath(location.pathname);
  const setActivePage = useCallback(
    (id) => {
      navigate(id === "dashboard" ? "/app" : `/app/${id}`);
      window.scrollTo({ top: 0 });
    },
    [navigate]
  );

  const { policies, togglePolicy } = usePolicies();
  const activity = useActivity();
  const {
    payments,
    addPayment,
    runWorkflow,
    simulatePayment,
    checkPayment,
    recordTransfer,
    recordBlockedTransfer,
  } = usePayments(policies, activity);
  const { workflows, toggleWorkflow, markRun } = useWorkflows();
  const tempo = useTempoStatus();
  const wallet = useWallet();

  // One shared read of the on-chain vault, used by the Dashboard panel and
  // the Payments page, so the chain is not re-read on every page visit.
  const vault = useVault();
  const vaultPayments = useMemo(
    () => vaultPaymentsAsRecords(vault.state),
    [vault.state]
  );

  // Clear all saved demo data, then reload so the app starts again from
  // the sample data.
  function handleReset() {
    const confirmed = window.confirm(
      "Reset demo data? This clears the saved payment history, activity feed, policy settings and workflow state, and restores the sample data. Nothing on-chain is affected."
    );
    if (!confirmed) return;
    clearStored("payments:v1");
    clearStored("activity:v1");
    clearStored("policies:v1");
    clearStored("workflows:v1");
    window.location.reload();
  }

  // Wallet transfers go through the policy engine before anything is
  // sent to the wallet, and are recorded in the payment history after.
  async function handleWalletSend(args) {
    const userMemo = String(args.memo ?? "").trim();

    const proposed = {
      recipient: args.to,
      amount: Number(args.amount),
      currency: "USD",
      memo: userMemo || `Wallet transfer (${args.tokenKey || "TIP-20"})`,
    };

    const decision = checkPayment(proposed);

    if (decision.result === "blocked") {
      recordBlockedTransfer(proposed, decision);
      return { ok: false, error: `Blocked by policy: ${decision.reason}` };
    }

    const result = await sendTip20Transfer(args);

    if (result.ok) {
      recordTransfer({
        payment: proposed,
        decision,
        status: result.confirmed ? "Completed" : "Pending",
        txHash: result.hash,
      });
    } else if (result.hash) {
      // Submitted but reverted on-chain.
      recordTransfer({
        payment: proposed,
        decision,
        status: "Failed",
        txHash: result.hash,
      });
    }

    return result;
  }

  function renderPage() {
    switch (activePage) {
      case "payments":
        return (
          <Payments
            payments={payments}
            vaultPayments={vaultPayments}
            policies={policies}
            addPayment={addPayment}
            simulatePayment={simulatePayment}
            activity={activity}
          />
        );

      case "policies":
        return <Policies policies={policies} togglePolicy={togglePolicy} />;

      case "automation":
        return (
          <Automation
            workflows={workflows}
            toggleWorkflow={toggleWorkflow}
            runWorkflow={runWorkflow}
            markRun={markRun}
            onNavigate={setActivePage}
          />
        );

      case "developers":
        return <Developers policies={policies} payments={payments} />;

      default:
        return (
          <Dashboard
            payments={payments}
            onNavigate={setActivePage}
            tempo={tempo}
            wallet={wallet}
            vault={vault}
            onSend={handleWalletSend}
            onCheckPolicy={checkPayment}
            onReset={handleReset}
          />
        );
    }
  }

  return (
    <div className="tpos app-shell">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        tempo={tempo}
      />
      <main className="main-area">
        <Topbar activePage={activePage} />
        {renderPage()}
      </main>
    </div>
  );
}
