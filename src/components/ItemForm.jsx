
import { useState } from 'react'
import { Link } from 'react-router-dom'

const inputClass =
  'mt-1 w-full rounded-lg border bg-background px-3 py-2 focus:border-primary focus:outline-none'

function ItemForm({ onSave, initialValues = { title: '', minutes: 0, isFavorite: false } }) {
  const [title, setTitle] = useState(initialValues.title || '')
  const [minutes, setMinutes] = useState(
    initialValues.minutes !== undefined ? String(initialValues.minutes) : ''
  )
  const [isFavorite, setIsFavorite] = useState(
    initialValues.isFavorite || false
  )

  const [errors, setErrors] = useState({
    title: null,
    minutes: null
  })

  function validate() {
    const newErrors = {}

    if (title.trim() === '') {
      newErrors.title = 'Informe o nome da música.'
    } else if (title.trim().length < 2) {
      newErrors.title = 'O nome precisa de pelo menos 2 letras.'
    }

    if (minutes === '') {
      newErrors.minutes = 'Informe a duração da música.'
    } else if (Number(minutes) < 0) {
      newErrors.minutes = 'A duração não pode ser negativa.'
    }

    return newErrors
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    onSave({
      title: title.trim(),
      minutes: Number(minutes),
      isFavorite
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:max-w-xl">
      <div>
        <label htmlFor="music-title" className="font-bold">
          Nome da música
        </label>

        <input
          id="music-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'music-title-error' : undefined}
          className={`${inputClass} ${errors.title ? 'border-danger' : 'border-border'}`}
        />

        {errors.title && (
          <p id="music-title-error" className="mt-1 text-sm text-danger">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="music-minutes" className="font-bold">
          Duração da música (minutos)
        </label>

        <input
          id="music-minutes"
          type="number"
          min="0"
          step="0.01"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
          aria-invalid={Boolean(errors.minutes)}
          aria-describedby={errors.minutes ? 'music-minutes-error' : undefined}
          className={`${inputClass} ${errors.minutes ? 'border-danger' : 'border-border'}`}
        />

        {errors.minutes && (
          <p id="music-minutes-error" className="mt-1 text-sm text-danger">
            {errors.minutes}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          id="music-favorite"
          type="checkbox"
          checked={isFavorite}
          onChange={(event) => setIsFavorite(event.target.checked)}
          className="size-5 accent-primary"
        />

        <label htmlFor="music-favorite">
          Adicionar aos favoritos
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded-lg bg-primary px-4 py-2 font-bold text-background hover:opacity-90"
        >
          Salvar
        </button>

        <Link to="/lista" className="text-muted hover:text-primary">
          Cancelar
        </Link>
      </div>
    </form>
  )
}

export default ItemForm
