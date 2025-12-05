import { Link } from 'react-router-dom';
import tournamentRounds from './TournamentRounds';

const TournamentHome = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">Chess Tournament</h1>
        
        <div className="grid gap-4 md:grid-cols-2">
          {tournamentRounds.map((round) => (
            <Link
              key={round.id}
              to={`/round/${round.id}`}
              className="bg-slate-800 hover:bg-slate-700 rounded-lg shadow-lg p-8 transition text-center block"
            >
              <h2 className="text-2xl font-bold text-white mb-2">{round.name}</h2>
              <p className="text-slate-400">Click to view games</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TournamentHome;
