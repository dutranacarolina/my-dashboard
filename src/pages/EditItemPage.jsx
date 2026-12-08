
import { useParams, useNavigate } from 'react-router-dom'
import Panel from '../components/Panel'
import ItemForm from '../components/ItemForm'
import { useMusic } from '../context/MusicContext'

function EditItemPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { musicas, updateMusic } = useMusic()

  const musica = musicas.find((item) => item.id === id)

  if (!musica) {
    return (
      <Panel id="not-found" title="Música não encontrada">
        <p className="text-muted">
          Não encontramos essa música na sua lista.
        </p>
        <button
          type="button"
          onClick={() => navigate('/lista')}
          className="mt-4 rounded-lg bg-primary px-4 py-2 font-bold text-background"
        >
          Voltar para a lista
        </button>
      </Panel>
    )
  }

  function handleUpdate(values) {
    updateMusic(id, values)
    navigate('/lista')
  }

  return (
    <Panel
      id="edit-item"
      title="Editar música"
      className="md:col-span-2"
    >
      <ItemForm
        initialValues={musica}
        onSave={handleUpdate}
      />
    </Panel>
  )
}

export default EditItemPage
