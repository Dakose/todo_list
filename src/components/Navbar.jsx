import { useState } from 'react';

export function Navbar({
  theme,
  onToggleTheme,
  filter,
  onChangeFilter,
  viewMode,
  onChangeViewMode,
  onCreateTask,
}) {
  const [title, setTitle] = useState('');
  const [folder, setFolder] = useState('Quick folder');
  const [isImportant, setIsImportant] = useState(false);

  const handleAdd = () => {
    const id = onCreateTask(title, folder, isImportant);
    if (id) {
      setTitle('');
      setIsImportant(false);
    }
  };

  return (
    <header className="navbar">
      <div className="navbar__left">
        <span className="logo">To-Do List</span>

        <div className="navbar__quick-add">
          <input
            type="text"
            placeholder="Quick add…"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Folder (...Job)"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
          />
          <label className="navbar__important-checkbox">
            <input
              type="checkbox"
              checked={isImportant}
              onChange={(e) => setIsImportant(e.target.checked)}
            />
            Futures
          </label>
          <button onClick={handleAdd}>Add</button>
        </div>
      </div>

      <div className="navbar__right">
        <button
          className="icon-button"
          onClick={onToggleTheme}
          title="switch theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <div className="navbar__filter">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => onChangeFilter('all')}
          >
            All
          </button>
          <button
            className={filter === 'important' ? 'active' : ''}
            onClick={() => onChangeFilter('important')}
          >
            Futures
          </button>
        </div>

        <div className="navbar__view">
          <button
            className={viewMode === 'grid' ? 'active' : ''}
            onClick={() => onChangeViewMode('grid')}
            title="Grid mode"
          >
            🔳
          </button>
          <button
            className={viewMode === 'list' ? 'active' : ''}
            onClick={() => onChangeViewMode('list')}
            title="list mode"
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}
