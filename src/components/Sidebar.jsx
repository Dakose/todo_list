import { useState } from 'react';

export function Sidebar({
  folders,
  selectedFolder,
  onSelectFolder,
  onCreateFolder,
  onDeleteFolder,
  isTrashView,
  onShowTrash,
}) {
  const [newFolderName, setNewFolderName] = useState('');

  const handleCreateFolder = () => {
    if (!newFolderName.trim()) return;
    onCreateFolder(newFolderName);
    setNewFolderName('');
  };

  return (
    <aside className="sidebar">
      <h3>Folders</h3>
      <ul>
        <li>
          <button
            className={
              !isTrashView && selectedFolder === 'All'
                ? 'sidebar__folder active'
                : 'sidebar__folder'
            }
            onClick={() => {
              onShowTrash(false);
              onSelectFolder('All');
            }}
          >
            All
          </button>
        </li>

        {folders.map((folder) => (
          <li key={folder}>
            <div className="sidebar__folder-row">
              <button
                className={
                  !isTrashView && selectedFolder === folder
                    ? 'sidebar__folder active'
                    : 'sidebar__folder'
                }
                onClick={() => {
                  onShowTrash(false);
                  onSelectFolder(folder);
                }}
              >
                {folder}
              </button>
              {folder !== 'Inbox' && (
                <button
                  className="sidebar__folder-delete"
                  onClick={() => onDeleteFolder(folder)}
                  title="Delete folder"
                >
                  ✕
                </button>
              )}
            </div>
          </li>
        ))}

        <li>
          <div className="sidebar__folder-new">
            <input
              type="text"
              placeholder="New folder…"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
            />
            <button onClick={handleCreateFolder}>+</button>
          </div>
        </li>

        <li>
          <button
            className={
              isTrashView ? 'sidebar__folder sidebar__folder--trash active' : 'sidebar__folder sidebar__folder--trash'
            }
            onClick={() => onShowTrash(true)}
          >
            🗑
          </button>
        </li>
      </ul>
    </aside>
  );
}
