---
layout: page
title: Machine Health Monitoring
description: MQTT-based industrial monitoring system with anomaly detection, trend analysis, and real-time alerting.
img: assets/img/projects/machine_health.png
importance: 4
category: systems
---

A comprehensive **machine health monitoring system** for industrial environments. The system collects, processes, and visualizes sensor data from workstations to predict failures and minimize downtime.

### System Architecture

| Module            | Role                                                                                               |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| **SensorMonitor** | Collects CPU temperature, system load, memory, and disk data; publishes via MQTT                   |
| **DataProcessor** | Subscribes to MQTT topics; performs trend analysis, anomaly detection, and rate-of-change analysis |
| **MQTT Broker**   | Facilitates real-time communication between modules                                                |
| **Database**      | Persists historical sensor data for long-term analysis                                             |

### Key Features

- **Real-time sensor data collection** from multiple workstations
- **Anomaly detection** with configurable thresholds
- **Trend analysis** and rate-of-change monitoring
- **Automated alerting** based on predefined criteria
- **Historical data storage** for post-analysis

### Tech Stack

`C++` `MQTT` `Sensor Networks` `Data Processing` `Anomaly Detection`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/machine-health-monitoring" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
