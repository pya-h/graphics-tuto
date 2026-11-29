import p5 from "p5";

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

new p5(randomDistribution);
