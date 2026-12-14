#include "Mover.hpp"
#include "raymath.h"
struct MouseFollower : public Mover {
public:
  MouseFollower(int width, int height, float x = 0.0f, float y = 0.0f,
                float max_speed = 50, float radius = 10)
      : Mover(width, height, x, y, max_speed, radius) {
    this->color = RED;
  }

  static float vector_mag(const Vector2 &v) { return v.x * v.x + v.y * v.y; }

  void accelerate() override {
    Vector2 mouse = {(float)GetMouseX(), (float)GetMouseY()};
    Vector2 diff =
        Vector2Subtract(mouse, this->position); // Or simply -= in cpp;
    // Ball accelerates in `contrast` with the mouse distance.
    this->acceleration = Vector2Scale(
        diff,
        1.0f / MouseFollower::vector_mag(diff)); // C++ : diff / magnititude
    this->draw_linking_line();
  }

  void draw_linking_line() {
    // Just the indicator of how acceleration value is calculated in contrast to
    // mouse distance
    const auto mouse = Vector2{(float)GetMouseX(), (float)GetMouseY()};
    const float line_thickness =
        (this->width * 20.0) /
        MouseFollower::vector_mag(mouse - this->position);
    DrawLineBezier(this->position, mouse,
                   line_thickness < 10.0f ? line_thickness : 10.0f, GRAY);
  }
};
