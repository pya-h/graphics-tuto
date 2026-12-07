import { Walker } from "./walker";

export class PerlinNoiseWalker {
  constructor(p5, width, height, randomizePositionStepInstead = false, yOffset = 1000, ellipseA = 20, ellipseB = 10) {
    this.p5 = p5;
    this.width = width;
    this.height = height;
    this.x = this.width / 2;
    this.y = this.height / 2;
    this.tX = 0;
    this.tY = yOffset;
    this.ellipseA = ellipseA;
    this.ellipseB = ellipseB;
    this.randomizePositionStepInstead = randomizePositionStepInstead;
  }
  step(tStep = 0.01, maxStepSize = 10) {
    const nX = this.p5.noise(this.tX);
    // this.x = this.p5.map(nX, 0, 1, 0, this.width); // Random position
    // this.x += this.p5.map(nX, 0, 1, 0, this.width); // Random step
    // Combine two above with a bool flag: =>
    this.x = this.randomizePositionStepInstead
      ? this.x + this.p5.map(nX, 0, 1, 0, maxStepSize) * this.p5.random([1, -1])
      : this.p5.map(nX, 0, 1, 0, this.width);
    const nY = this.p5.noise(this.tY);
    // this.y = this.p5.map(nY, 0, 1, 0, this.height);
    this.y = this.randomizePositionStepInstead
      ? this.y + this.p5.map(nY, 0, 1, 0, maxStepSize) * this.p5.random([1, -1])
      : this.p5.map(nY, 0, 1, 0, this.height);
    console.log(this.x, this.y);
    this.tX += tStep;
    this.tY += tStep;
    return this;
  }
  show() {
    this.p5.stroke(0);
    this.p5.fill(220);
    this.p5.ellipse(this.x, this.y, this.ellipseA, this.ellipseB);
  }
}
