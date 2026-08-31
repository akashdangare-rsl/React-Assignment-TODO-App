import './TodoFilters.css';

export const TodoFilters = ({ activeFilter, setActiveFilter }) => {
  return (
    <div className="filters">
      <button
        className={`filter-button ${activeFilter === 'ALL' ? 'selected' : ''}`}
        onClick={() => setActiveFilter('ALL')}
      >
        All
      </button>
      <button
        className={`filter-button ${activeFilter === 'DONE' ? 'selected' : ''}`}
        onClick={() => setActiveFilter('DONE')}
      >
        Done
      </button>
      <button
        className={`filter-button ${activeFilter === 'TODO' ? 'selected' : ''}`}
        onClick={() => setActiveFilter('TODO')}
      >
        Todo
      </button>
    </div>
  );
}
