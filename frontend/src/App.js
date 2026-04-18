import React, { useState } from 'react';
import Chat from './components/Chat';
import VerdictDisplay from './components/VerdictDisplay';
import './App.css';

function App() {
  const [verdict, setVerdict] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleVerdict = (newVerdict) => {
    setVerdict(newVerdict);
    setIsLoading(false);
  };

  const handleLoading = (loading) => {
    setIsLoading(loading);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>LinkGuard</h1>
        <p>Check link safety instantly</p>
      </header>
      <main>
        <Chat onVerdict={handleVerdict} onLoading={handleLoading} />
        {isLoading && <div className="loading">Analyzing...</div>}
        {verdict && <VerdictDisplay verdict={verdict} />}
      </main>
    </div>
  );
}

export default App;