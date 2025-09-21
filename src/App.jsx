import { useEffect, useMemo, useState } from 'react'
import SettingsPanel from './components/SettingsPanel.jsx'
import TeleprompterView from './components/TeleprompterView.jsx'

const defaultSettings = {
  text: '',
  fontSize: 64,
  speed: 60,
  theme: 'dark',
}

function App() {
  const [stage, setStage] = useState('settings')
  const [draftSettings, setDraftSettings] = useState({ ...defaultSettings })
  const [activeSettings, setActiveSettings] = useState({ ...defaultSettings })

  const currentTheme = useMemo(
    () => (stage === 'teleprompter' ? activeSettings.theme : draftSettings.theme),
    [stage, activeSettings.theme, draftSettings.theme],
  )

  useEffect(() => {
    document.documentElement.dataset.theme = currentTheme
  }, [currentTheme])

  const handleStart = () => {
    setActiveSettings({ ...draftSettings })
    setStage('teleprompter')
  }

  const handleBack = () => {
    setStage('settings')
  }

  const handleReset = () => {
    setDraftSettings({ ...defaultSettings })
  }

  if (stage === 'teleprompter') {
    return <TeleprompterView settings={activeSettings} onBack={handleBack} />
  }

  return (
    <SettingsPanel
      settings={draftSettings}
      onSettingsChange={setDraftSettings}
      onStart={handleStart}
      onReset={handleReset}
    />
  )
}

export default App
