import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, SkipBack, SkipForward } from 'lucide-react';
import { BrowserRouter, Routes, Route, useParams, useNavigate, Link } from 'react-router-dom';
import GameView from './GameView';
import RoundView from './RoundView';
import TournamentHome from './TournamentHome';

// Configuration: Add your PGN file URLs here
const tournamentRounds = [
  { id: 1, name: 'Round 1', url: '/pgn/round1.pgn' },
  { id: 2, name: 'Round 2', url: '/pgn/round2.pgn' },
  { id: 3, name: 'Round 3', url: '/pgn/round3.pgn' },
  { id: 4, name: 'Round 4', url: '/pgn/round4.pgn' },
];


const PGNViewer = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TournamentHome />} />
        <Route path="/round/:roundId" element={<RoundView />} />
        <Route path="/round/:roundId/game/:gameId" element={<GameView />} />
      </Routes>
    </BrowserRouter>
  );
};

export default PGNViewer;
