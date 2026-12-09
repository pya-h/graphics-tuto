#include <raylib.h>
typedef unsigned char uch;

int main() {
  InitWindow(1024, 768, "Whatever!");
  int prevX = 0, prevY = 0, rnd = GetRandomValue(0, 255); // random number to prevent color sameness on specific positions.
  while (!WindowShouldClose()) {
    BeginDrawing();
    ClearBackground(WHITE);
    const int x = GetMouseX(), y = GetMouseY();
    if(x != prevX || y != prevY) { // generate randoms only on move.
        rnd = GetRandomValue(0, 255);
    }
    DrawRectangle(x, y, 500, 150, ORANGE);
    DrawRectangle(x, y, 500, 150,
                  Color{uch((rnd * x) % 255), uch((rnd * y) % 255),
                        uch((rnd * x * y) % 255), 255});
    prevX = x, prevY = y;
    EndDrawing();
  }
  CloseWindow();
}
