import React, { useState, useEffect, useRef } from 'react';

const CrazyCounterApp = () => {
  const [count, setCount] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [shake, setShake] = useState(false);
  const [floatingNumbers, setFloatingNumbers] = useState([]);
  const buttonRef = useRef(null);

  // Crazy counting logic - adds random increments and decrements
  const crazyIncrement = () => {
    const incrementValue = Math.floor(Math.random() * 5) + 1;
    setCount(prev => prev + incrementValue);
    addFloatingNumber(`+${incrementValue}`);
    triggerCrazyEffects();
  };

  const crazyDecrement = () => {
    const decrementValue = Math.floor(Math.random() * 3) + 1;
    setCount(prev => prev - decrementValue);
    addFloatingNumber(`-${decrementValue}`);
    triggerCrazyEffects();
  };

  const randomReset = () => {
    const randomNum = Math.floor(Math.random() * 100) - 50;
    setCount(randomNum);
    addFloatingNumber('💥 RESET! 💥');
    triggerCrazyEffects();
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const addFloatingNumber = (text) => {
    const id = Date.now() + Math.random();
    setFloatingNumbers(prev => [...prev, { id, text, x: Math.random() * 200 - 100, y: Math.random() * 100 - 50 }]);
    setTimeout(() => {
      setFloatingNumbers(prev => prev.filter(num => num.id !== id));
    }, 1000);
  };

  const triggerCrazyEffects = () => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 150);
    
    // Random color flashes
    document.body.style.backgroundColor = '#0a0a2a';
    setTimeout(() => document.body.style.backgroundColor = '', 100);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Dynamic background gradient based on count
  const getBackgroundStyle = () => {
    const intensity = Math.min(Math.abs(count) % 100 / 100, 0.5);
    return {
      background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, 
        ${count > 0 ? '#0066ff' : '#0033aa'}${Math.floor(intensity * 99 + 20)}, 
        #000000 80%)`,
      transition: 'background 0.1s ease'
    };
  };

  return (
    <div className="app-container" style={getBackgroundStyle()}>
      {/* Crazy floating elements */}
      <div className="crazy-particles">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              width: `${Math.random() * 5 + 2}px`,
              height: `${Math.random() * 5 + 2}px`
            }}
          />
        ))}
      </div>

      {/* Main content with shake effect */}
      <div className={`main-content ${shake ? 'shake' : ''} ${isGlitching ? 'glitch' : ''}`}>
        <h1 className="crazy-title">
          🚀 CRAZY COUNTER 3000 🚀
          <span className="subtitle">(professional? NEVER!)</span>
        </h1>

        {/* The count display with weird styling */}
        <div className="count-display">
          <div className="count-number" style={{
            fontSize: `${Math.min(Math.abs(count) + 100, 300)}px`,
            color: count > 0 ? '#00ffff' : count < 0 ? '#ff00ff' : '#ffffff',
            textShadow: `0 0 ${Math.abs(count) % 50 + 10}px ${count > 0 ? '#00ffff' : '#ff00ff'}`
          }}>
            {count}
          </div>
          <div className="count-description">
            {count > 100 && "🚨 TOO HIGH! 🚨"}
            {count < -50 && "💀 TOO LOW! 💀"}
            {count === 69 && "😏 NICE 😏"}
            {count === 42 && "🌌 THE ANSWER 🌌"}
            {Math.abs(count) % 10 === 0 && count !== 0 && "🎯 MULTIPLE OF 10! 🎯"}
          </div>
        </div>

        {/* Crazy button area */}
        <div className="button-area">
          <button 
            ref={buttonRef}
            className="crazy-btn increment" 
            onClick={crazyIncrement}
            onMouseEnter={() => setShake(true)}
            onMouseLeave={() => setShake(false)}
          >
            ⚡ INCREASE (random 1-5) ⚡
          </button>
          
          <button 
            className="crazy-btn decrement" 
            onClick={crazyDecrement}
          >
            💀 DECREASE (random 1-3) 💀
          </button>
          
          <button 
            className="crazy-btn reset" 
            onClick={randomReset}
            style={{
              background: 'linear-gradient(45deg, #ff0066, #ff3300)',
              animation: 'pulse 0.5s infinite'
            }}
          >
            🔥 RANDOM RESET 🔥
          </button>
        </div>

        {/* Floating numbers animation */}
        {floatingNumbers.map(num => (
          <div 
            key={num.id}
            className="floating-number"
            style={{
              position: 'fixed',
              left: `calc(50% + ${num.x}px)`,
              top: `calc(50% + ${num.y}px)`,
              animation: 'floatUp 1s ease-out forwards',
              color: `hsl(${Math.random() * 360}, 100%, 50%)`,
              fontSize: `${Math.random() * 30 + 20}px`,
              fontWeight: 'bold',
              pointerEvents: 'none',
              zIndex: 1000
            }}
          >
            {num.text}
          </div>
        ))}
      </div>

      {/* Crazy stats footer */}
      <div className="stats-footer">
        <div>🔢 Current vibe: {count > 0 ? 'POSITIVE CHAOS' : count < 0 ? 'NEGATIVE MADNESS' : 'NEUTRAL WEIRDNESS'}</div>
        <div>🎯 Mouse tracker: ({mousePosition.x}, {mousePosition.y})</div>
        <div>⚡ Crazy level: {Math.min(Math.abs(count), 100)}%</div>
        <div>🌀 Press buttons for max coolness! 🌀</div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          margin: 0;
          min-height: 100vh;
          overflow-x: hidden;
          font-family: 'Courier New', 'Monaco', monospace;
          cursor: crosshair;
        }

        .app-container {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
        }

        .crazy-particles {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .particle {
          position: absolute;
          background: #00ffff;
          border-radius: 50%;
          opacity: 0.3;
          animation: float linear infinite;
          pointer-events: none;
        }

        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .main-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          padding: 20px;
          text-align: center;
        }

        .shake {
          animation: shake 0.3s ease-in-out 0s 2;
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        .glitch {
          animation: glitch 0.15s linear;
        }

        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          33% { transform: translate(-5px, 2px); }
          66% { transform: translate(5px, -2px); }
        }

        .crazy-title {
          font-size: 3rem;
          margin-bottom: 2rem;
          color: #00ffff;
          text-shadow: 5px 5px 0px #0066ff, 10px 10px 0px #0000ff;
          animation: titlePulse 2s ease-in-out infinite;
        }

        @keyframes titlePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .subtitle {
          display: block;
          font-size: 1rem;
          color: #ff00ff;
          margin-top: 10px;
        }

        .count-display {
          margin: 30px 0;
          position: relative;
        }

        .count-number {
          font-weight: bold;
          font-family: 'Courier New', monospace;
          transition: all 0.1s ease;
          background: linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.5));
          padding: 20px 40px;
          border-radius: 20px;
          backdrop-filter: blur(10px);
          border: 2px solid #00ffff;
          box-shadow: 0 0 30px rgba(0,255,255,0.3);
        }

        .count-description {
          font-size: 1.5rem;
          margin-top: 20px;
          color: #ff00ff;
          font-weight: bold;
          text-transform: uppercase;
        }

        .button-area {
          display: flex;
          gap: 20px;
          margin: 30px 0;
          flex-wrap: wrap;
          justify-content: center;
        }

        .crazy-btn {
          padding: 15px 30px;
          font-size: 1.2rem;
          font-weight: bold;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Courier New', monospace;
          text-transform: uppercase;
          position: relative;
          overflow: hidden;
        }

        .crazy-btn::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          transform: translate(-50%, -50%);
          transition: width 0.3s, height 0.3s;
        }

        .crazy-btn:hover::before {
          width: 300px;
          height: 300px;
        }

        .crazy-btn:hover {
          transform: scale(1.1) rotate(5deg);
        }

        .increment {
          background: linear-gradient(135deg, #0066ff, #00ccff);
          color: white;
          box-shadow: 0 5px 15px rgba(0,102,255,0.4);
        }

        .decrement {
          background: linear-gradient(135deg, #6600ff, #cc00ff);
          color: white;
          box-shadow: 0 5px 15px rgba(102,0,255,0.4);
        }

        .reset {
          background: linear-gradient(45deg, #ff0066, #ff3300);
          color: white;
          animation: pulse 1s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .stats-footer {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(10px);
          color: #00ffff;
          padding: 10px;
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 15px;
          font-size: 0.8rem;
          font-family: monospace;
          border-top: 2px solid #00ffff;
          z-index: 10;
        }

        @keyframes floatUp {
          0% {
            opacity: 1;
            transform: translate(0, 0);
          }
          100% {
            opacity: 0;
            transform: translate(0, -100px);
          }
        }

        @media (max-width: 768px) {
          .crazy-title { font-size: 2rem; }
          .button-area { flex-direction: column; }
          .crazy-btn { width: 100%; }
          .count-number { font-size: 80px !important; }
          .stats-footer { font-size: 0.6rem; flex-direction: column; text-align: center; }
        }
      `}</style>
    </div>
  );
};

export default CrazyCounterApp;