import { useState } from 'react';
import sounds from './sounds/SoundEngine';
import WelcomeScreen from './components/screens/WelcomeScreen';
import ModuleSelect from './components/screens/ModuleSelect';
import MemoryGame from './components/games/MemoryGame';
import ColorGame from './components/games/ColorGame';
import PatternGame from './components/games/PatternGame';
import AssociationGame from './components/games/AssociationGame';
import PlanningGame from './components/games/PlanningGame';

const GAME_MAP = {
  1: MemoryGame,
  2: ColorGame,
  3: PatternGame,
  4: AssociationGame,
  5: PlanningGame,
};

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [module, setModule] = useState(null);
  const [transitioning, setTransitioning] = useState(false);

  const navigate = (target, mod = null) => {
    setTransitioning(true);
    setTimeout(() => {
      setScreen(target);
      setModule(mod);
      setTransitioning(false);
    }, 200);
  };

  const goModules = () => navigate("modules");

  let content;

  if (screen === "welcome") {
    content = <WelcomeScreen onStart={() => { sounds.init(); navigate("modules"); }} />;
  } else if (screen === "modules") {
    content = <ModuleSelect onSelect={(id) => navigate("game", id)} onBack={() => navigate("welcome")} />;
  } else if (screen === "game" && module) {
    const GameComponent = GAME_MAP[module] || ModuleSelect;
    content = <GameComponent onBack={goModules} />;
  }

  return (
    <div style={{
      opacity: transitioning ? 0 : 1,
      transition: "opacity 0.2s ease-out",
      minHeight: "100vh",
    }}>
      {content}
    </div>
  );
}
