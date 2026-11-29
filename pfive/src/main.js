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
  let walkers = Array(2);
  p.setup = () => {
    p.createCanvas(1024, 7068);
    p.background(255);
    for (let i = 0; i < 2; i++) {
      walkers[i] = new SimpleWalker(p, 250 + 500 * i, 300, [i*255, 0, 0]);
    }
  };

  p.draw = async () => {
    walkers.forEach((w, idx) => {
      w.step(Boolean(idx)).show();
    });
  };
};
new p5(simpleRandomWalkerSketch);
