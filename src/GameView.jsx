import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X, SkipBack, SkipForward } from 'lucide-react';
import parsePGN  from './ParsePGN';
import tournamentRounds from './TournamentRounds';

const GameView = () => {
  const { roundId, gameId } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [moveIndex, setMoveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const round = tournamentRounds.find(r => r.id === parseInt(roundId));

  useEffect(() => {
    const loadGame = async () => {
      if (!round) {
        setLoading(false);
        return;
      }

      setLoading(true);
      
      try {
        const response = await fetch(round.url);
        if (!response.ok) {
          throw new Error(`Failed to load ${round.name}`);
        }
        const pgnText = await response.text();
        const parsedGames = parsePGN(pgnText);
        const selectedGame = parsedGames[parseInt(gameId)];
        setGame(selectedGame);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadGame();
  }, [roundId, gameId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
        <div className="text-center text-white text-xl">Loading game...</div>
      </div>
    );
  }

  if (!game || !round) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-900 border border-red-700 rounded-lg p-6 text-center">
            <p className="text-red-200 text-lg mb-4">Game not found</p>
            <Link to="/" className="text-blue-400 hover:text-blue-300">
              ← Back to Rounds
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const maxMoves = game.moves.reduce((sum, move) => 
    sum + (move.white ? 1 : 0) + (move.black ? 1 : 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-slate-800 rounded-lg shadow-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <Link
                to={`/round/${roundId}`}
                className="text-blue-400 hover:text-blue-300 mb-2 flex items-center gap-2"
              >
                ← Back to {round.name}
              </Link>
              <h2 className="text-2xl font-bold text-white">
                {game.headers.White} vs {game.headers.Black}
              </h2>
            </div>
            <Link
              to={`/round/${roundId}`}
              className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition"
            >
              <X className="w-6 h-6 text-white" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
            <div className="bg-slate-700 p-4 rounded-lg">
              <div className="text-slate-400">Round</div>
              <div className="text-white">{round.name}</div>
            </div>
            <div className="bg-slate-700 p-4 rounded-lg">
              <div className="text-slate-400">Event</div>
              <div className="text-white">{game.headers.Event}</div>
            </div>
            <div className="bg-slate-700 p-4 rounded-lg">
              <div className="text-slate-400">Date</div>
              <div className="text-white">{game.headers.Date}</div>
            </div>
            <div className="bg-slate-700 p-4 rounded-lg">
              <div className="text-slate-400">Result</div>
              <div className="text-white font-bold">{game.headers.Result}</div>
            </div>
            {game.headers.TimeControl && (
              <div className="bg-slate-700 p-4 rounded-lg">
                <div className="text-slate-400">Time Control</div>
                <div className="text-white">{game.headers.TimeControl}</div>
              </div>
            )}
            {game.headers.Termination && (
              <div className="bg-slate-700 p-4 rounded-lg col-span-2">
                <div className="text-slate-400">Termination</div>
                <div className="text-white">{game.headers.Termination}</div>
              </div>
            )}
          </div>

          <div className="bg-slate-700 rounded-lg p-6 mb-6">
            <h3 className="text-white font-bold mb-4">Moves</h3>
            <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
              {game.moves.map((move, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-slate-400 w-12">{idx + 1}.</span>
                  <span 
                    className={`flex-1 px-2 py-1 rounded ${
                      moveIndex === idx * 2 + 1 ? 'bg-blue-600 text-white' : 'text-slate-300'
                    }`}
                  >
                    {move.white}
                  </span>
                  {move.black && (
                    <span 
                      className={`flex-1 px-2 py-1 rounded ${
                        moveIndex === idx * 2 + 2 ? 'bg-blue-600 text-white' : 'text-slate-300'
                      }`}
                    >
                      {move.black}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center gap-4">
            <button
              onClick={() => setMoveIndex(0)}
              disabled={moveIndex === 0}
              className="p-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600 rounded-lg transition"
            >
              <SkipBack className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => setMoveIndex(Math.max(0, moveIndex - 1))}
              disabled={moveIndex === 0}
              className="p-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600 rounded-lg transition"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <span className="text-white font-mono text-lg px-4">
              Move {moveIndex} / {maxMoves}
            </span>
            <button
              onClick={() => setMoveIndex(Math.min(maxMoves, moveIndex + 1))}
              disabled={moveIndex === maxMoves}
              className="p-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600 rounded-lg transition"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => setMoveIndex(maxMoves)}
              disabled={moveIndex === maxMoves}
              className="p-3 bg-slate-700 hover:bg-slate-600 disabled:bg-slate-800 disabled:text-slate-600 rounded-lg transition"
            >
              <SkipForward className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameView;
