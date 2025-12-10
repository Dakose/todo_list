import { useEffect, useState } from 'react';

export function TaskDetails({
  mode,
  task,
  onEditTaskTitle,
  onDeleteTask,
  onAddChecklistItem,
  onToggleChecklistItem,
  onEditChecklistItem,
  onRestoreTask,
  onPermanentlyDeleteTask,
}) {
  const [titleDraft, setTitleDraft] = useState(task?.title || '');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [newChecklistItem, setNewChecklistItem] = useState('');

  useEffect(() => {
    setTitleDraft(task?.title || '');
    setIsEditingTitle(false);
    setNewChecklistItem('');
  }, [task?.id]);

  if (!task) {
    return (
      <section className="details">
        <p className="details__empty">
          {mode === 'trash'
            ? 'Select a task to see details in trash.'
            : 'Select a task to see details.'}
        </p>
      </section>
    );
  }

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleString();
  };

  const handleSaveTitle = () => {
    onEditTaskTitle(task.id, titleDraft);
    setIsEditingTitle(false);
  };

  return (
    <section className="details">
      <div className="details__card">
        <div className="details__header-row">
          {mode === 'tasks' ? (
            <>
              {isEditingTitle ? (
                <div className="details__title-edit">
                  <input
                    type="text"
                    value={titleDraft}
                    onChange={(e) => setTitleDraft(e.target.value)}
                  />
                  <button onClick={handleSaveTitle}>✔</button>
                  <button
                    onClick={() => {
                      setTitleDraft(task.title);
                      setIsEditingTitle(false);
                    }}
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <h2 onDoubleClick={() => setIsEditingTitle(true)}>
                  {task.title}{' '}
                  <button
                    className="details__title-edit-btn"
                    onClick={() => setIsEditingTitle(true)}
                    title="Edit title"
                  >
                    ✏️
                  </button>
                </h2>
              )}

              <button
                className="details__delete-button"
                onClick={() => onDeleteTask(task.id)}
              >
                🗑 Delete
              </button>
            </>
          ) : (
            <>
              <h2>{task.title}</h2>
              <div className="details__trash-actions">
                <button onClick={() => onRestoreTask(task.id)}>🔁 Restore</button>
                <button
                  className="details__delete-button"
                  onClick={() => onPermanentlyDeleteTask(task.id)}
                >
                  ✖ Deleted
                </button>
              </div>
            </>
          )}
        </div>

        <div className="details__meta">
          <span>
            <strong>Folder:</strong> {task.folder}
          </span>
          <span>
            <strong>Create:</strong> {formatDate(task.createdAt)}
          </span>
          <span>
            <strong>Add:</strong> {formatDate(task.addedAt)}
          </span>
          {task.deletedAt && (
            <span>
              <strong>Delete:</strong> {formatDate(task.deletedAt)}
            </span>
          )}
          <span>
            <strong>Future:</strong> {task.isImportant ? 'Yes' : 'No'}
          </span>
        </div>

        {task.imageUrl && (
          <div className="details__image-wrapper">
            <img
              src={task.imageUrl}
              alt={task.title}
              className="details__image"
            />
          </div>
        )}

        <p className="details__description">{task.description}</p>

        {mode === 'tasks' && (
          <div className="details__checklist">
            <h3>To-Do list</h3>
            {task.checklist.length === 0 && (
              <p className="details__checklist-empty">
                No checklist items yet.
              </p>
            )}
            <ul>
              {task.checklist.map((item) => (
                <li key={item.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => onToggleChecklistItem(task.id, item.id)}
                    />
                    <input
                      className={
                        item.done
                          ? 'details__checklist-text details__checklist-text--done'
                          : 'details__checklist-text'
                      }
                      value={item.text}
                      onChange={(e) =>
                        onEditChecklistItem(task.id, item.id, e.target.value)
                      }
                    />
                  </label>
                </li>
              ))}
            </ul>

            <div className="details__checklist-add">
              <input
                type="text"
                placeholder="New checklist item…"
                value={newChecklistItem}
                onChange={(e) => setNewChecklistItem(e.target.value)}
              />
              <button
                onClick={() => {
                  onAddChecklistItem(task.id, newChecklistItem);
                  setNewChecklistItem('');
                }}
              >
                Add
              </button>
            </div>
          </div>
        )}

        {mode === 'trash' && (
          <div className="details__info-trash">
            <p>This task is in the trash. You can restore it or delete it permanently.</p>
          </div>
        )}
      </div>
    </section>
  );
}
