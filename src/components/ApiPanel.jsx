
import { useEffect, useState } from 'react'
const API_URL = import.meta.env.VITE_API_URL
function ApiPanel() {
  const [musicas, setMusicas] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    async function buscarMusicas() {
      setLoading(true)
      setError('')

      try {
        if (!API_URL) {
         throw new Error('VITE_API_URL não está configurada')
        }

        const resposta = await fetch(API_URL)

        if (!resposta.ok) {
          throw new Error('Não foi possível buscar as músicas.')
        }

        const dados = await resposta.json()

        if (dados.results.length === 0) {
          throw new Error('Nenhuma música encontrada.')
        }

        setMusicas(dados.results)
      } catch (erro) {
        setError(erro.message)
      } finally {
        setLoading(false)
      }
    }

    buscarMusicas()
  }, [tentativa])

  if (loading) {
    return <p className="text-muted">Carregando músicas...</p>
  }

  if (error) {
    return (
      <div>
        <p className="text-danger">{error}</p>

        <button
          type="button"
          onClick={() => setTentativa(tentativa + 1)}
          className="mt-3 rounded-lg bg-primary px-4 py-2 font-bold text-background"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {musicas.map((musica) => (
        <div
          key={musica.trackId}
          className="flex items-center gap-3 border-b border-border py-3"
        >
          <img
            src={musica.artworkUrl100}
            alt={`Capa de ${musica.trackName}`}
            className="h-14 w-14 rounded-lg"
          />

          <div>
            <p className="font-bold">{musica.trackName}</p>
            <p className="text-sm text-muted">{musica.artistName}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ApiPanel
