all: compile run
compile:
	g++ main.cpp RandomWalker.cpp -o main.out -I ./deps/include/ -L ./deps/lib/ -lraylib -lGL -lm -lpthread -ldl -lrt -lX11
run:
	./main.out
