import { useState } from 'react';

function nowISO() {
  return new Date().toISOString();
}

export function useTaskModel(initialTasks = []) {
  const [tasks, setTasks] = useState(initialTasks);
  const [trash, setTrash] = useState([]);
  const [folders, setFolders] = useState(() => {
    const base = new Set([]);
    initialTasks.forEach((t) => base.add(t.folder));
    return Array.from(base);
  });

  // create task
  const createTask = (title, folder = 'Inbox', isImportant = false) => {
    if (!title.trim()) return;

    const folderName = folder.trim() || 'Inbox';

    if (!folders.includes(folderName)) {
      setFolders((prev) => [...prev, folderName]);
    }

    const task = {
      id: Date.now(),
      title: title.trim(),
      folder: folderName,
      isImportant,
      imageUrl: '',
      description: '',
      checklist: [],
      createdAt: nowISO(),
      addedAt: nowISO(),
    };

    setTasks((prev) => [task, ...prev]);
    return task.id;
  };

  // click important
  const toggleImportant = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isImportant: !t.isImportant } : t
      )
    );
  };

  // delete task (to trash)
  const deleteTask = (id) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;
      setTrash((trashPrev) => [
        { ...task, deletedAt: nowISO() },
        ...trashPrev,
      ]);
      return prev.filter((t) => t.id !== id);
    });
  };

  // undelete task (from trash)
  const restoreTask = (id) => {
    setTrash((prev) => {
      const task = prev.find((t) => t.id === id);
      if (!task) return prev;
      setTasks((tasksPrev) => [task, ...tasksPrev]);
      return prev.filter((t) => t.id !== id);
    });
  };

  // delete task permanently
  const permanentlyDeleteTask = (id) => {
    setTrash((prev) => prev.filter((t) => t.id !== id));
  };

  // edit task title
  const editTaskTitle = (id, newTitle) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, title: newTitle.trim() || t.title } : t
      )
    );
  };

  // checklist: create item
  const addChecklistItem = (taskId, text) => {
    if (!text.trim()) return;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              checklist: [
                ...t.checklist,
                { id: Date.now() + Math.random(), text: text.trim(), done: false },
              ],
            }
          : t
      )
    );
  };

  // checklist: toggle done
  const toggleChecklistItem = (taskId, itemId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              checklist: t.checklist.map((item) =>
                item.id === itemId ? { ...item, done: !item.done } : item
              ),
            }
          : t
      )
    );
  };

  // checklist: edit item text
  const editChecklistItem = (taskId, itemId, newText) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              checklist: t.checklist.map((item) =>
                item.id === itemId
                  ? { ...item, text: newText }
                  : item
              ),
            }
          : t
      )
    );
  };

  // folder: create folder
  const createFolder = (name) => {
    const n = name.trim();
    if (!n || folders.includes(n)) return;
    setFolders((prev) => [...prev, n]);
  };

  const deleteFolder = (name) => {
    if (name === 'Инбокс') return;
    setFolders((prev) => prev.filter((f) => f !== name));
    setTasks((prev) =>
      prev.map((t) => (t.folder === name ? { ...t, folder: 'Инбокс' } : t))
    );
  };

  return {
    tasks,
    trash,
    folders,
    createTask,
    deleteTask,
    restoreTask,
    permanentlyDeleteTask,
    toggleImportant,
    editTaskTitle,
    addChecklistItem,
    toggleChecklistItem,
    editChecklistItem,
    createFolder,
    deleteFolder,
  };
}
