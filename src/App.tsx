import { useState } from 'react'
import './App.css'

function App() {
  const [showMessage, setShowMessage] = useState(false)

  const handleClick = () => {
    setShowMessage(true)
  }

  return (
    <div className="birthday-page">
      {/* Floating hearts and sparkles */}
      <div className="floating-elements">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`floating-element ${i % 2 === 0 ? 'heart' : 'sparkle'}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          >
            {i % 2 === 0 ? '❤' : '✦'}
          </div>
        ))}
      </div>

      {/* Top message */}
      <h1 className="top-message">Hairt eejdee</h1>

      {/* Central card */}
      <div className="birthday-card">
        <h2 className="card-header">Happy Birthday</h2>
        
        <div className="card-content">
          <p className="birthday-message">
            Wishing you the most wonderful birthday filled with love, joy, and all your heart's desires! 
            May this special day bring you endless happiness and beautiful memories that last a lifetime. 
            You deserve all the best things in life! 🎂✨
          </p>
        </div>

        <button className="click-button" onClick={handleClick}>
          ❤ click this
        </button>

        {showMessage && (
          <div className="secret-message">
            <p>Huun tandaa mash ih hairtai</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
