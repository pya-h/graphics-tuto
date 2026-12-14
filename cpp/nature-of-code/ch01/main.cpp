#include "Mover.hpp"

#define WIDTH 1024
#define HEIGHT 768

int main() {
    InitWindow(WIDTH, HEIGHT, "Mover Example");
    Mover mover = {WIDTH, HEIGHT, WIDTH / 2.0f, HEIGHT / 2.0f};
    SetTargetFPS(60);
    while(!WindowShouldClose()) {
        BeginDrawing();
            ClearBackground(RAYWHITE);
            mover.update();
            mover.show();
        EndDrawing();
    }
}
