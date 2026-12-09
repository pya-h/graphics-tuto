#include "RandomWalker.hpp"
#include <random>

#define GAUSSIAN_MEAN_POINT 0

class GaussianWalker : public RandomWalker {
private:
  std::mt19937 randomGenerator;
  std::normal_distribution<float> nextGaussian;

public:
  GaussianWalker(const float x = 0.0f, const float y = 0.0f,
                 const unsigned int deviation = 1, Color color = BLACK)
      : RandomWalker(x, y, deviation, color),
        randomGenerator(std::random_device{}()),
        nextGaussian(GAUSSIAN_MEAN_POINT, this->MAX_STEP_SIZE) {}

  float getRandom() { return this->nextGaussian(this->randomGenerator); }

  GaussianWalker &step() override {
    this->x += this->getRandom();
    this->y += this->getRandom();
    return *this;
  }
};
