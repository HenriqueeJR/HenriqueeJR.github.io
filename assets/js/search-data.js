// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-projects",
          title: "projects",
          description: "A collection of robotics, embedded systems, and software engineering projects.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "My GitHub profile and open-source repositories.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Skills, projects, and interests.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-completed-the-machine-health-monitoring-project-an-mqtt-based-industrial-monitoring-system-with-anomaly-detection",
          title: 'Completed the Machine Health Monitoring project — an MQTT-based industrial monitoring system with...',
          description: "",
          section: "News",},{id: "news-developed-mpc-controllers-for-quadrotor-trajectory-tracking-using-casadi-including-zonotope-based-safe-corridor-planning",
          title: 'Developed MPC controllers for quadrotor trajectory tracking using CasADi, including zonotope-based safe corridor...',
          description: "",
          section: "News",},{id: "news-built-a-panoc-mpc-solver-for-real-time-trajectory-optimization-with-obstacle-avoidance-and-urban-navigation-scenarios",
          title: 'Built a PANOC MPC Solver for real-time trajectory optimization with obstacle avoidance and...',
          description: "",
          section: "News",},{id: "news-started-contributing-to-the-robotarium-matlab-simulator-exploring-multi-agent-swarm-robotics-at-georgia-tech-s-testbed",
          title: 'Started contributing to the Robotarium MATLAB Simulator — exploring multi-agent swarm robotics at...',
          description: "",
          section: "News",},{id: "news-portfolio-launched-showcasing-my-robotics-embedded-systems-and-software-engineering-projects",
          title: 'Portfolio launched! Showcasing my robotics, embedded systems, and software engineering projects.',
          description: "",
          section: "News",},{id: "projects-ros2-workspace",
          title: 'ROS2 Workspace',
          description: "Robot Operating System 2 workspace with publisher/subscriber nodes, custom packages, and TurtleSim integration.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/10_ros2_workspace/";
            },},{id: "projects-multi-objective-optimization",
          title: 'Multi-Objective Optimization',
          description: "Transportation logistics optimization using multi-objective methods for route planning, inventory management, and cost minimization.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/11_multiobjective_optimization/";
            },},{id: "projects-opc-industrial-data-system",
          title: 'OPC Industrial Data System',
          description: "OPC client/server system for industrial process data exchange with TCP communication and message decoding.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/12_opc_system/";
            },},{id: "projects-provant-ground-station",
          title: 'ProVANT Ground Station',
          description: "Custom-built UAV ground control station with real-time telemetry, mission planning, and teleoperation capabilities.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_provant_ground_station/";
            },},{id: "projects-data-acquisition-system",
          title: 'Data Acquisition System',
          description: "Asynchronous TCP server for industrial sensor data collection using Boost.Asio with concurrent file logging.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_data_acquisition/";
            },},{id: "projects-ecosim",
          title: 'EcoSim',
          description: "Dynamic ecosystem simulation with concurrent entity processing — plants, herbivores, and carnivores interact in real time.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_ecosim/";
            },},{id: "projects-machine-health-monitoring",
          title: 'Machine Health Monitoring',
          description: "MQTT-based industrial monitoring system with anomaly detection, trend analysis, and real-time alerting.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_machine_health/";
            },},{id: "projects-maze-runner",
          title: 'Maze Runner',
          description: "Multi-threaded maze solving algorithm that spawns new threads at path junctions for parallel exploration.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_maze_runner/";
            },},{id: "projects-robotarium-matlab-simulator",
          title: 'Robotarium MATLAB Simulator',
          description: "MATLAB-based robot simulation platform for the Robotarium, supporting barrier functions and multi-agent coordination.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_robotarium/";
            },},{id: "projects-quadrotor-optimal-control",
          title: 'Quadrotor Optimal Control',
          description: "Model Predictive Control (MPC) for quadrotor UAVs using CasADi, with LQR, zonotope-based planning, and trajectory tracking.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_optimal_control/";
            },},{id: "projects-tilt-rotor-nonlinear-control",
          title: 'Tilt-Rotor Nonlinear Control',
          description: "H-infinity nonlinear control design for tilt-rotor UAVs with full dynamic modeling and closed-loop simulation.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_nonlinear_control/";
            },},{id: "projects-panoc-mpc-solver",
          title: 'PANOC MPC Solver',
          description: "Proximal Averaged Newton-type Optimal Control solver with tracking MPC for autonomous navigation and obstacle avoidance.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_panoc_solver/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%68%65%6E%72%69%71%75%65%73%69%6C%76%61%63%62@%68%6F%74%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/HenriqueeJR", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
