
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Panel from "../components/Panel";
import ListItem from "../components/ListsItem";
import { useMusic } from "../context/MusicContext";
import { Link } from "react-router-dom";

const filterOptions = [
  { id: 'all', label: 'Todos' },
  { id: 'favorite', label: 'Favoritos' },
  { id: 'popular', label: 'Populares' },
];

function ListPage() {
  const { musicas, resetMusicas, deleteMusic } = useMusic();
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const searchTerm = search.toLowerCase().trim();

  function handleReset() {
    const confirmed = window.confirm(
      'Voltar para a lista inicial de músicas?'
    );

    if (confirmed) {
      resetMusicas();
    }
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Tem certeza que deseja excluir esta música?'
    );

    if (confirmed) {
      deleteMusic(id);
    }
  }

  const visibleMusicas = musicas.filter((musica) => {
    const matchesSearch = musica.title.toLowerCase().includes(searchTerm);

    if (statusFilter === 'favorite') {
      return musica.isFavorite && matchesSearch;
    } else if (statusFilter === 'popular') {
      return !musica.isFavorite && matchesSearch;
    } else {
      return matchesSearch;
    }
  });

  return (
    <Panel id="list" title="Músicas mais ouvidas" className="md:min-h-80">
      <label htmlFor="music-search" className="text-sm text-muted">
        Buscar pelo nome
      </label>

      <input
        id="music-search"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Ex.: Pesquise"
        className="mt-1 mb-3 w-full rounded-lg border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none"
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {filterOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setStatusFilter(option.id)}
            aria-pressed={statusFilter === option.id}
            className={`rounded-lg border px-3 py-2 font-bold ${
              statusFilter === option.id
                ? 'rounded-full border border-primary bg-primary text-background'
                : 'rounded-full border border-border text-muted hover:border-primary'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {musicas.length === 0 && (
  <p className="text-muted">
    Sua lista está vazia.{' '}
    <Link
      to="/novo"
      className="font-bold text-primary hover:underline"
    >
      Cadastrar a primeira música
    </Link>
  </p>
)}

{musicas.length > 0 && visibleMusicas.length === 0 && (
  <p className="text-muted">
    Nenhuma música encontrada com essa busca.
  </p>
)}

{visibleMusicas.length > 0 && (
  <ul>
    {visibleMusicas.map((musica) => (
      <li
        key={musica.id}
        className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3"
      >
        <div className="flex-1">
          <ListItem
            title={musica.title}
            minutes={musica.minutes}
            isFavorite={musica.isFavorite}
          />
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => navigate(`/editar/${musica.id}`)}
            className="inline-flex min-h-11 items-center rounded-lg border border-primary px-3 py-2 text-sm font-bold text-primary hover:bg-primary hover:text-background"
          >
            Editar
          </button>

          <button
            type="button"
            onClick={() => handleDelete(musica.id)}
            className="inline-flex min-h-11 items-center rounded-lg border border-danger px-3 py-2 text-sm font-bold text-danger hover:bg-danger hover:text-background"
          >
            Excluir
          </button>
        </div>
      </li>
    ))}
  </ul>
)}

      <button
        type="button"
        onClick={handleReset}
        className="mt-4 rounded-lg border border-danger px-4 py-2 font-bold text-danger hover:bg-danger hover:text-background"
      >
        Restaurar músicas iniciais
      </button>
    </Panel>
  );
}

export default ListPage;
