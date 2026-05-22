---
layout: page
title: PANOC MPC Solver
description: Proximal Averaged Newton-type Optimal Control solver with tracking MPC for autonomous navigation and obstacle avoidance.
img: assets/img/projects/panoc.png
importance: 4
category: control
---

A **PANOC (Proximal Averaged Newton-type method for Optimal Control)** solver implementation for real-time trajectory optimization. The project applies tracking MPC to various autonomous navigation scenarios including urban environments, obstacle avoidance, and geofenced regions.

### Scenarios

| Scenario               | Description                                                      |
| ---------------------- | ---------------------------------------------------------------- |
| **City Navigation**    | Path planning through urban environments with multiple waypoints |
| **Obstacle Avoidance** | Real-time replanning around circular and complex obstacles       |
| **Geofencing**         | Constrained navigation within predefined safe zones              |
| **Analytical Models**  | Closed-form robot models for faster optimization                 |

### Features

- **Tracking MPC** — Multiple formulations including offset-free variants
- **CasADi Backend** — Symbolic differentiation and efficient NLP solving
- **Analytical Robot Models** — Precomputed Jacobians for real-time performance
- **Multiple Test Scenarios** — City, obstacle, geofence, and custom configurations

### Tech Stack

`MATLAB` `C++` `CasADi` `PANOC` `MPC` `Trajectory Optimization` `Obstacle Avoidance`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/Projeto_PANOC" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
