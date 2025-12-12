import { useState } from 'react';
import NotesList from './components/NotesList';
import AddNote from './components/AddNote';
import EditNote from './components/EditNote';
import { Plus, ArrowLeft, Newspaper} from 'lucide-react';

function App() {
  const [view, setView] = useState('list');
  const [selectedNote, setSelectedNote] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleShowAddForm = () => {
    setView('add');
  };

  const handleEditNote = (note) => {
    setSelectedNote(note);
    setView('edit');
  };

  const handleNoteAdded = () => {
    setView('list');
    setRefreshTrigger(prev => prev + 1);
  };

  const handleNoteUpdated = () => {
    setView('list');
    setSelectedNote(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleCancel = () => {
    setView('list');
    setSelectedNote(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Newspaper  className='text-blue-500 ' width={70} height={50}/>
              <h1 className="text-3xl font-bold text-gray-800">Notes App</h1>
            </div>
            {view === 'list' && (
              <button 
                onClick={handleShowAddForm}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center gap-2"
              >
                  <Plus />
                New Note
              </button>
            )}
            {view !== 'list' && (
              <button 
                onClick={handleCancel}
                className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors font-medium flex items-center gap-2"
              >
                <ArrowLeft />
                Back to Notes
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'list' && (
          <NotesList 
            onEdit={handleEditNote} 
            refreshTrigger={refreshTrigger}
          />
        )}
        
        {view === 'add' && (
          <AddNote 
            onNoteAdded={handleNoteAdded} 
            onCancel={handleCancel} 
          />
        )}
        
        {view === 'edit' && (
          <EditNote 
            note={selectedNote} 
            onNoteUpdated={handleNoteUpdated} 
            onCancel={handleCancel} 
          />
        )}
      </main>

    </div>
  );
}

export default App;