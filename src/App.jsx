import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

const countries = [
  'India',
  'United States',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'Brazil',
  'United Kingdom',
  'Italy',
  'Mexico',
  'Russia',
  'China',
  'South Korea',
  'Spain',
  'Netherlands',
  'South Africa',
  'Argentina',
  'Sweden',
  'New Zealand',
];
function App() {
  const [list, setList] = useState(countries);
  const [searchTxt, setSearchTxt] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const filteredList = searchTxt
    ? list.filter((item) =>
        item.trim().toLowerCase().includes(searchTxt.trim().toLowerCase())
      )
    : list;
  function highlight(text) {
    const regex = new RegExp(`(${searchTxt})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      part.toLowerCase() === searchTxt.toLowerCase() ? (
        <span
          key={idx}
          style={{ fontWeight: 'bold', background: 'yellow', color: 'blue' }}
        >
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  }

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <input
          type="text"
          value={searchTxt}
          onChange={(e) => setSearchTxt(e.target.value)}
          onClick={() => setIsOpen(!isOpen)}
        />
        {isOpen &&<div>
        <ul>
          {filteredList.map((item, id) => (
            <li key={id}>{highlight(item)}</li>
          ))}
        </ul>
        </div>
}
      </div>
    </>
  );
}

export default App;
