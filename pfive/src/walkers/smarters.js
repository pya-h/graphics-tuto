import p5 from "p5";
import { DownRightWalker } from "./walkers/walker";
import MouseFollower from "./walkers/mouseFollower";

const specialWalker = (p) => {
  const walkers = [new DownRightWalker(p, 200, 350), new MouseFollower(p, 600, 350)];
  p.setup = () => {
    p.createCanvas(1024, 768);
    p.background(255);
  };

  p.draw = () => {
    for (const walker of walkers) walker.step(0.1).show();
  };
};

new p5(specialWalker);
