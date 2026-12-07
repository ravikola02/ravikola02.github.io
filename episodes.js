// Single source of truth for the site. Every claim here comes from the CV or
// the old site; keep it that way. Ordered newest -> oldest.
//
// LeRobot-style fields are a metaphor:
//   robot_type        -> the platforms I actually worked on
//   features.obs      -> what I worked *from* (inputs, data, sensors)
//   features.action   -> what I produced (controllers, pipelines, decisions)
//   ch                -> self-assessed share of time per channel (0-1)
const CHANNELS = ["hardware", "control", "reinforcement learning", "data & perception", "foundation models", "independent ownership"];
// last channel: 1 = I owned it largely alone, 0 = mostly a team effort

const EPISODES = [
  {
    id: "thesis",
    featured: true,
    built: "capture rigs, an open-source human-video → LeRobot pipeline (h2r_collection, egoumi), π0 / GR00T post-training (h2r_il), VR teleop (h2-xr-teleop)",
    deployed: "Unitree G1 + Inspire hands and Dobot X-Trainer (hardware), Unitree H2, G1 + Dex1 in simulation",
    title: "Learning from egocentric human video",
    when: "May – Dec 2026", from: "2026-05", to: "2026-12",
    where: "Master thesis · Schaeffler Advanced Production Technology × RWTH Aachen (WZL)",
    task: "fine-tune a robot policy from people simply doing the task",
    summary: "Can a robot foundation model be adapted from egocentric video of humans doing a task, instead of hours of robot teleoperation? I built the full loop: capture rigs, an open-source capture-to-dataset pipeline, a post-training pipeline for π0 and GR00T, and evaluation on humanoid and bimanual robots.",
    robot_type: ["Unitree G1 + Inspire hands", "Unitree G1 + Dex1 (simulation)", "Unitree H2 humanoid", "Dobot X-Trainer (bimanual)", "UMI-style handheld gripper"],
    features: {
      obs: ["observation.images.head_cam", "observation.images.wrist_cams", "observation.audio (for sync)", "observation.hand_pose (HaWoR)", "observation.gripper_pose (ArUco)"],
      action: ["LeRobot v2.1 datasets", "episode annotations", "VR teleop commands", "post-trained π0 / GR00T policies"],
    },
    stack: ["Python", "PyTorch", "LeRobot", "Isaac-GR00T", "openpi", "HaWoR", "OpenCV / ArUco", "Unitree SDK", "WebXR"],
    tags: ["imitation learning", "egocentric video", "human-to-robot", "data pipelines", "humanoid"],
    media: [
      { vid: "media/transfer.mp4", cap: "Full transfer: human demonstration (head camera) → robot policy doing the same kitting task (G1 + Dex1, simulation)" },
      { vid: "media/g1_success.mp4", cap: "Successful run on hardware: Unitree G1 + Inspire hands puts the part in the box, policy trained on human + robot data" },
      { vid: "media/ego_pick_box.mp4", cap: "Egocentric human demonstration from the head camera: pick and place into a box" },
      { vid: "media/ego_capture_recon.mp4", cap: "Recording → reconstruction: hand-held gripper poses and trajectories recovered from egocentric video" },
      { vid: "media/umi_recon.mp4", cap: "egoumi: ArUco-tracked pinch gripper, recording next to its reconstruction" },
      { vid: "media/ego_gear.mp4", cap: "Egocentric demonstration: gear pick" },
      { img: "media/lerobot_dataset.jpg", cap: "Resulting LeRobot dataset: synced head + wrist views and action/state traces" },
    ],
    diagram: ["head + wrist cams", "→", "audio cross-correlation sync", "→", "HaWoR hand & camera pose", "→", "GUI episode tagger", "→", "LeRobot dataset", "→", "π0 / GR00T post-training", "→", "policy on G1 / H2 / X-Trainer"],
    actions: [
      "Built and open-sourced h2r_collection: multi-camera hand demonstrations → LeRobot datasets, using HaWoR hand/camera-pose reconstruction, audio cross-correlation sync and a GUI episode tagger",
      "egoumi: UMI-style pinch gripper tracked with ArUco markers from an egocentric head camera, with a capture → LeRobot pipeline and sim previews",
      "h2-xr-teleop: VR / pass-through teleoperation of the Unitree H2 with delta control, grip clutch, safe homing and a data monitor",
      "h2r_il: post-training pipeline for π0 and GR00T on these datasets, with hand inpainting and object grounding via an auxiliary loss",
      "Policy inference and evaluation on Unitree G1 + Inspire and Dobot X-Trainer hardware, Unitree H2, and G1 + Dex1 in simulation",
    ],
    obs: ["Master thesis completed, Dec 2026", "Policy trained on human + robot data completed the kitting task on G1 hardware (see video)", "Open-sourced the data pipeline (h2r_collection), the learning pipeline (h2r_il), the gripper capture setup (egoumi) and the H2 teleop stack (h2-xr-teleop)"],
    links: [
      { t: "h2r_collection", u: "https://github.com/ravikola02/h2r_collection" },
      { t: "h2r_il", u: "https://github.com/ravikola02/h2r_il" },
      { t: "egoumi", u: "https://github.com/ravikola02/egoumi" },
      { t: "h2-xr-teleop", u: "https://github.com/ravikola02/h2-xr-teleop" },
    ],
    ch: [0.5, 0.2, 0.1, 0.9, 0.9, 0.95],
  },
  {
    id: "schaeffler",
    featured: true,
    built: "fine-tuning and evaluation pipelines for π0.5 and GR00T-N1 on a new embodiment, saliency-map analysis, data-collection guidance for management",
    deployed: "Dobot X-Trainer bimanual setup (hardware)",
    title: "Fine-tuning robot foundation models",
    when: "Nov 2025 – Apr 2026", from: "2025-11", to: "2026-04",
    where: "Robotics & AI Intern · Schaeffler Advanced Production Technology, Herzogenaurach",
    task: "fine-tune VLA models for a new bimanual robot and measure what transfers",
    summary: "Fine-tuned current vision-language-action models on a robot they had never seen, and built the evaluation protocol to measure what actually transfers.",
    robot_type: ["Dobot X-Trainer (bimanual, new embodiment)"],
    features: {
      obs: ["teleoperated demonstrations", "π0.5 checkpoints", "NVIDIA GR00T-N1 checkpoints", "synthetic data experiments"],
      action: ["fine-tuned policies", "evaluation protocols", "saliency-map analyses", "data-collection recommendations"],
    },
    stack: ["PyTorch", "JAX", "LeRobot", "openpi", "Isaac-GR00T", "CUDA"],
    tags: ["VLA", "fine-tuning", "evaluation", "cross-embodiment", "interpretability", "strategy"],
    media: [
      { vid: "media/box_folding.mp4", cap: "Fine-tuned VLA policy folding a small box closed on the Dobot X-Trainer: one full successful run (Dec 2025, 3× speed)" },
    ],
    diagram: ["π0.5", "GR00T-N1", "→", "fine-tune on new bimanual embodiment", "→", "evaluation protocol", "→", "saliency maps", "→", "recommendations"],
    actions: [
      "Fine-tuned and benchmarked π0.5 and NVIDIA GR00T-N1 on the Dobot X-Trainer, a bimanual embodiment neither model was pre-trained on",
      "Designed evaluation protocols for cross-embodiment transfer and task generalisation",
      "Explored synthetic data generation and reasoning models; used saliency maps to check whether models attend to task-relevant regions",
      "Advised management on data-collection strategy and foundation-model adoption",
      "Met partner robotics-solution companies to scout capabilities and inform internal strategy",
    ],
    obs: ["Fine-tuned policy folded a box closed on hardware (see video)", "Findings on data needs led directly into the thesis topic"],
    links: [],
    ch: [0.3, 0.1, 0.1, 0.6, 1.0, 0.6],
  },
  {
    id: "rwth",
    oneliner: "NN / PCE / GP surrogate models with MPC and RL-based adaptive control for an industrial textile process.",
    title: "M.Sc. & data-driven process control",
    when: "2024 – 2026", from: "2024-10", to: "2026-12", approx: true,
    where: "RWTH Aachen University · Institute for Automatic Control (IRT)",
    task: "model and control an industrial process from data",
    summary: "Formal grounding in learning-based control, applied as a research assistant to a textile machine instead of a robot.",
    robot_type: ["rotor spinning machine (textile production)"],
    features: {
      obs: ["process data", "coursework: RL & learning-based control, advanced ML, optimisation, multibody dynamics, computer vision"],
      action: ["NN / PCE / GPR surrogate models", "MPC designs", "RL-based adaptive control schemes"],
    },
    stack: ["Python", "PyTorch", "GP regression", "Polynomial Chaos Expansion", "MPC"],
    tags: ["MPC", "system identification", "uncertainty", "adaptive control"],
    media: [{ img: "media/irt_models.svg", cap: "Method sketch: data-driven surrogate (NN / PCE / GP) with uncertainty, used by MPC on a receding horizon (illustration, not measured data)" }],
    diagram: ["process data", "→", "NN · PCE · GPR surrogate models", "→", "MPC / RL adaptive control"],
    actions: [
      "M.Sc. Robotic Systems Engineering, 2024 – 2026",
      "Research assistant since Sep 2025: modelling a rotor spinning machine with neural networks, Polynomial Chaos Expansion and Gaussian Process Regression",
      "Designing MPC and reinforcement-learning-based adaptive control schemes for data-driven process control",
      "Certificate: International Project Management (RWTH International Academy)",
    ],
    obs: ["Same toolbox as legged robots (models, MPC, RL), applied to an industrial process"],
    links: [],
    ch: [0, 0.8, 0.6, 0.5, 0, 0.7],
  },
  {
    id: "artpark",
    oneliner: "ROS 2 control frameworks with ros2_control for legged robots; deployment consulting.",
    title: "ros2_control at ARTPARK",
    when: "Feb – Jun 2024", from: "2024-02", to: "2024-06",
    where: "Robotics Engineer · ARTPARK @ Indian Institute of Science, Bengaluru",
    task: "turn lab controllers into deployable ROS 2 software",
    summary: "Moved from research code to frameworks other people could deploy.",
    robot_type: ["legged robots"],
    features: {
      obs: ["existing lab controllers", "hardware interfaces"],
      action: ["ros2_control-based control frameworks", "deployment guidance"],
    },
    stack: ["ROS 2", "ros2_control", "C++", "Python", "Gazebo", "RViz2"],
    tags: ["ROS 2", "deployment", "software architecture"],
    media: [{ img: "media/ros2_control.svg", cap: "ros2_control layering: controller_manager → controllers → hardware_interface → hardware (standard architecture)" }],
    diagram: ["controller_manager", "→", "controllers: position · effort · custom", "→", "hardware_interface plugins", "→", "actuators & sensors"],
    actions: [
      "Consulted on legged-robot control and deployment",
      "Developed ROS 2-based control frameworks with ros2_control",
    ],
    obs: ["Learned how much of robotics is interfaces, timing and tooling"],
    links: [],
    ch: [0.4, 0.7, 0.2, 0.1, 0, 0.6],
  },
  {
    id: "stoch",
    featured: true,
    built: "RL linear policy for a biped, convex MPC for a quadruped, EKF state estimation, Stoch4 electrical system",
    deployed: "Stoch BiRo, Dridh, Stoch3, Stoch4 and Unitree Go1 (all hardware)",
    title: "Legged robots at Stoch Lab",
    when: "Feb 2023 – Jan 2024", from: "2023-02", to: "2024-01",
    where: "Research Assistant · RBCCPS, Indian Institute of Science · Prof. Shishir Kolathaya",
    task: "make legged robots walk robustly on terrain they have never seen",
    summary: "Started as an academic intern on the biped in Feb 2023 and went full-time in June. Worked across the stack: electronics, state estimation, MPC and RL, always tested on hardware.",
    robot_type: ["Stoch BiRo biped", "Dridh biped", "Stoch3 quadruped", "Stoch4 quadruped", "Unitree Go1"],
    features: {
      obs: ["IMU", "joint encoders", "leg kinematics", "MuJoCo simulation"],
      action: ["linear RL policy (biped)", "convex MPC ground reaction forces", "CoM-feedback quasi-static gait", "EKF state estimator", "Stoch4 electrical system"],
    },
    stack: ["C++", "Python", "MuJoCo", "ROS", "convex optimisation", "Raspberry Pi"],
    tags: ["legged locomotion", "MPC", "RL", "state estimation", "electronics"],
    media: [
      { vid: "media/stoch4.mp4", cap: "Stoch4: first tests" },
      { vid: "media/staircase.mp4", cap: "Stoch3: convex MPC, blind staircase traversal" },
      { vid: "media/step-over.mp4", cap: "Quasi-static step-over with CoM feedback (20 cm obstacle)" },
      { vid: "media/state_est.mp4", cap: "EKF state estimation (leg kinematics + IMU)" },
      { img: "media/dridh.jpg", cap: "Dridh biped" },
      { img: "media/stoch4.jpg", cap: "Stoch4 quadruped" },
    ],
    actions: [
      "RL-based linear policy for bipedal walking on Stoch BiRo, trained in MuJoCo, 3 DoF per leg",
      "Convex MPC for ground reaction forces on Stoch3 (simplified rigid-body dynamics): slopes and staircases",
      "Quasi-static gait with feedback CoM correction to step over obstacles up to 20 cm (problem statement from ISRO)",
      "Extended Kalman filter fusing leg kinematics with IMU for proprioceptive state estimation",
      "Led the electrical systems of Stoch4 and contributed to its software framework",
      "Deployed RL policies on a Unitree Go1",
    ],
    obs: ["Blind staircase and slope traversal on Stoch3 with convex MPC (see video)", "Stepping over 20 cm obstacles with the quasi-static gait", "Co-author: Stoch BiRo: Design and Control of a Low-Cost Bipedal Robot, ICCAR 2024"],
    links: [{ t: "Xsens IMU tooling", u: "https://github.com/ravikola02/Xsens_standalone_stochlab" }],
    ch: [0.7, 0.9, 0.6, 0.3, 0, 0.4],
  },
  {
    id: "robocon",
    oneliner: "Ring-tossing robots and club management. SMC Award at ABU Robocon 2023, Best Design at DD Robocon 2022.",
    title: "Robocon",
    when: "2022 – 2023", from: "2022-01", to: "2023-08", approx: true,
    where: "GTU Robotics Club · team member, later management head",
    task: "build two robots that toss rings onto poles, under competition pressure",
    summary: "Two seasons of building competition robots on a deadline, ending at the ABU Robocon 2023 international contest in Cambodia.",
    robot_type: ["Elephant & Rabbit ring-tossing robots (2023)", "DD Robocon 2022 robots"],
    features: {
      obs: ["game rules", "arena trials", "match footage"],
      action: ["twin-roller ring-tossing mechanism", "robot electronics", "team management", "outreach"],
    },
    stack: ["embedded C/C++", "PCB design", "motor control", "CAD"],
    tags: ["competition", "mechatronics", "leadership"],
    media: [
      { img: "media/r1r2.jpg", cap: "Elephant & Rabbit robots, Robocon 2023" },
      { img: "media/dd23.jpg", cap: "DD Robocon 2023, IIT Delhi" },
      { img: "media/abu.jpg", cap: "ABU Robocon 2023, Cambodia" },
    ],
    actions: [
      "Twin-roller ring-tossing mechanism with controllable pitch on both robots",
      "Management head of the club; team selection and outreach seminars across GTU-affiliated institutes",
      "Public demos at Sports Carnival 2023, Ahmedabad",
    ],
    obs: [
      "DD Robocon 2022 (IIT Delhi): Visvesvaraya Award for Best Design",
      "ABU Robocon 2023 (Cambodia): represented India, SMC Corporation Award",
    ],
    links: [],
    ch: [0.9, 0.4, 0, 0.1, 0, 0.15],
  },
  {
    id: "gtu",
    oneliner: "B.E. Electronics & Communication; e-Yantra autonomous drawing robot.",
    title: "Electronics & first robots",
    when: "2019 – 2023", from: "2019-08", to: "2023-06", approx: true,
    where: "B.E. Electronics & Communication · Gujarat Technological University",
    task: "learn electronics by building things that move",
    summary: "Where it started: circuits, microcontrollers and the first autonomous robot.",
    robot_type: ["holonomic drawing robot"],
    features: {
      obs: ["camera images", "sensor nodes"],
      action: ["image-processing navigation", "IoT firmware"],
    },
    stack: ["C/C++", "Python", "OpenCV", "microcontrollers"],
    tags: ["electronics", "embedded", "computer vision"],
    media: [{ img: "media/eyantra.jpg", cap: "e-Yantra: holonomic drawing robot" }],
    actions: [
      "B.E. in Electronics & Communication Engineering",
      "e-Yantra Robotics Challenge (IIT Bombay): image-processing-based autonomous holonomic robot that draws given outlines",
      "IoT air-quality monitoring node",
    ],
    obs: ["Built the electronics base that the later robot work relies on"],
    links: [],
    ch: [0.8, 0.2, 0, 0.3, 0, 0.5],
  },
];

// months between "YYYY-MM" strings (to = null means "now")
function months(e) {
  const p = (s) => { const [y, m] = s.split("-").map(Number); return y * 12 + m; };
  const now = new Date();
  const end = e.to ? p(e.to) : now.getFullYear() * 12 + now.getMonth() + 1;
  return Math.max(1, end - p(e.from) + 1);
}
