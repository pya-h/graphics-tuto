#include <raylib.h>
#include <raymath.h>

struct Mover {
protected:
  Vector2 position, velocity, acceleration;
  int width, height;
  const float max_speed;
  float radius;
  Color color = BLACK;
public:
  Mover(int width, int height, float x = 0, float y = 0, float max_speed = 50,
        float radius = 10)
      : width(width), height(height), position{x, y}, velocity{0.0f, 0.0f},
        acceleration{0.001f, 0.001f}, max_speed(max_speed), radius(radius) {}

  virtual void accelerate() {}
  void update() {
    this->accelerate();
    this->velocity = Vector2Add(this->velocity, this->acceleration);
    this->check_speed_limits();
    this->position = this->position + this->velocity; // Only available in C++
    this->check_edges();
  }

  void check_speed_limits() {
    const auto vx_sign = this->velocity.x < 0 ? -1 : 1,
               vy_sign = this->velocity.y < 0 ? -1 : 1;
    if (this->velocity.x * vx_sign > max_speed) {
      this->velocity.x = vx_sign * max_speed;
    }
    if (this->velocity.y * vy_sign > max_speed) {
      this->velocity.y = vy_sign * max_speed;
    }
  }

  void check_edges(bool should_baounce = true) {
    if (!should_baounce) {
      if (this->position.x > this->width) {
        this->position.x = 0;
      } else if (this->position.x < 0) {
        this->position.x = this->width;
      }
      if (this->position.y > this->height) {
        this->position.y = 0;
      } else if (this->position.y < 0) {
        this->position.y = height;
      }
      return;
    }

    if (this->position.x + this->radius > this->width ||
        this->position.x - this->radius < 0) {
      this->velocity.x *= -1.0f;
      this->acceleration.x *= -1.0f;
    }
    if (this->position.y + this->radius > this->height ||
        this->position.y - this->radius < 0) {
      this->velocity.y *= -1.0f;
      this->acceleration.y *= -1.0f;
    }
  }

  void show() {
    ClearBackground(RAYWHITE);
    DrawCircleV(this->position, this->radius, this->color);
  }

  Vector2 get_position() {
      return this->position;
  }

  Vector2 get_velocity() {
      return this->velocity;
  }

  Vector2 get_acceleration() {
      return this->acceleration;
  }
};
