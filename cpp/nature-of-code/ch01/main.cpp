#include "MouseFollower.hpp"

#define WIDTH 1024
#define HEIGHT 768

int main() {
  InitWindow(WIDTH, HEIGHT, "Mover Example");
  Mover mover = {WIDTH, HEIGHT, WIDTH / 4.0f, HEIGHT / 2.0f};
  MouseFollower follower = {WIDTH, HEIGHT, WIDTH * 0.75f, HEIGHT / 2.0f};
  SetTargetFPS(60);
  while (!WindowShouldClose()) {
    BeginDrawing();
        ClearBackground(RAYWHITE);
        mover.update();
        mover.show();
        follower.update();
        follower.show();
    EndDrawing();
  }
}
