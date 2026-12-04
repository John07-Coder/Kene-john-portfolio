import { useEffect, useRef } from 'react'

const LINES = ['KENE', 'JOHN']
const ORANGE = '#e23b12'
const MAGENTA = '#c026d3'

export default function KineticName() {
  const wrapRef = useRef(null)
  const charsRef = useRef([])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const chars = charsRef.current.filter(Boolean)
    const mouse = { x: 0.5, y: 0.5 }
    let raf = 0
    let hovering = false
    let visible = true
    let box = { left: 0, top: 0, width: 1, height: 1 }

    const paint = (now) => {
      const wave = now / 1600

      for (const el of chars) {
        const index = Number(el.dataset.i)
        const line = Number(el.dataset.li)
        const len = Number(el.dataset.len)
        const slot = index + line * 5
        const shift = Math.sin(wave - slot * 0.72)

        if (shift > 0.45) el.style.color = MAGENTA
        else if (shift > -0.2) el.style.color = ORANGE
        else el.style.color = ''

        const tilt = Math.max(0, shift) * 28
        let transform = `rotateX(${tilt.toFixed(2)}deg)`

        if (hovering) {
          const nx = (index + 0.5) / len
          const ny = (line + 0.5) / LINES.length
          const dist = Math.hypot(mouse.x - nx, (mouse.y - ny) * 1.35)
          const energy = Math.max(0, 1 - dist / 0.64)
          const lift = -energy * 12
          const rot = (nx - 0.5) * energy * 4
          const scale = 1 + energy * 0.05
          transform = `translate3d(0, ${lift.toFixed(2)}px, 0) rotateX(${tilt.toFixed(2)}deg) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        }

        el.style.transform = transform
      }

      raf = requestAnimationFrame(paint)
    }

    const start = () => {
      if (!visible) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(paint)
    }

    const stop = () => cancelAnimationFrame(raf)

    const onEnter = (event) => {
      box = wrap.getBoundingClientRect()
      hovering = true
      mouse.x = (event.clientX - box.left) / (box.width || 1)
      mouse.y = (event.clientY - box.top) / (box.height || 1)
      wrap.classList.add('kinetic--live')
    }

    const onMove = (event) => {
      mouse.x = (event.clientX - box.left) / (box.width || 1)
      mouse.y = (event.clientY - box.top) / (box.height || 1)
    }

    const onLeave = () => {
      hovering = false
      wrap.classList.remove('kinetic--live')
    }

    const onVisibility = (entries) => {
      visible = entries[0].isIntersecting
      wrap.classList.toggle('is-paused', !visible)
      if (visible) start()
      else stop()
    }

    const observer = new IntersectionObserver(onVisibility, { threshold: 0 })
    observer.observe(wrap)
    wrap.addEventListener('pointerenter', onEnter)
    wrap.addEventListener('pointermove', onMove)
    wrap.addEventListener('pointerleave', onLeave)
    start()

    return () => {
      stop()
      observer.disconnect()
      wrap.removeEventListener('pointerenter', onEnter)
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <h1 ref={wrapRef} className="kinetic hero-enter" style={{ '--d': '160ms' }}>
      {LINES.map((word, li) => (
        <span className="kinetic__line" key={word}>
          {word.split('').map((letter, i) => (
            <span
              key={`${word}-${letter}-${i}`}
              className="kinetic__char"
              style={{ '--i': li * 4 + i }}
              data-i={i}
              data-li={li}
              data-len={word.length}
              ref={(node) => {
                charsRef.current[li * 4 + i] = node
              }}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}
