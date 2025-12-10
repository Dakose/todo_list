import { useMemo, useState } from 'react';
import { useTaskModel } from './components/useTaskModel';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { TaskList } from './components/TaskList';
import { TaskDetails } from './components/taskDetails.jsx';

function createNowDates() {
  const now = new Date().toISOString();
  return { createdAt: now, addedAt: now };
}

const initialTasks = [
];

export default function App() {
  const [theme, setTheme] = useState('light');
  const [viewMode, setViewMode] = useState('grid');
  const [filter, setFilter] = useState('all');
  const [selectedFolder, setSelectedFolder] = useState('all');
  const [isTrashView, setIsTrashView] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(initialTasks[0]?.id || null);
  const [selectedTrashTaskId, setSelectedTrashTaskId] = useState(null);

  const model = useTaskModel(initialTasks);

  const visibleTasks = useMemo(() => {
    if (isTrashView) {
      return model.trash;
    }

    let result = model.tasks;

    if (selectedFolder !== 'All') {
      result = result.filter((t) => t.folder === selectedFolder);
    }

    if (filter === 'important') {
      result = result.filter((t) => t.isImportant);
    }

    return result;
  }, [isTrashView, model.tasks, model.trash, selectedFolder, filter]);

  const selectedTask = useMemo(() => {
    if (isTrashView) {
      return model.trash.find((t) => t.id === selectedTrashTaskId) || null;
    }
    return model.tasks.find((t) => t.id === selectedTaskId) || null;
  }, [isTrashView, model.tasks, model.trash, selectedTaskId, selectedTrashTaskId]);

  const handleCreateTask = (title, folder, isImportant) => {
    const newId = model.createTask(title, folder, isImportant);
    if (newId) {
      setIsTrashView(false);
      setSelectedFolder('All');
      setSelectedTaskId(newId);
      setSelectedTrashTaskId(null);
    }
    return newId;
  };

  const handleSelectTask = (id) => {
    if (isTrashView) {
      setSelectedTrashTaskId(id);
    } else {
      setSelectedTaskId(id);
    }
  };

  return (
    <div className={`app app--${theme}`}>
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
        }
        filter={filter}
        onChangeFilter={setFilter}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        onCreateTask={handleCreateTask}
      />

      <main className="layout">
        <Sidebar
          folders={model.folders}
          selectedFolder={selectedFolder}
          onSelectFolder={(folder) => {
            setSelectedFolder(folder);
            setIsTrashView(false);
          }}
          onCreateFolder={model.createFolder}
          onDeleteFolder={model.deleteFolder}
          isTrashView={isTrashView}
          onShowTrash={(val) => {
            setIsTrashView(val);
            if (val) {
              setSelectedTrashTaskId(model.trash[0]?.id || null);
            } else {
              setSelectedTrashTaskId(null);
            }
          }}
        />

        <TaskList
          tasks={visibleTasks}
          viewMode={viewMode}
          isTrashView={isTrashView}
          selectedId={isTrashView ? selectedTrashTaskId : selectedTaskId}
          onSelectTask={handleSelectTask}
          onToggleImportant={model.toggleImportant}
          onDeleteTask={model.deleteTask}
          onRestoreTask={model.restoreTask}
          onPermanentlyDeleteTask={model.permanentlyDeleteTask}
        />

        <TaskDetails
          mode={isTrashView ? 'trash' : 'tasks'}
          task={selectedTask}
          onEditTaskTitle={model.editTaskTitle}
          onDeleteTask={model.deleteTask}
          onAddChecklistItem={model.addChecklistItem}
          onToggleChecklistItem={model.toggleChecklistItem}
          onEditChecklistItem={model.editChecklistItem}
          onRestoreTask={model.restoreTask}
          onPermanentlyDeleteTask={model.permanentlyDeleteTask}
        />
      </main>
    </div>
  );
}
