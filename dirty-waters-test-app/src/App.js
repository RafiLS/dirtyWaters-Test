import React from 'react';
import './App.css';

function App() {
  const appStyle = {
    textAlign: 'center',
    marginTop: '50px',
    fontFamily: 'Arial, sans-serif',
  };

  const boxStyle = {
    backgroundColor: '#282c34',
    color: 'white',
    padding: '20px',
    borderRadius: '10px',
    display: 'inline-block',
  };

  return (
    <div style={appStyle}>
      <h1>Projeto Teste Dirty-Waters</h1>
      <div style={boxStyle}>
        <p>Este é um exemplo simples de projeto React para teste.</p>
      </div>
    </div>
  );
}

export default App;