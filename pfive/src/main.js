import p5 from "p5";
import { DownRightWalker, LevyFlightWalker } from "./walkers/walker";
import MouseFollower from "./walkers/mouseFollower";
import paintSplatter from "./gaussian/splatter";
import { GaussianWalker } from "./walkers/gaussianWalker";
import { CustomDistributionWalker } from "./walkers/customDistWalker";
import { PerlinNoiseWalker } from "./walkers/perlinNoise";
import { Mover } from "./mover/mover";

const randomDistribution = (p) => {
  const count = 20;
  const numbers = Array(count).fill(0);
  const width = 800,
    height = 600;
  const widthSegments = width / count;
  p.setup = () => {
    p.createCanvas(width, height);
    p.background(255);
  };

  p.draw = () => {
    const rnd = p.floor(p.random(count));
    numbers[rnd]++;
    p.stroke(0);
    p.fill(rnd * 10, (count - rnd) * 20, (count - rnd / 2) * 20);
    p.rect(widthSegments * rnd + 5, height - numbers[rnd], widthSegments - 5, numbers[rnd]); // rect(x,y,w,h)
  };
};

const visualizer = (p) => {
  const w = 800,
    h = 600;
  const count = 20;
  const barWidth = w / 20;
  const backgroundColor = 255;
  const states = Array(count).fill(h / 2);
  p.setup = () => {
    p.createCanvas(w, h);
    p.background(backgroundColor, backgroundColor, backgroundColor);
    for (let i = 0; i < count; i++) {
      p.stroke(0);
      p.fill(
        ...Array(3)
          .fill()
          .map(() => p.floor(p.random(255))),
      );
      p.rect(barWidth * i, h - states[i], barWidth, states[i]);
    }
  };
  p.draw = async () => {
    const barIndex = p.floor(p.random(count));
    // p.fill(backgroundColor, backgroundColor, backgroundColor);
    // p.noStroke()
    p.erase();
    p.rect(barWidth * barIndex, 0, barWidth, h);
    states[barIndex] = p.floor(p.random(h));
    p.stroke(0);
    p.fill(
      ...Array(3)
        .fill()
        .map(() => p.floor(p.random(255))),
    );
    p.noErase();
    p.rect(barWidth * barIndex, h - states[barIndex], barWidth, states[barIndex]);
    await new Promise((res, rej) => setTimeout(res, 10));
  };
};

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

const gaussianCustomLevyFlightWalker = (p) => {
  const width = 1600,
    height = 900;
  const walkers = [GaussianWalker, CustomDistributionWalker, LevyFlightWalker].map(
    (cls, idx) => new cls(p, ((idx + 1) * width) / 4, height / 2),
  );

  p.setup = () => {
    p.createCanvas(width, height);
    p.background(255);
  };

  p.draw = () => {
    walkers.forEach(w => w.step().show());
  };
};

const perlinNoiseWalker = p => {
  const width = 1600,
    height = 900;
  const w = new PerlinNoiseWalker(p, width, height, true, 100);
  p.setup = () => {
    p.createCanvas(width, height);
    p.background(255);
  }

  p.draw = () => {
    w.step().show();
  }
}
// new p5(randomDistribution);
// new p5(specialWalker);
// new p5(paintSplatter);
// new p5(gaussianCustomLevyFlightWalker);
// new p5(perlinNoiseWalker);

const simpleMover = p => {
  const width = 1600,
    height = 900;
  const mover = new Mover(p, width, height);
  p.setup = () => {
    p.createCanvas(width, height);

  }

  p.draw = () => {
    mover.update();
    mover.show();
  }
}

const mouseAccelerator = p => {
  const width = 1600,
    height = 900;
  const mover = new Mover(p, width, height);
  p.setup = () => {
    p.createCanvas(width, height);
    mover.setAccelerator(() => {
      const diff = p.createVector(p.mouseX, p.mouseY).sub(mover.position);
      const diffValue = diff.mag();
      diff.normalize();
      return diff.div(diffValue) // this makes the mover accelerates faster in contrast to distance
    })
  }

  p.draw = () => {
    mover.update(false);
    mover.show();
  }
}
new p5(mouseAccelerator)
