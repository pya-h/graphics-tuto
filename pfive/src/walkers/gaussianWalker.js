import { Walker } from "./walker";

export class GaussianWalker {
  constructor(p5, x = 0, y = 0, color = [0, 0, 0]) {
    this.p5 = p5;
    this.position = p5.createVector(x, y); // Did not extended the class from Walker, to use Vector here.
    this.velocity = p5.createVector(0, 0);
    this.color = color;
  }
  step(spec = null) {
    this.velocity = new this.p5.createVector(
      ...[0, 0].map(() =>
        spec ? this.randomGaussian(spec?.mean ?? 0, spec?.deviation ?? 1) : this.p5.randomGaussian(),
      ),
    );
    this.position.add(this.velocity);
    return this;
  }

  show() {
    this.p5.stroke(...this.color);
    this.p5.point(this.position.x, this.position.y);
  }
}
