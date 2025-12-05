import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import parsePGN from './ParsePGN'
import tournamentRounds from './TournamentRounds';

const RoundView = () => {
  const { roundId } = useParams();
  const navigate = useNavigate();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const round = tournamentRounds.find(r => r.id === parseInt(roundId));

  useEffect(() => {
    const loadRound = async () => {
      if (!round) {
        setError('Round not found');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(round.url);
        if (!response.ok) {
          throw new Error(`Failed to load ${round.name}`);
        }
        const pgnText = await response.text();
        const parsedGames = parsePGN(pgnText);
        setGames(parsedGames);
      } catch (err) {
        setError(err.message);
        setGames([]);
      } finally {
        setLoading(false);
      }
    };

    loadRound();
  }, [roundId]);

  if (!round) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-red-900 border border-red-700 rounded-lg p-6 text-center">
            <p className="text-red-200 text-lg mb-4">Round not found</p>
            <Link to="/" className="text-blue-400 hover:text-blue-300">
              ← Back to Rounds
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <Link
              to="/"
              className="text-blue-400 hover:text-blue-300 mb-2 flex items-center gap-2"
            >
              ← Back to Rounds
            </Link>
            <h1 className="text-4xl font-bold text-white">{round.name}</h1>
          </div>
        </div>

        {loading ? (
          <div className="text-center text-white text-xl">Loading games...</div>
        ) : error ? (
          <div className="bg-red-900 border border-red-700 rounded-lg p-6 text-center">
            <p className="text-red-200 text-lg mb-4">{error}</p>
            <p className="text-red-300 text-sm">
              Make sure the PGN files are placed in the correct location on your server.
            </p>
          </div>
        ) : games.length === 0 ? (
          <div className="bg-slate-800 rounded-lg p-12 text-center">
            <p className="text-slate-400">No games found in this round.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {games.map((game, idx) => (
              <div key={idx} className="bg-slate-800 rounded-lg shadow-lg p-6 hover:bg-slate-750 transition">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {game.headers.White} vs {game.headers.Black}
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-slate-400">White: </span>
                        <span className="text-white">{game.headers.White}</span>
                        {game.headers.WhiteElo && (
                          <span className="text-slate-400"> ({game.headers.WhiteElo})</span>
                        )}
                      </div>
                      <div>
                        <span className="text-slate-400">Black: </span>
                        <span className="text-white">{game.headers.Black}</span>
                        {game.headers.BlackElo && (
                          <span className="text-slate-400"> ({game.headers.BlackElo})</span>
                        )}
                      </div>
                      <div>
                        <span className="text-slate-400">Result: </span>
                        <span className="text-white font-bold">{game.headers.Result}</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Date: </span>
                        <span className="text-white">{game.headers.Date}</span>
                      </div>
                    </div>
                  </div>
                  <Link
                    to={`/round/${roundId}/game/${idx}`}
                    className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition whitespace-nowrap"
                  >
                    View Game
                  </Link>
                </div>
                {game.headers.Termination && (
                  <div className="text-sm text-slate-400 mt-2">
                    {game.headers.Termination}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoundView;