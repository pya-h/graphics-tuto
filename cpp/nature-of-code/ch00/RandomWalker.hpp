#include <raylib.h>

typedef unsigned char byte;

class RandomWalker {
private:
  int x, y;
  Color color;
  const unsigned int MAX_STEP_SIZE;

public:
  RandomWalker(const int x = 0, const int y = 0, const unsigned int maxStepSize = 1,
               Color color = Color{(byte)0, (byte)0, (byte)0})
      : MAX_STEP_SIZE(maxStepSize), x(x), y(y), color(color) {}

  void setColor(Color color) { this->color = color; }
  void show();
  RandomWalker& step();
};
