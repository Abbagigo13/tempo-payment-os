export const REPO_URL = 'https://github.com/Abbagigo13/tempo-payment-os'
export const DASHBOARD_PATH = '/app'
export const TEMPO_EXPLORER = 'https://explore.testnet.tempo.xyz'

const doc = (name: string) => `${REPO_URL}/blob/main/docs/${name}.md`

export const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Developers', href: '#developers' },
  { label: 'Docs', href: '#docs' },
  { label: 'FAQs', href: '#faqs' },
]

export const STEPS = [
  {
    id: 'intent',
    title: 'Describe the payment',
    body: 'Your app prepares a payment request: recipient, amount, and an optional memo. Inputs are validated before anything else happens.',
    layer: 'YOUR APP',
  },
  {
    id: 'policy',
    title: 'Evaluate the rules',
    body: 'The policy engine checks the request against your daily limit, approval threshold, and recipient rules. Blocked beats approval, approval beats allowed, and every decision comes with a plain-English reason.',
    layer: 'POLICY ENGINE',
  },
  {
    id: 'approval',
    title: 'Route for approval',
    body: 'Payments above your threshold are held as pending until an operator signs off. Blocked requests never get created.',
    layer: 'APPROVAL ROUTING',
  },
  {
    id: 'settle',
    title: 'Settle on Tempo',
    body: 'Approved payments settle as TIP-20 transfers signed by a browser wallet on the Tempo Moderato testnet. Status and explorer links land in the activity feed.',
    layer: 'TEMPO ADAPTER',
  },
]

export const FEATURES = [
  {
    title: 'Policy engine',
    body: 'Daily spending limits, approval thresholds, and an optional approved-recipient list, evaluated before a payment is created. Covered by 14 automated tests.',
    tag: 'TESTED',
  },
  {
    title: 'Live Tempo reads',
    body: 'Chain ID, latest block, RPC latency, and TIP-20 balances read straight from the public Moderato testnet.',
    tag: 'LIVE',
  },
  {
    title: 'Wallet-signed transfers',
    body: 'Discover injected wallets through EIP-6963 and sign TIP-20 transfers with optional memos. No private keys ever touch the app.',
    tag: 'LIVE',
  },
  {
    title: 'On-chain policy vault',
    body: 'A Solidity vault that enforces a daily limit and an approval threshold inside the contract, whichever app sends the transaction.',
    tag: 'TESTNET',
  },
  {
    title: 'Workflows',
    body: 'Create reusable payment workflows, pause or resume them, and run them on demand through the same policy checks.',
    tag: 'LOCAL',
  },
  {
    title: 'Activity trail',
    body: 'Creation, policy decisions, blocked attempts, and status changes, with a full lifecycle timeline on every payment.',
    tag: 'SESSION',
  },
]

export const DOCS = [
  {
    title: 'Getting started',
    body: 'From a clean clone to a running app in three commands.',
    href: doc('getting-started'),
  },
  {
    title: 'Policy engine',
    body: 'How evaluatePayment decides: inputs, outcomes, precedence, and the 24-hour window.',
    href: doc('policy-engine'),
  },
  {
    title: 'Tempo integration',
    body: 'Network settings, TIP-20 reads, wallet-signed transfers, and receipt verification.',
    href: doc('tempo-integration'),
  },
  {
    title: 'Policy vault',
    body: 'The on-chain contract that enforces limits. Testnet demo, not audited.',
    href: doc('vault'),
  },
  {
    title: 'Demo guide',
    body: 'A ten-minute walkthrough that separates what is real from what is simulated.',
    href: doc('demo-guide'),
  },
]

export const FAQS = [
  {
    q: 'What is Tempo Payment OS?',
    a: 'A control plane that sits between an application and the Tempo network. It lets you define payment rules once, evaluate every request against them, route approvals, and keep a record of what happened.',
  },
  {
    q: 'Is it a wallet, an exchange, or a bank?',
    a: 'No. It does not hold funds or replace your wallet. It orchestrates payment workflows: intent, policy checks, approval, and execution on Tempo.',
  },
  {
    q: 'What is real today and what is simulated?',
    a: 'Network status, TIP-20 balance reads, wallet-signed transfers, and receipt verification are live on the Tempo Moderato testnet. Payments created in the dashboard and workflow runs are simulated locally, and no funds move. The demo guide has the full breakdown.',
  },
  {
    q: 'Can I use it with real funds?',
    a: 'Not yet. This is an experimental prototype on a testnet. Production use would need authentication, key custody design, duplicate-request protection, monitoring, and an independent security review.',
  },
  {
    q: 'Are the policy rules a security boundary?',
    a: 'The browser policy engine is a convenience layer: someone who bypasses the app can bypass it. The policy vault shows how a daily limit and approval threshold can be enforced inside a contract. It is a testnet demo and has not been audited.',
  },
  {
    q: 'Does it store my private keys?',
    a: 'Never. Every write is signed by your browser wallet extension. Keys are not requested, stored, or sent anywhere.',
  },
  {
    q: 'Which network does it support?',
    a: 'Tempo Moderato testnet (chain ID 42431). Check the official Tempo documentation for current network details before building a live integration.',
  },
  {
    q: 'How do I run it myself?',
    a: 'Clone the repository, install dependencies, and start the dev server. The getting started guide walks through it, and no paid service is required.',
  },
]

export const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Features', href: '#features' },
      { label: 'Developers', href: '#developers' },
      { label: 'Open dashboard', href: DASHBOARD_PATH },
    ],
  },
  {
    heading: 'Documentation',
    links: [
      { label: 'Documentation overview', href: '#docs' },
      { label: 'Getting started', href: doc('getting-started'), external: true },
      { label: 'Policy engine', href: doc('policy-engine'), external: true },
      { label: 'Tempo integration', href: doc('tempo-integration'), external: true },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'FAQs', href: '#faqs' },
      { label: 'Security and trust', href: '#security' },
      { label: 'Demo guide', href: doc('demo-guide'), external: true },
      { label: 'Policy vault', href: doc('vault'), external: true },
    ],
  },
  {
    heading: 'Project',
    links: [
      { label: 'GitHub', href: REPO_URL, external: true },
      { label: 'Tempo testnet explorer', href: TEMPO_EXPLORER, external: true },
      { label: 'Report an issue', href: `${REPO_URL}/issues`, external: true },
      { label: 'License', href: `${REPO_URL}/blob/main/LICENSE`, external: true },
    ],
  },
]
