import { TempleNightScene } from "./shaders/temple-night/TempleNightScene";
import "./shaders/threeui.css";

export function Scene() {
  return (
    <div className="shader-frame">
      <TempleNightScene
        variant="temple-night"
      />
    </div>
  );
}

export default function TemplePage() {
  return (
    <main className="temple-page">
      <Scene />
    </main>
  );
}
