function FilterButtons({currentFilter, onChangeFilter}) {
  const filters = ["all", "active", "completed"]

  return (
    <div className="filters">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className={currentFilter === filter ? "active" : ""}
          onClick={() => onChangeFilter(filter)}
        >
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons