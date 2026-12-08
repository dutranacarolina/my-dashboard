
import Panel from '../components/Panel.jsx'
import ItemForm from '../components/ItemForm.jsx'
import { useNavigate } from 'react-router-dom'
import { useMusic } from '../context/MusicContext.js'

function NewItemPage() {
  const { addMusic } = useMusic()
  const navigate = useNavigate()

  function handleSave(values) {
    const newMusic = {
      id: String(Date.now()),
      ...values
    }

    addMusic(newMusic)
    navigate('/lista')
  }

  return (
    <Panel
      id="new-item"
      title="Nova música"
      className="md:col-span-2 xl:row-span-3"
    >
      <ItemForm onSave={handleSave} />
    </Panel>
  )
}

export default NewItemPage
