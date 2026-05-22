---
layout: page
title: Data Acquisition System
description: Asynchronous TCP server for industrial sensor data collection using Boost.Asio with concurrent file logging.
img: assets/img/projects/data_acquisition.png
importance: 2
category: systems
---

An **asynchronous TCP server** that simulates an industrial sensor data acquisition system. Built with **Boost.Asio** for high-performance, non-blocking I/O, the server handles multiple simultaneous sensor connections and logs data concurrently.

### Features

- **Asynchronous TCP Server** — Accepts multiple simultaneous connections, each representing an industrial sensor.
- **Non-blocking Data Reception** — Receives sensor readings asynchronously with timestamps and sensor identifiers.
- **Concurrent File Logging** — Each sensor's data is written to a dedicated log file with thread-safe access.
- **Query Interface** — Clients can request the last `n` readings from any sensor by ID.

### Message Protocol

```
LOG|SENSOR_ID|TIMESTAMP|READING\r\n
GET|SENSOR_ID|NUM_RECORDS\r\n
```

### Tech Stack

`C++` `Boost.Asio` `TCP Sockets` `Concurrent Programming`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/data-aquisition-system" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
