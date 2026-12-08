
function MinutesChart({ items }) {
  if (items.length === 0) {
    return <p className="text-muted">Nenhuma música para mostrar no gráfico.</p>
  }

  const sortedItems = [...items].sort((a, b) => b.minutes - a.minutes)
  const maxMinutes = sortedItems[0].minutes

  return (
    <ul className="grid gap-3">
      {sortedItems.map((item) => {
        const percent = maxMinutes > 0
          ? (item.minutes / maxMinutes) * 100
          : 0

        return (
          <li key={item.id}>
            <div className="flex justify-between gap-2 text-sm">
              <span className="truncate">{item.title}</span>
              <span className="shrink-0 font-bold">
                {item.minutes} min
              </span>
            </div>

            <div
              className="mt-1 h-3 rounded-full bg-background"
              aria-hidden="true"
            >
              <div
                className="h-3 rounded-full bg-primary"
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

export default MinutesChart
