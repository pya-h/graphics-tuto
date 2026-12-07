export class CustomDistributionWalker {
  constructor(p5, x = 0, y = 0, color = [0, 0, 0]) {
    this.p5 = p5;
    this.position = this.p5.createVector(x, y);
    this.color = color;
  }

  show() {
    this.p5.stroke(...this.color);
    this.p5.point(this.position.x, this.position.y);
  }

  step(maxStepSize = 5) {
    const velocity = this.p5.createVector(
      maxStepSize * CustomDistributionWalker.acceptRejectAlgorithm(this.p5) * this.p5.random([1, -1]),
      maxStepSize * CustomDistributionWalker.acceptRejectAlgorithm(this.p5) * this.p5.random([1, -1]),
    );
    this.position.add(velocity);
    return this;
  }

  static acceptRejectAlgorithm(p5) {
    let randomNum = p5.random(1);
    randomNum *= randomNum; // probability <= r^2
    while (true) {
      const qualifyingValue = p5.random(1);
      if (qualifyingValue <= randomNum) {
        // The custom dist always uses <= to figure out whether event happened. So it can not be used for negative numbers.
        // For that we could another random pick between [1,-1] and second chance will negate the number, so extends
        // random range of [0, 1] => [-1, 1]
        return randomNum;
      }
    }
    // never
    return 0;
  }
}
