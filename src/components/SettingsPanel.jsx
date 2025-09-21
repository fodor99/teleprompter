import PropTypes from 'prop-types'
import sampleTextRaw from '../assets/sample.txt?raw'

const sampleText = sampleTextRaw.trim()

const themeOptions = [
  { id: 'dark', label: 'Sötét', description: 'Sötét háttér, világos szöveg' },
  { id: 'light', label: 'Világos', description: 'Világos háttér, sötét szöveg' },
]

function SettingsPanel({ settings, onSettingsChange, onStart, onReset }) {
  const isDark = settings.theme === 'dark'
  const handleSubmit = (event) => {
    event.preventDefault()
    onStart()
  }

  const updateSetting = (key, value) => {
    onSettingsChange({ ...settings, [key]: value })
  }

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-12 lg:px-10">
        <header className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Teleprompter beállítások</h1>
          <p className="max-w-3xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Add meg a szöveget, állítsd be a betűméretet, a görgetési sebességet és a témát. A mentés után a
            teleprompt automatikusan elindul teljes képernyős nézettel.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className={`grid gap-10 rounded-3xl border px-6 py-8 shadow-xl sm:px-8 lg:px-12 lg:py-10 ${
            isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-white'
          }`}
        >
          <section className="grid gap-4">
            <div className="flex items-center justify-between gap-4">
              <label htmlFor="teleprompter-text" className="text-xl font-semibold">
                Szöveg
              </label>
              <button
                type="button"
                onClick={() => updateSetting('text', sampleText)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  isDark
                    ? 'border border-white/15 bg-white/10 text-white hover:bg-white/20'
                    : 'border border-slate-200 bg-slate-100 text-slate-900 hover:bg-slate-200'
                }`}
              >
                Minta betöltése
              </button>
            </div>
            <textarea
              id="teleprompter-text"
              value={settings.text}
              onChange={(event) => updateSetting('text', event.target.value)}
              placeholder="Illeszd be ide a szöveget, amit szeretnél megjeleníteni..."
              className={`min-h-[280px] w-full resize-y rounded-2xl border px-4 py-3 text-base shadow-inner transition focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 ${
                isDark
                  ? 'border-white/10 bg-slate-900/80 text-slate-100 placeholder:text-slate-500'
                  : 'border-slate-200 bg-white text-slate-900 placeholder:text-slate-400'
              }`}
            />
          </section>

          <section className="grid gap-8 sm:grid-cols-2">
            <div className="grid gap-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="font-size" className="text-lg font-semibold">
                  Betűméret
                </label>
                <span className="text-sm font-medium text-slate-400">{settings.fontSize}px</span>
              </div>
              <input
                id="font-size"
                type="range"
                min="24"
                max="120"
                step="1"
                value={settings.fontSize}
                onChange={(event) => updateSetting('fontSize', Number(event.target.value))}
                className="accent-blue-500"
              />
            </div>

            <div className="grid gap-4">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="scroll-speed" className="text-lg font-semibold">
                  Görgetési sebesség
                </label>
                <span className="text-sm font-medium text-slate-400">{settings.speed} px/mp</span>
              </div>
              <input
                id="scroll-speed"
                type="range"
                min="10"
                max="200"
                step="1"
                value={settings.speed}
                onChange={(event) => updateSetting('speed', Number(event.target.value))}
                className="accent-blue-500"
              />
              <p className="text-sm text-slate-400">
                Tartsd lenyomva a gombot, vagy finoman állítsd a csúszkát a számodra megfelelő tempóhoz.
              </p>
            </div>
          </section>

          <section className="grid gap-4">
            <span className="text-lg font-semibold">Színséma</span>
            <div className="grid gap-3 sm:grid-cols-2">
              {themeOptions.map((option) => {
                const active = option.id === settings.theme
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => updateSetting('theme', option.id)}
                    className={`flex flex-col gap-1 rounded-2xl border px-4 py-4 text-left transition focus:outline-none focus:ring-2 focus:ring-blue-500/60 ${
                      active
                        ? isDark
                          ? 'border-blue-400/70 bg-blue-500/20 text-white'
                          : 'border-blue-400 bg-blue-100 text-blue-900'
                        : isDark
                          ? 'border-white/10 bg-white/5 text-slate-100 hover:bg-white/10'
                          : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-base font-semibold">{option.label}</span>
                    <span className={`text-sm ${active ? '' : 'text-slate-400'}`}>{option.description}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onReset}
              className={`rounded-full px-4 py-3 text-sm font-semibold transition ${
                isDark
                  ? 'border border-white/10 bg-transparent text-slate-200 hover:bg-white/10'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              Alapértelmezés visszaállítása
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-blue-600/40 transition hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-400/60"
            >
              Teleprompter indítása
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

SettingsPanel.propTypes = {
  settings: PropTypes.shape({
    text: PropTypes.string.isRequired,
    fontSize: PropTypes.number.isRequired,
    speed: PropTypes.number.isRequired,
    theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  }).isRequired,
  onSettingsChange: PropTypes.func.isRequired,
  onStart: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
}

export default SettingsPanel
