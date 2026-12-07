export class Walker {
  constructor(p5, x = 0, y = 0, color = [0, 0, 0]) {
    this.p5 = p5;
    this.x = x;
    this.y = y;
    this.color = color;
  }

  show() {
    this.p5.stroke(...this.color);
    this.p5.point(this.x, this.y);
  }
  step(...args) {}
}
export class SimpleWalker extends Walker {
  step(diagonalMoves = false, unitSteps = false) {
    if (!diagonalMoves) {
      const choice = this.p5.floor(this.p5.random(4));
      switch (choice) {
        case 0:
          this.x++;
          break;
        case 1:
          this.x--;
          break;
        case 2:
          this.y++;
          break;
        default:
          this.y--;
          break;
      }
    } else {
      this.x += unitSteps ? this.p5.floor(this.p5.random(3) - 1) : this.p5.random(-1, 1);
      this.y += unitSteps ? this.p5.floor(this.p5.random(3) - 1) : this.p5.random(-1, 1);
    }
    return this;
  }
}

export class DownRightWalker extends Walker {
  step(tendencyPercentage = 0.5) {
    const choice = this.p5.random(10);
    const highTendencyThreshold = tendencyPercentage * 10;
    const downThreshold = highTendencyThreshold / 2;
    const upThreshold = highTendencyThreshold + (10 - highTendencyThreshold) / 2;
    console.log(downThreshold, highTendencyThreshold, upThreshold);
    if (choice < downThreshold) {
      this.y++;
    } else if (choice < highTendencyThreshold) {
      this.x++;
    } else if (choice < upThreshold) {
      this.y--;
    } else {
      this.x--;
    }
    return this;
  }
}

export class LevyFlightWalker extends Walker {
  step(flightTendency = 0.01) {
    const r = this.p5.random(1);
    if (r <= flightTendency) {
      this.x += this.p5.random(-10, 10);
      this.y += this.p5.random(-10, 10);
    } else {
      this.x += this.p5.random(-1, 1);
      this.y += this.p5.random(-1, 1);
    }
    return this;
  }
}
