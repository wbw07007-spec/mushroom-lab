import { useEffect, useLayoutEffect, useRef, useState } from 'react'

// A shared board link can fill the page immediately. Native fullscreen needs a tap.
type Screen = 'normal' | 'board' | 'native' | 'fallback'

export function useArgandScreen() {
  const lab = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [screen, setScreen] = useState<Screen>(() =>
    new URLSearchParams(location.search).get('screen') === 'argand' ? 'board' : 'normal')
  const full = screen !== 'normal'

  useLayoutEffect(() => {
    if (!full) return
    document.documentElement.classList.add('ag-screen-active')
    button.current?.focus({ preventScroll: true })
    return () => document.documentElement.classList.remove('ag-screen-active')
  }, [full])

  useEffect(() => {
    const element = lab.current
    function sync() {
      if (document.fullscreenElement === element) setScreen('native')
      else setScreen(previous => previous === 'native' ? 'normal' : previous)
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) leave()
    }
    document.addEventListener('fullscreenchange', sync)
    if (full) document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      document.removeEventListener('keydown', escape)
    }
  }, [full])

  async function enter() {
    const element = lab.current
    if (!element) return
    // Keep the page usable even in an embedded browser that ignores the request.
    setScreen('fallback')
    if (!document.fullscreenEnabled || !element.requestFullscreen) return
    try {
      await element.requestFullscreen()
      if (document.fullscreenElement === element) setScreen('native')
    } catch {
      // Keep the same board layout when native fullscreen is blocked.
    }
  }

  function leave() {
    if (document.fullscreenElement === lab.current) {
      void document.exitFullscreen().catch(() => setScreen('fallback'))
    } else setScreen('normal')
  }

  return { lab, button, full, enter, leave, canExpand: screen === 'board' && document.fullscreenEnabled }
}
