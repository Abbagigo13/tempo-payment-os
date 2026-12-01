import { useEffect, useRef } from 'react'

const CELL_W = 11
const CELL_H = 15

/** Decorative field of "$" glyphs that slowly shifts. Purely visual. */
export function GlyphBand() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const grid = { cols: 0, rows: 0, cells: new Uint8Array(0) }
    let timer: ReturnType<typeof setInterval> | undefined

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.font = '11px "JetBrains Mono", monospace'
      ctx.textBaseline = 'top'
      const { cols, rows, cells } = grid
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const v = cells[r * cols + c]
          ctx.fillStyle = v ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.09)'
          ctx.fillText(v ? '$' : '/', c * CELL_W, r * CELL_H)
        }
      }
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cols = Math.ceil(width / CELL_W)
      const rows = Math.ceil(height / CELL_H)
      const cells = new Uint8Array(cols * rows)
      grid.cols = cols
      grid.rows = rows
      grid.cells = cells
      for (let i = 0; i < cells.length; i++) {
        const col = i % cols
        // Density grows toward the edges, thinner in the middle.
        const edge = Math.abs(col / cols - 0.5) * 2
        cells[i] = Math.random() < 0.04 + edge * 0.22 ? 1 : 0
      }
      draw()
    }

    resize()
    window.addEventListener('resize', resize)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) {
      timer = setInterval(() => {
        const { cells } = grid
        for (let n = 0; n < Math.max(6, cells.length / 90); n++) {
          const i = Math.floor(Math.random() * cells.length)
          cells[i] = cells[i] ? 0 : 1
        }
        draw()
      }, 160)
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (timer) clearInterval(timer)
    }
  }, [])

  return (
    <div className="h-40 border-y border-white/10 sm:h-44" aria-hidden="true">
      <canvas ref={ref} className="h-full w-full" />
    </div>
  )
}
