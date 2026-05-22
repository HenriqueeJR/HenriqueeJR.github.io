---
layout: page
title: EcoSim
description: Dynamic ecosystem simulation with concurrent entity processing — plants, herbivores, and carnivores interact in real time.
img: assets/img/projects/ecosim.png
importance: 3
category: systems
---

**EcoSim** is a dynamic ecosystem simulation that models interactions between plants, herbivores, and carnivores on a grid-based environment. All entities operate **concurrently**, making it an excellent exercise in multi-threaded programming and computational modeling.

### Simulation Process

Each simulation step involves every entity:

1. **Evaluating** its surroundings to make a decision.
2. **Executing** an action (grow, move, eat, reproduce) based on its rules and state.
3. **Updating** its internal state (energy, lifespan).

### Entities

| Entity         | Symbol | Behavior                                         |
| -------------- | ------ | ------------------------------------------------ |
| **Plants**     | `P`    | 20% growth chance per step; lifespan of 10 steps |
| **Herbivores** | `H`    | Move toward plants; consume for energy           |
| **Carnivores** | `C`    | Hunt herbivores; higher energy cost              |

### Tech Stack

`C++` `Multi-threading` `Concurrent Programming` `Grid Simulation`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/ecosim" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
