---
layout: page
title: Maze Runner
description: Multi-threaded maze solving algorithm that spawns new threads at path junctions for parallel exploration.
img: assets/img/projects/maze_runner.png
importance: 5
category: systems
---

A **multi-threaded maze solver** in C++ that demonstrates concurrent exploration strategies. When the solver encounters a junction with multiple paths, it spawns additional threads to explore each path simultaneously.

### How It Works

1. **Load** the maze from a text file (walls `#`, paths `x`, entry `e`, exit `s`).
2. **Explore** the maze from the entry point.
3. At each **junction**, the current thread continues one path while spawning new threads for alternative routes.
4. **Visualize** exploration in real time: `.` for visited cells, `o` for the current position.

### Concurrency Model

The solver uses the **C++ standard thread library** to manage exploration threads. Each thread independently navigates its assigned path, and the program terminates when either the exit is found or all paths are exhausted.

### Tech Stack

`C++` `std::thread` `Concurrent Programming` `Pathfinding`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/maze_runner" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
