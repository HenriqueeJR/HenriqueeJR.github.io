---
layout: page
title: Quadrotor Optimal Control
description: Model Predictive Control (MPC) for quadrotor UAVs using CasADi, with LQR, zonotope-based planning, and trajectory tracking.
img: assets/img/projects/optimal_control.png
importance: 2
category: control
---

An **optimal control** framework for quadrotor UAV navigation, developed as part of an Optimal Control course. It implements multiple **Model Predictive Control (MPC)** strategies for trajectory planning and tracking, leveraging CasADi for nonlinear optimization.

### Features

- **Tracking MPC** — Trajectory-following controller with real-time optimization
- **Directional MPC** — Scaled and unscaled variants for directional navigation
- **Kinematic & Dynamic Models** — Full quadrotor modeling for simulation and validation
- **LQR Controller** — Linear Quadratic Regulator for comparison and baseline control
- **Zonotope-Based Planning** — Safe corridor computation using zonotopic set representations
- **Hospital Delivery Scenario** — MPC applied to autonomous delivery missions
- **CasADi Integration** — Efficient symbolic computation and automatic differentiation

### Tech Stack

`MATLAB` `C++` `CasADi` `MPC` `LQR` `Optimal Control` `Quadrotor UAV`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/TrabalhoControleOtimo" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
