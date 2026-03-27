import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="app-header">
        <h1>AadhaarConnect UI</h1>
        <p className="subtitle">React + Vite Starter</p>
      </header>

      <main className="app-main">
        <div className="card">
          <button onClick={() => setCount((c) => c + 1)}>
            Count: {count}
          </button>
          <p>Edit <code>src/App.jsx</code> and save to test HMR</p>
        </div>

        <div className="links">
          <a href="https://react.dev" target="_blank" rel="noreferrer">React Docs</a>
          <a href="https://vitejs.dev" target="_blank" rel="noreferrer">Vite Docs</a>
        </div>
      </main>
    </div>
  )
}

export default App
