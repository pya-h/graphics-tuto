#include "RandomWalker.hpp"
#include <raylib.h>

#define WIDTH 1024
#define HEIGHT 768

int main() {
  InitWindow(WIDTH, HEIGHT, "Random Walker");
  BeginDrawing();
  ClearBackground(RAYWHITE);
  EndDrawing();
  SetTargetFPS(60); // Not doing this, will make the drawing so slow that on
                    // each loop step, you black and white background change.
  RandomWalker walker(WIDTH / 2, HEIGHT / 2, 1, BLACK);
  while (!WindowShouldClose()) {
    walker.setColor(Color{(byte)GetRandomValue(0, 255),
                          (byte)GetRandomValue(0, 255),
                          (byte)GetRandomValue(0, 255), 255});
    walker.step().show();
  }
}
