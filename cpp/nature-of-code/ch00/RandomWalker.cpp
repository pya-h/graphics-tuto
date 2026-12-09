#include "RandomWalker.hpp"
#include "raylib.h"

void RandomWalker::show() {
  BeginDrawing();
  DrawPixel(this->x, this->y, this->color);
  EndDrawing();
}

RandomWalker& RandomWalker::step() {
  this->x +=
      GetRandomValue(-(int)this->MAX_STEP_SIZE, (int)this->MAX_STEP_SIZE);
  this->y +=
      GetRandomValue(-(int)this->MAX_STEP_SIZE, (int)this->MAX_STEP_SIZE);
  return *this; // to ease ->show() call after this.
}
