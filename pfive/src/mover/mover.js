export class Mover {
  constructor(p5, width, height, x = undefined, y = undefined, maxSpeed = 50, accelerate = undefined) {
    this.p5 = p5;
    this.width = width;
    this.height = height;
    this.position = p5.createVector(x != null ? x : width / 2, y != null ? y : height / 2);
    this.velocity = p5.createVector(0, 0);
    this.acceleration = null;
    this.maxSpeed = maxSpeed;
    this.accelerate =
      accelerate != null
        ? accelerate
        : () => (this.acceleration != null ? this.acceleration : p5.createVector(0.001, 0.001));
  }

  setAccelerator(f) {
    this.accelerate = f;
  }
  checkEdges(bounce = true) {
    if (!bounce) {
      if (this.position.x >= this.width) {
        this.position.x = 0;
      } else if (this.position.x < 0) {
        this.position.x = this.width;
      }
      if (this.position.y > this.height) {
        this.position.y = 0;
      } else if (this.position.y < 0) {
        this.position.y = this.height;
      }
      return;
    }
    if (this.position.x > this.width || this.position.x < 0) {
      this.velocity.x *= -1;
      this.acceleration.x *= -1;
    }
    if (this.position.y > this.height || this.position.y < 0) {
      this.velocity.y *= -1;
      this.acceleration.y *= -1;
    }
  }

  show() {
    this.p5.background(255);
    this.p5.stroke(0);
    this.p5.strokeWeight(5);
    this.p5.noFill();
    this.p5.rect(0, 0, this.width, this.height);
    this.p5.stroke(0);
    this.p5.fill(50);
    this.p5.circle(this.position.x, this.position.y, 50);
  }

  update(bounce = true) {
    this.acceleration = this.accelerate();
    this.velocity.add(this.acceleration);
    this.velocity.limit(this.maxSpeed);
    this.position.add(this.velocity);
    this.checkEdges(bounce);
  }
}
