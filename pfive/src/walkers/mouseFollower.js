import { Walker } from "./walker";

export default class MouseFollower extends Walker {
  step(tendency) {
    const rnd = this.p5.random(1);
    if (rnd < tendency) {
      this.x += this.x < this.p5.mouseX ? +1 : this.x > this.p5.mouseX ? -1 : 0;
      this.y += this.y < this.p5.mouseY ? +1 : this.y > this.p5.mouseY ? -1 : 0;
    } else {
      this.x += this.p5.floor(2 * (rnd - tendency) / (1 - tendency)) - 1;
      this.y += this.p5.floor(this.p5.random(3)) - 1;
    }
    return this;
  }
}
