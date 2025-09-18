import { useState } from 'react';
import Avatar from './components/Avatar';
import Catalog from './components/Catalog';

function App() {
  const [wornItems, setWornItems] = useState([]);

  const handleWearItem = (item) => {
    // For now, just add the item. A real app would handle layering, etc.
    setWornItems(prevItems => [...prevItems, item]);
  };

  return (
    <div className="bg-gray-200 min-h-screen p-4">
      <header className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h1 className="text-3xl font-bold text-center text-gray-800">Virtual Fitting Room</h1>
      </header>
      <main className="bg-white rounded-lg shadow-lg p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Avatar wornItems={wornItems} />
        </div>
        <div className="md:col-span-2">
          <Catalog onWearItem={handleWearItem} />
        </div>
      </main>
    </div>
  );
}

export default App;
