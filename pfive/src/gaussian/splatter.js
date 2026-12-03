import p5 from "p5";

const paintSplatter = p => {
  const width = 1024, height = 768;
  p.setup = () => {
    p.createCanvas(width, height);
    p.background(255);
  }
  const xDeviation = 128, yDeviation = 64;
  p.draw = () => {
    const x = p.randomGaussian(width / 2, xDeviation); // NOTE: ===> (width/2) * randomGaussian + xDeviation
    const y = p.randomGaussian(height / 2, yDeviation);
    const colorIntensity = 255 - Math.sqrt((x - width / 2) ** 2 + (y - height / 2) ** 2);
    p.stroke(0, 0, colorIntensity);
    p.fill(0, 0, colorIntensity);
    p.circle(x, y, 5);
  }
}

export default paintSplatter;
