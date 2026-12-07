// Single source of truth for the site. Every claim comes from the CV, the old
// site or project material; keep it that way. Ordered newest -> oldest.
//
// LeRobot-style fields are a metaphor:
//   robot_type        -> platforms I worked on
//   features.obs      -> what I worked from
//   features.action   -> what I produced
//   ch                -> self-assessed share of time per channel (0-1)
const CHANNELS = ["hardware", "control", "reinforcement learning", "data & perception", "foundation models", "independent ownership"];
// last channel: 1 = owned largely solo, 0 = mostly team effort

const EPISODES = [
  {
    id: "thesis",
    featured: true,
    title: "Learning from egocentric human video",
    when: "May – Dec 2026", from: "2026-05", to: "2026-12",
    where: "Master thesis · Schaeffler × RWTH Aachen (WZL)",
    task: "teach a robot from people simply doing the task",
    summary: "Robot foundation models trained on egocentric human video, from capture to real-robot evaluation.",
    built: "capture rigs, human-video → LeRobot pipeline, π0 / GR00T post-training, VR teleop",
    deployed: "Unitree G1 + Inspire, Dobot X-Trainer, Unitree H2",
    robot_type: ["Unitree G1 + Inspire", "Unitree G1 + Dex1 (sim)", "Unitree H2", "Dobot X-Trainer", "handheld UMI gripper"],
    features: {
      obs: ["observation.images.head_cam", "observation.images.wrist_cams", "observation.hand_pose", "observation.gripper_pose"],
      action: ["LeRobot datasets", "post-trained π0 / GR00T policies", "VR teleop stack"],
    },
    stack: ["Python", "PyTorch", "LeRobot", "Isaac-GR00T", "openpi", "HaWoR", "OpenCV", "Unitree SDK", "WebXR"],
    tags: ["imitation learning", "egocentric video", "human-to-robot", "humanoid"],
    media: [
      { vid: "media/transfer.mp4", cap: "Human demo → robot policy, same task (sim)" },
      { vid: "media/g1_success.mp4", cap: "G1 + Inspire on hardware: part placed in box" },
      { vid: "media/ego_pick_box.mp4", cap: "Head-camera human demo" },
      { vid: "media/ego_capture_recon.mp4", cap: "Recording → reconstructed gripper trajectory" },
      { vid: "media/umi_recon.mp4", cap: "egoumi: tracked pinch gripper" },
      { vid: "media/ego_gear.mp4", cap: "Head-camera human demo: gear pick" },
      { img: "media/lerobot_dataset.jpg", cap: "Resulting LeRobot dataset" },
    ],
    diagram: ["head + wrist cams", "→", "audio sync", "→", "HaWoR hand pose", "→", "episode tagger", "→", "LeRobot dataset", "→", "π0 / GR00T", "→", "robot"],
    actions: [
      "h2r_collection: multi-camera human demos → LeRobot datasets (HaWoR, audio sync, GUI tagger)",
      "h2r_il: π0 / GR00T post-training with hand inpainting and object grounding",
      "egoumi: ArUco-tracked handheld gripper captured from a head camera",
      "h2-xr-teleop: VR teleop for the Unitree H2 with safe homing",
      "Evaluated policies on G1 + Inspire and X-Trainer hardware, H2, and G1 + Dex1 in sim",
    ],
    obs: ["Thesis completed, Dec 2026", "Kitting task completed on G1 hardware", "Four repos open-sourced"],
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
    title: "Fine-tuning robot foundation models",
    when: "Nov 2025 – Apr 2026", from: "2025-11", to: "2026-04",
    where: "Robotics & AI Intern · Schaeffler, Herzogenaurach",
    task: "adapt VLA models to a new bimanual robot",
    summary: "Fine-tuned and evaluated π0.5 and GR00T-N1 on a bimanual robot neither model had seen.",
    built: "fine-tuning and evaluation pipelines, saliency analysis, data-collection guidance",
    deployed: "Dobot X-Trainer",
    robot_type: ["Dobot X-Trainer"],
    features: {
      obs: ["teleoperated demos", "π0.5 and GR00T-N1 checkpoints", "synthetic data"],
      action: ["fine-tuned policies", "evaluation protocol", "saliency analyses"],
    },
    stack: ["PyTorch", "JAX", "LeRobot", "openpi", "Isaac-GR00T", "CUDA"],
    tags: ["VLA", "fine-tuning", "evaluation", "cross-embodiment"],
    media: [{ vid: "media/box_folding.mp4", cap: "Fine-tuned policy folds a box on the X-Trainer (3× speed)" }],
    actions: [
      "Fine-tuned π0.5 and GR00T-N1 on the X-Trainer",
      "Designed protocols for cross-embodiment and task-generalisation tests",
      "Used saliency maps to check attention on task-relevant regions",
      "Advised management on data collection and model adoption",
    ],
    obs: ["Box folding completed on hardware", "Led into the thesis topic"],
    links: [],
    ch: [0.3, 0.1, 0.1, 0.6, 1.0, 0.6],
  },
  {
    id: "rwth",
    oneliner: "Data-driven models and MPC / RL control for an industrial textile process.",
    title: "M.Sc. & data-driven process control",
    when: "2024 – 2026", from: "2024-10", to: "2026-12", approx: true,
    where: "RWTH Aachen · Institute for Automatic Control (IRT)",
    task: "model and control an industrial process from data",
    summary: "Learning-based modelling and control, applied to a textile machine.",
    robot_type: ["rotor spinning machine"],
    features: {
      obs: ["process data"],
      action: ["NN / PCE / GP models", "MPC and RL controllers"],
    },
    stack: ["Python", "PyTorch", "GP regression", "PCE", "MPC"],
    tags: ["MPC", "system identification", "adaptive control"],
    media: [{ img: "media/irt_models.svg", cap: "Method sketch: surrogate model + MPC (illustration)" }],
    actions: [
      "M.Sc. Robotic Systems Engineering",
      "Research assistant (from Sep 2025): NN, PCE and GP models of a rotor spinning machine",
      "MPC and RL-based adaptive control design",
    ],
    obs: ["Same toolbox as legged robots, new kind of plant"],
    links: [],
    ch: [0, 0.8, 0.6, 0.5, 0, 0.7],
  },
  {
    id: "artpark",
    oneliner: "ros2_control frameworks for legged robots.",
    title: "ros2_control at ARTPARK",
    when: "Feb – Jun 2024", from: "2024-02", to: "2024-06",
    where: "Robotics Engineer · ARTPARK @ IISc, Bengaluru",
    task: "turn lab controllers into deployable ROS 2 software",
    summary: "Built ROS 2 control frameworks for legged robots and advised on deployment.",
    robot_type: ["legged robots"],
    features: {
      obs: ["lab controllers", "hardware interfaces"],
      action: ["ros2_control frameworks", "deployment guidance"],
    },
    stack: ["ROS 2", "ros2_control", "C++", "Python", "Gazebo", "RViz2"],
    tags: ["ROS 2", "deployment", "software architecture"],
    media: [{ img: "media/ros2_control.svg", cap: "ros2_control architecture" }],
    actions: [
      "ROS 2 control frameworks with ros2_control",
      "Consulting on legged-robot control and deployment",
    ],
    obs: ["Research code turned into reusable frameworks"],
    links: [],
    ch: [0.4, 0.7, 0.2, 0.1, 0, 0.6],
  },
  {
    id: "stoch",
    featured: true,
    title: "Legged robots at Stoch Lab",
    when: "Feb 2023 – Jan 2024", from: "2023-02", to: "2024-01",
    where: "Research Assistant · RBCCPS, IISc",
    task: "make legged robots walk on unseen terrain",
    summary: "Control, estimation and electronics for bipeds and quadrupeds, all tested on hardware.",
    built: "biped RL policy, quadruped convex MPC, EKF state estimation, Stoch4 electronics",
    deployed: "Stoch BiRo, Dridh, Stoch3, Stoch4, Unitree Go1",
    robot_type: ["Stoch BiRo", "Dridh", "Stoch3", "Stoch4", "Unitree Go1"],
    features: {
      obs: ["IMU", "joint encoders", "MuJoCo"],
      action: ["RL linear policy", "convex MPC", "EKF estimator", "Stoch4 electrical system"],
    },
    stack: ["C++", "Python", "MuJoCo", "ROS", "convex optimisation"],
    tags: ["legged locomotion", "MPC", "RL", "state estimation"],
    media: [
      { vid: "media/stoch4.mp4", cap: "Stoch4: first tests" },
      { vid: "media/staircase.mp4", cap: "Stoch3: convex MPC on stairs" },
      { vid: "media/step-over.mp4", cap: "Step-over gait, 20 cm obstacle" },
      { vid: "media/state_est.mp4", cap: "EKF state estimation" },
      { img: "media/dridh.jpg", cap: "Dridh biped" },
      { img: "media/stoch4.jpg", cap: "Stoch4 quadruped" },
    ],
    actions: [
      "RL linear policy for bipedal walking (Stoch BiRo, trained in MuJoCo)",
      "Convex MPC for Stoch3 on slopes and stairs",
      "Quasi-static step-over gait for 20 cm obstacles",
      "EKF fusing leg kinematics and IMU",
      "Led Stoch4 electrical systems; deployed RL policies on a Go1",
    ],
    obs: ["Stair and slope traversal on hardware", "Co-author, ICCAR 2024"],
    links: [{ t: "Xsens IMU tooling", u: "https://github.com/ravikola02/Xsens_standalone_stochlab" }],
    ch: [0.7, 0.9, 0.6, 0.3, 0, 0.4],
  },
  {
    id: "robocon",
    oneliner: "Ring-tossing competition robots. SMC Award, ABU Robocon 2023; Best Design, DD Robocon 2022.",
    title: "Robocon",
    when: "2022 – 2023", from: "2022-01", to: "2023-08", approx: true,
    where: "GTU Robotics Club · member, then management head",
    task: "build ring-tossing robots to a deadline",
    summary: "Two seasons of competition robots, ending at ABU Robocon 2023 in Cambodia.",
    robot_type: ["Elephant & Rabbit robots", "DD Robocon 2022 robots"],
    features: {
      obs: ["game rules", "arena trials"],
      action: ["twin-roller tossing mechanism", "robot electronics", "team management"],
    },
    stack: ["embedded C/C++", "PCB design", "motor control", "CAD"],
    tags: ["competition", "mechatronics", "leadership"],
    media: [
      { img: "media/r1r2.jpg", cap: "Elephant & Rabbit robots, 2023" },
      { img: "media/dd23.jpg", cap: "DD Robocon 2023, IIT Delhi" },
      { img: "media/abu.jpg", cap: "ABU Robocon 2023, Cambodia" },
    ],
    actions: [
      "Twin-roller ring-tossing mechanism",
      "Club management, team selection and outreach",
    ],
    obs: ["Best Design, DD Robocon 2022", "SMC Award, ABU Robocon 2023"],
    links: [],
    ch: [0.9, 0.4, 0, 0.1, 0, 0.15],
  },
  {
    id: "gtu",
    oneliner: "B.E. Electronics & Communication; e-Yantra drawing robot.",
    title: "Electronics & first robots",
    when: "2019 – 2023", from: "2019-08", to: "2023-06", approx: true,
    where: "B.E. Electronics & Communication · GTU",
    task: "learn electronics by building things that move",
    summary: "Circuits, microcontrollers and a first autonomous robot.",
    robot_type: ["holonomic drawing robot"],
    features: {
      obs: ["camera images", "sensors"],
      action: ["vision-based navigation", "IoT firmware"],
    },
    stack: ["C/C++", "Python", "OpenCV", "microcontrollers"],
    tags: ["electronics", "embedded", "computer vision"],
    media: [{ img: "media/eyantra.jpg", cap: "e-Yantra drawing robot" }],
    actions: [
      "e-Yantra (IIT Bombay): vision-guided holonomic robot that draws outlines",
      "IoT air-quality monitoring node",
    ],
    obs: ["Electronics base for later robot work"],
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
