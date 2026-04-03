'use client';

import { useEffect, useRef } from 'react';
import { Game } from '../engine/Game';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Game | null>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const game = new Game();
    gameRef.current = game;
    game.init(containerRef.current);

    return () => {
      game.destroy();
      gameRef.current = null;
    };
  }, []);

  return <div id="game-container" ref={containerRef} />;
}
