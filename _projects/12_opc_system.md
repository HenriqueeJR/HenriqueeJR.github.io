---
layout: page
title: OPC Industrial Data System
description: OPC client/server system for industrial process data exchange with TCP communication and message decoding.
img: assets/img/projects/opc_system.png
importance: 8
category: systems
---

An **OPC (Open Platform Communications)** client/server system for industrial data acquisition and process monitoring. The project implements the OPC Data Access standard for real-time communication with industrial automation systems, combined with a TCP server for remote data distribution.

### Architecture

| Component           | Role                                                          |
| ------------------- | ------------------------------------------------------------- |
| **OPC Client**      | Connects to OPC servers, reads process variables via COM/DCOM |
| **TCP Server**      | Distributes acquired data to remote clients over TCP sockets  |
| **Message Decoder** | Parses and decodes structured industrial messages             |
| **Callback System** | Asynchronous data change notifications via OPC advise sinks   |

### Features

- **OPC DA Interface** — Standard-compliant OPC Data Access client
- **Asynchronous Callbacks** — Real-time data change notifications via advise sinks
- **TCP Distribution** — Remote data access through TCP socket server
- **Message Decoding** — Structured parsing of industrial protocol messages

### Tech Stack

`C` `C++` `OPC DA` `TCP Sockets` `COM/DCOM` `Industrial Automation`

<div class="row">
    <div class="col-sm mt-3 mt-md-0">
        <a href="https://github.com/HenriqueeJR/TP-SDA" target="_blank" class="btn btn-outline-primary">View on GitHub</a>
    </div>
</div>
