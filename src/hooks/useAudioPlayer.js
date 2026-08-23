import { useCallback, useEffect, useRef, useState } from 'react'

export function useAudioPlayer(src, { capSeconds } = {}) {
  const audioRef = useRef(null)
  const listenRef = useRef(0)
  const lastTickRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [listenSeconds, setListenSeconds] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const onLoaded = () => setDuration(audio.duration || 0)
    const onTime = () => {
      const t = audio.currentTime
      setCurrentTime(t)
      if (capSeconds && t >= capSeconds) {
        audio.pause()
        audio.currentTime = capSeconds
        setPlaying(false)
      }
    }
    const onPlay = () => {
      lastTickRef.current = performance.now()
      setPlaying(true)
    }
    const onPause = () => {
      if (lastTickRef.current != null) {
        listenRef.current += (performance.now() - lastTickRef.current) / 1000
        lastTickRef.current = null
        setListenSeconds(listenRef.current)
      }
      setPlaying(false)
    }
    const onEnded = () => setPlaying(false)

    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
    }
  }, [src, capSeconds])

  useEffect(() => {
    if (!playing) return undefined
    const id = window.setInterval(() => {
      if (lastTickRef.current == null) return
      const now = performance.now()
      listenRef.current += (now - lastTickRef.current) / 1000
      lastTickRef.current = now
      setListenSeconds(listenRef.current)
    }, 250)
    return () => window.clearInterval(id)
  }, [playing])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => {})
    else audio.pause()
  }, [])

  const seek = useCallback(
    (next) => {
      const audio = audioRef.current
      if (!audio) return
      const max = capSeconds
        ? Math.min(audio.duration || capSeconds, capSeconds)
        : audio.duration || 0
      audio.currentTime = Math.min(Math.max(0, next), max)
    },
    [capSeconds],
  )

  return {
    audioRef,
    playing,
    currentTime,
    duration,
    listenSeconds,
    toggle,
    seek,
  }
}
