export function TaskList({
  tasks,
  viewMode,
  selectedId,
  isTrashView,
  onSelectTask,
  onToggleImportant,
  onDeleteTask,
  onRestoreTask,
  onPermanentlyDeleteTask,
}) {
  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString();
  };

  return (
    <section className="tasks">
      <div
        className={
          viewMode === 'grid'
            ? 'tasks__grid tasks__grid--grid'
            : 'tasks__grid tasks__grid--list'
        }
      >
        {tasks.map((task) => (
          <article
            key={task.id}
            className={
              task.id === selectedId
                ? 'task-card task-card--active'
                : 'task-card'
            }
            onClick={() => onSelectTask(task.id)}
          >
            <div className="task-card__header">
              <h4>{task.title}</h4>

              <div className="task-card__actions">
                {!isTrashView && (
                  <button
                    className={
                      task.isImportant
                        ? 'icon-button icon-button--important active'
                        : 'icon-button icon-button--important'
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleImportant(task.id);
                    }}
                    title="Add to Futures"
                  >
                    ★
                  </button>
                )}

                {!isTrashView && (
                  <button
                    className="icon-button icon-button--danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteTask(task.id);
                    }}
                    title="Delete to trash"
                  >
                    🗑
                  </button>
                )}

                {isTrashView && (
                  <>
                    <button
                      className="icon-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRestoreTask(task.id);
                      }}
                      title="Restore task"
                    >
                      🔁
                    </button>
                    <button
                      className="icon-button icon-button--danger"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPermanentlyDeleteTask(task.id);
                      }}
                      title="Delete permanently"
                    >
                      ✖
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="task-card__meta">
              <span>Folder: {task.folder}</span>
              <span>Created: {formatDate(task.createdAt)}</span>
            </div>
          </article>
        ))}

        {tasks.length === 0 && (
          <p className="tasks__empty">
            {isTrashView
              ? 'Trash is clear.'
              : 'No tasks found.'}
          </p>
        )}
      </div>
    </section>
  );
}
