import { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'

const themeStyles = {
  dark: {
    container: 'bg-slate-950 text-slate-100',
    button:
      'border border-white/15 bg-white/10 text-white hover:bg-white/20 focus-visible:ring-white/70 focus-visible:ring-offset-slate-900/30 backdrop-blur-sm',
    topGradient: 'from-slate-950 via-slate-950/70',
    bottomGradient: 'from-slate-950 via-slate-950/60',
  },
  light: {
    container: 'bg-white text-slate-900',
    button:
      'border border-slate-200 bg-white/80 text-slate-900 hover:bg-white focus-visible:ring-blue-400 focus-visible:ring-offset-white backdrop-blur-sm',
    topGradient: 'from-white via-white/70',
    bottomGradient: 'from-white via-white/60',
  },
}

const END_PADDING = 96

function TeleprompterView({ settings, onBack }) {
  const containerRef = useRef(null)
  const contentRef = useRef(null)
  const frameRef = useRef(null)
  const offsetRef = useRef(0)
  const { text, fontSize, speed, theme } = settings
  const styles = themeStyles[theme]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!container || !content) {
      return undefined
    }

    cancelAnimationFrame(frameRef.current ?? 0)

    const startOffset = fontSize * 2
    offsetRef.current = startOffset
    content.style.transform = `translateY(${startOffset}px)`

    let lastTime = performance.now()

    const step = (timestamp) => {
      const delta = timestamp - lastTime
      lastTime = timestamp

      if (speed > 0) {
        const distance = (speed * delta) / 1000
        offsetRef.current -= distance

        const endPosition = -content.scrollHeight - END_PADDING
        if (offsetRef.current <= endPosition) {
          offsetRef.current = endPosition
          content.style.transform = `translateY(${endPosition}px)`
          return
        }
      }

      content.style.transform = `translateY(${offsetRef.current}px)`
      frameRef.current = requestAnimationFrame(step)
    }

    frameRef.current = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(frameRef.current ?? 0)
    }
  }, [fontSize, speed, text])

  useEffect(() => () => cancelAnimationFrame(frameRef.current ?? 0), [])

  return (
    <div
      className={`relative flex min-h-screen w-full flex-col overflow-hidden transition-colors duration-300 ${styles.container}`}
    >
      <button
        type="button"
        onClick={() => {
          cancelAnimationFrame(frameRef.current ?? 0)
          onBack()
        }}
        className={`group absolute right-6 top-6 z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-lg shadow-black/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${styles.button}`}
      >
        <span className="text-lg leading-none">↩</span>
        Beállítások
      </button>

      <div ref={containerRef} className="flex-1 overflow-hidden">
        <div
          ref={contentRef}
          className="mx-auto max-w-4xl select-none whitespace-pre-wrap px-8 py-24 text-balance leading-relaxed tracking-wide"
          style={{ fontSize: `${fontSize}px` }}
        >
          {text.trim().length > 0 ? text : 'Írd be a saját szövegedet a beállításoknál, majd indítsd el a telepromptot!'}
        </div>
      </div>

      <div className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${styles.topGradient}`} />
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t ${styles.bottomGradient}`} />
    </div>
  )
}

TeleprompterView.propTypes = {
  settings: PropTypes.shape({
    text: PropTypes.string.isRequired,
    fontSize: PropTypes.number.isRequired,
    speed: PropTypes.number.isRequired,
    theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  }).isRequired,
  onBack: PropTypes.func.isRequired,
}

export default TeleprompterView
