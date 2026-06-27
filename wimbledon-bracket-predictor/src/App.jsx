import { useMemo, useState } from 'react';
import { DRAWS } from './data/draws';
import { emptyWinners, computeBracket, pickWinner } from './bracket/bracketLogic';
import Header from './components/Header';
import FinalistBar from './components/FinalistBar';
import Bracket from './components/Bracket';
import Legend from './components/Legend';
import './App.css';

function App() {
  const [activeDraw, setActiveDraw] = useState('men');
  const [winnersByDraw, setWinnersByDraw] = useState({
    men: emptyWinners(),
    women: emptyWinners(),
  });

  const slots = DRAWS[activeDraw].slots;
  const winners = winnersByDraw[activeDraw];
  const rounds = useMemo(() => computeBracket(slots, winners), [slots, winners]);

  const champion = rounds[6][0].winner;
  const finalists = [rounds[5][0].winner, rounds[5][1].winner];

  function handlePick(round, matchIdx, playerId) {
    setWinnersByDraw((prev) => ({
      ...prev,
      [activeDraw]: pickWinner(prev[activeDraw], round, matchIdx, playerId),
    }));
  }

  function handleReset() {
    const label = DRAWS[activeDraw].label;
    if (window.confirm(`Reset the ${label} bracket? This clears every pick.`)) {
      setWinnersByDraw((prev) => ({ ...prev, [activeDraw]: emptyWinners() }));
    }
  }

  return (
    <div className="app">
      <Header
        activeDraw={activeDraw}
        onSelectDraw={setActiveDraw}
        champion={champion}
        onReset={handleReset}
      />
      <FinalistBar finalists={finalists} />
      <Bracket rounds={rounds} onPick={handlePick} />
      <Legend />
    </div>
  );
}

export default App;
