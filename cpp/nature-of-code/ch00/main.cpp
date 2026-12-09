#include "GaussianWalker.hpp" // Also includes RandomWalker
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
  RandomWalker normalWalker((int)(WIDTH / 4), (int)(HEIGHT / 2), 1, BLACK);
  GaussianWalker gaussianWalker(0.75 * WIDTH, (int)(HEIGHT / 2), 1, RED);
  while (!WindowShouldClose()) {
    // normalWalker.setColor(Color{(byte)GetRandomValue(0, 255),
    //                       (byte)GetRandomValue(0, 255),
    //                       (byte)GetRandomValue(0, 255), 255}); // In case we
    //                       want random color steps;

    normalWalker.step().show();
    gaussianWalker.step().show();
  }
  CloseWindow();
}
