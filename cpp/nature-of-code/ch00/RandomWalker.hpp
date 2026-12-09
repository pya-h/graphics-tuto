#include <raylib.h>

typedef unsigned char byte;

class RandomWalker {
protected:
  float x, y;
  Color color;
  const unsigned int MAX_STEP_SIZE;

public:
  RandomWalker(const float x = 0.0f, const float y = 0.0f, const unsigned int maxStepSize = 1,
               Color color = Color{(byte)0, (byte)0, (byte)0})
      : MAX_STEP_SIZE(maxStepSize), x(x), y(y), color(color) {}

  void setColor(Color color) { this->color = color; }
  void show();
  virtual RandomWalker& step();
};
