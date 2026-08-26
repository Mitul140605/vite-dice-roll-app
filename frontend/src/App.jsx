import { useMemo, useState } from 'react';

const faceDots = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

function DiceFace({ value, rolling }) {
  return (
    <div className={`dice-face ${rolling ? 'is-rolling' : ''}`} aria-label={`Die showing ${value}`}>
      {Array.from({ length: 9 }, (_, index) => (
        <span className={faceDots[value].includes(index) ? 'dot' : ''} key={index} />
      ))}
    </div>
  );
}

function App() {
  const [value, setValue] = useState(5);
  const [history, setHistory] = useState([]);
  const [rolling, setRolling] = useState(false);

  const frequency = useMemo(() => (
    [1, 2, 3, 4, 5, 6].map((number) => ({
      number,
      count: history.filter((roll) => roll === number).length,
    }))
  ), [history]);

  const maxFrequency = Math.max(1, ...frequency.map(({ count }) => count));

  const rollDice = () => {
    if (rolling) return;
    setRolling(true);
    window.setTimeout(() => {
      const nextValue = Math.floor(Math.random() * 6) + 1;
      setValue(nextValue);
      setHistory((current) => [nextValue, ...current].slice(0, 12));
      setRolling(false);
    }, 520);
  };

  const reset = () => {
    if (rolling) return;
    setValue(5);
    setHistory([]);
  };

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="eyebrow"><span className="spark" /> RANDOMIZER / 01</div>
        <h1>Roll the <em>dice.</em></h1>
        <p className="intro">Take a chance. Test your luck. Every roll is a new possibility.</p>
      </section>

      <section className="game-grid">
        <article className="roll-card">
          <div className="card-label">CURRENT ROLL</div>
          <DiceFace value={value} rolling={rolling} />
          <div className="roll-number">{value}</div>
          <button className="roll-button" disabled={rolling} onClick={rollDice}>
            <span>{rolling ? 'Rolling...' : 'Roll the dice'}</span>
            <span className="button-arrow">↗</span>
          </button>
          <p className="helper">Press the button to roll a six-sided die</p>
        </article>

        <aside className="stats-panel">
          <div className="panel-heading">
            <div>
              <div className="card-label">YOUR SESSION</div>
              <h2>Roll stats</h2>
            </div>
            <button className="reset-button" onClick={reset} disabled={rolling || history.length === 0}>Reset ↻</button>
          </div>
          <div className="summary-grid">
            <div><strong>{history.length}</strong><span>Total rolls</span></div>
            <div><strong>{history.length ? history.reduce((sum, roll) => sum + roll, 0) / history.length | 0 : '—'}</strong><span>Average</span></div>
          </div>
          <div className="chart" aria-label="Roll frequency chart">
            {frequency.map(({ number, count }) => (
              <div className="bar-column" key={number}>
                <div className="bar-track"><div className="bar" style={{ height: `${count ? (count / maxFrequency) * 100 : 6}%` }} /></div>
                <span>{number}</span>
              </div>
            ))}
          </div>
          <div className="history-heading"><span>RECENT ROLLS</span><span>{history.length ? `${history.length} shown` : 'No rolls yet'}</span></div>
          <div className="history-list">
            {history.length ? history.map((roll, index) => <span className="history-pill" key={`${roll}-${index}`}>{roll}</span>) : <p className="empty-state">Your rolls will appear here.</p>}
          </div>
        </aside>
      </section>

      <footer><span>ONE DIE. INFINITE OUTCOMES.</span><span>BUILT FOR A LITTLE LUCK <b>✦</b></span></footer>
    </main>
  );
}

export default App;
