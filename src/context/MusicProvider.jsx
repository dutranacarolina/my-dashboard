
import { useState, useEffect } from 'react'
import { MusicContext } from './MusicContext.js'
import { initialMusicas } from '../data/musicas.js'

const STORAGE_KEY = 'my-dashboard:musicas'

function loadMusicas() {
  const savedMusicas = localStorage.getItem(STORAGE_KEY)

  if (savedMusicas) {
    return JSON.parse(savedMusicas)
  }

  return initialMusicas
}

function MusicProvider({ children }) {
  const [musicas, setMusic] = useState(loadMusicas)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(musicas))
  }, [musicas])

  function addMusic(newMusic) {
    setMusic([...musicas, newMusic])
  }

  function resetMusicas() {
    setMusic(initialMusicas)
  }

  const value = { musicas, addMusic, resetMusicas }

  return <MusicContext value={value}>{children}</MusicContext>
}

export default MusicProvider
