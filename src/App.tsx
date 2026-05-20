import { Switch, Route, useParams } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { GameProvider } from "@/components/GameProvider";
import { TitleScreen } from "@/pages/TitleScreen";
import { OpeningScreen } from "@/pages/OpeningScreen";
import { MapScreen } from "@/pages/MapScreen";
import { GameScreen } from "@/pages/GameScreen";
import { EndingScreen } from "@/pages/EndingScreen";
import { useGame, RoomId } from "@/store/gameStore";
import { useEffect } from "react";

const queryClient = new QueryClient();

function GameScreenWrapper() {
  const { roomId } = useParams<{ roomId: string }>();
  const { navigateToRoom, state } = useGame();

  useEffect(() => {
    if (roomId && roomId !== state.currentRoom) {
      if (state.unlockedRooms.includes(roomId as RoomId)) {
        navigateToRoom(roomId as RoomId);
      }
    }
  }, [roomId]);

  return <GameScreen />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={TitleScreen} />
      <Route path="/opening" component={OpeningScreen} />
      <Route path="/map" component={MapScreen} />
      <Route path="/game/:roomId" component={GameScreenWrapper} />
      <Route path="/ending" component={EndingScreen} />
      <Route component={TitleScreen} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <GameProvider>
          <Router />
        </GameProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
