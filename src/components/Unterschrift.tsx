import { useEffect, useRef, useState } from 'react'
import { IconStift, IconZuruecksetzen } from './Icons'

/** Unterschriftenfeld: mit Finger, Stift oder Maus unterschreiben. */
export default function Unterschrift({
  label,
  wert,
  onChange,
  gesperrt = false,
}: {
  label: string
  wert: string
  onChange: (dataUrl: string) => void
  gesperrt?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const zeichnet = useRef(false)
  const letzter = useRef<{ x: number; y: number } | null>(null)
  const [bearbeitenState, setBearbeiten] = useState(!wert)
  const bearbeiten = bearbeitenState && !gesperrt

  useEffect(() => {
    if (!bearbeiten) return
    const c = canvasRef.current!
    const r = c.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    c.width = r.width * dpr
    c.height = r.height * dpr
    const ctx = c.getContext('2d')!
    ctx.scale(dpr, dpr)
    ctx.lineWidth = 2.2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.strokeStyle = '#1b2a8a'
  }, [bearbeiten])

  function punkt(e: React.PointerEvent) {
    const r = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  function start(e: React.PointerEvent) {
    zeichnet.current = true
    letzter.current = punkt(e)
    canvasRef.current!.setPointerCapture(e.pointerId)
  }

  function bewegen(e: React.PointerEvent) {
    if (!zeichnet.current || !letzter.current) return
    const ctx = canvasRef.current!.getContext('2d')!
    const p = punkt(e)
    ctx.beginPath()
    ctx.moveTo(letzter.current.x, letzter.current.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    letzter.current = p
  }

  function ende() {
    if (!zeichnet.current) return
    zeichnet.current = false
    letzter.current = null
    onChange(canvasRef.current!.toDataURL('image/png'))
  }

  function loeschen() {
    onChange('')
    setBearbeiten(true)
    const c = canvasRef.current
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height)
  }

  return (
    <div className="unterschrift">
      <div className="unterschrift-kopf">
        <span className="feld-label"><IconStift size={16} />{label}</span>
        {!gesperrt && (wert || bearbeiten) && (
          <button type="button" className="text-knopf" onClick={loeschen}>
            <IconZuruecksetzen size={14} /> Neu
          </button>
        )}
      </div>
      {bearbeiten ? (
        <canvas
          ref={canvasRef}
          className="unterschrift-flaeche"
          onPointerDown={start}
          onPointerMove={bewegen}
          onPointerUp={ende}
          onPointerCancel={ende}
          aria-label={`${label} – hier unterschreiben`}
        />
      ) : wert ? (
        <img src={wert} alt={label} className="unterschrift-flaeche" />
      ) : (
        <div className="unterschrift-flaeche unterschrift-fehlt">Nicht unterschrieben</div>
      )}
      {bearbeiten && !wert && <span className="unterschrift-hinweis">Hier unterschreiben</span>}
    </div>
  )
}
