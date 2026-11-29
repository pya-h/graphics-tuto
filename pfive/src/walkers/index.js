import p5 from "p5";
import { SimpleWalker } from "./walker";

const movingCircleSketch = (p) => {
  p.setup = () => {
    p.createCanvas(800, 600);
  };
  p.draw = () => {
    p.background(220);
    p.stroke(0);
    p.strokeWeight(5);
    p.circle(p.mouseX, p.mouseY, 50);
  };
};

const simpleRandomWalkerSketch = (p) => {
  const walkersCount = 3;
  let walkers = Array(walkersCount);
  p.setup = () => {
    p.createCanvas(1024, 768);
    p.background(255);
    for (let i = 0; i < walkersCount; i++) {
      walkers[i] = new SimpleWalker(p, 255 * (i + 1), 300, [(i%2) * 255, 0, Math.max(i - 1, 0) * 255]);
    }
  };

  p.draw = async () => {
    walkers.forEach((w, idx) => {
      w.step(Boolean(idx), idx > 1).show();
    });
  };
};
new p5(simpleRandomWalkerSketch);
