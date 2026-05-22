---
layout: page
title: ProVANT Ground Station
description: Custom-built UAV ground control station with real-time telemetry, mission planning, and teleoperation capabilities.
img: assets/img/projects/ground_station.png
importance: 1
category: robotics
---

The **ProVANT Ground Station** is a custom-built graphical interface designed to support UAV operations within the ProVANT project. Developed using the **Qt framework** with **C++** and **QML**, it provides tools for real-time monitoring, mission planning, and teleoperation. Communication with the UAVs is handled through the **MAVLink protocol**.

### Main Functionalities

- **Real-time Telemetry Monitoring** — Displays flight data such as attitude, position, velocity, battery level, and control surface states using aerospace-standard instruments and graphical panels.
- **Mission Planning and Management** — Define flight paths by selecting waypoints and obstacles on an interactive map. Supports **Spline Interpolation**, **A\***, and **RRT\*** path planning algorithms.
- **Teleoperation** — Manual control of UAV actuators and systems for test bench experiments or hardware validation.
- **Pre-flight Checklist** — Verifies key safety parameters (battery, communication, structure, weather) before flight.
- **Data Visualization and Logging** — Time-based telemetry graphs and `.json` log files for post-flight analysis.
- **UAV Model Configuration** — Define and load different UAV models, sensors, and communication types (TCP, UDP, Serial).

### Architecture

The system follows a **three-layer architecture**:

| Layer                 | Technology    | Responsibility                                         |
| --------------------- | ------------- | ------------------------------------------------------ |
| **Presentation**      | QML           | Dashboards, mission planner, telemetry visualization   |
| **Application Logic** | C++           | Mission handling, data processing, model configuration |
| **Communication**     | C++ / MAVLink | Message exchange, connection setup, data routing       |

### Tech Stack

`C` `C++` `QML` `Qt 5.12` `MAVLink` `CMake` `Python`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/GS_henrique" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
