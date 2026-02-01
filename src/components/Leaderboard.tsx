'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { PlayerRow } from './PlayerRow';
import type { Player } from '@/lib/sheets';

const VISIBLE_COUNT = 10;
const REFRESH_INTERVAL = 60000; // 60 seconds

export function Leaderboard() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchPlayers = useCallback(async () => {
    try {
      const res = await fetch('/api/players');
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setPlayers(data);
      setLastUpdated(new Date());
      setError(null);
    } catch (err) {
      setError('Failed to load leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlayers();

    const interval = setInterval(fetchPlayers, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchPlayers]);

  const visiblePlayers = players.slice(0, VISIBLE_COUNT);
  const hasMore = players.length > VISIBLE_COUNT;

  if (loading) {
    return (
      <Card className="w-full max-w-2xl">
        <CardContent className="p-4 sm:p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="w-full max-w-2xl">
        <CardContent className="p-4 sm:p-8">
          <p className="text-center text-destructive">{error}</p>
          <Button onClick={fetchPlayers} className="mt-4 mx-auto block">
            Ще раз
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader className="text-center px-3 py-4 sm:px-6 sm:py-6">
        <CardTitle className="text-xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Лідерборд
        </CardTitle>
        {lastUpdated && (
          <p className="text-xs sm:text-sm text-muted-foreground">
            Оновлено: {lastUpdated.toLocaleTimeString()}
          </p>
        )}
      </CardHeader>
      <CardContent className="space-y-1 sm:space-y-2 px-2 sm:px-6">
        {visiblePlayers.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            No players yet
          </p>
        ) : (
          <>
            {visiblePlayers.map((player) => (
              <PlayerRow key={player.rank} player={player} />
            ))}

            {hasMore && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full mt-4 text-sm sm:text-base"
                  >
                    Показати усіх ({players.length} учасників)
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[85vh] overflow-y-auto mx-2">
                  <DialogHeader>
                    <DialogTitle className="text-lg sm:text-2xl">
                      Повний Лідерборд
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-1 sm:space-y-2 mt-2 sm:mt-4">
                    {players.map((player) => (
                      <PlayerRow key={player.rank} player={player} />
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
