// Public repos shown on the home page. Stars as of Dec 2026; update by hand.
const REPOS = [
  { name: "h2r_collection", lang: "Python", stars: 2, ep: 0, role: "thesis · data",
    desc: "HaWoR → LeRobot v2.1 pipeline: sync, tag and convert multi-camera hand-demonstration captures into training datasets." },
  { name: "h2r_il", lang: "Python", stars: 0, ep: 0, role: "thesis · learning",
    desc: "Post-training π0 and GR00T on human-demonstration datasets, with hand inpainting and object grounding via an auxiliary loss." },
  { name: "egoumi", lang: "Python", stars: 1, ep: 0, role: "thesis · capture",
    desc: "UMI-style pinch gripper tracked with ArUco markers from an egocentric head camera; capture → LeRobot pipeline, sim bench and previews." },
  { name: "h2-xr-teleop", lang: "Python", stars: 0, ep: 0, role: "thesis · teleop",
    desc: "Unitree H2 VR / pass-through teleoperation with delta control, grip clutch, safe homing, portal and data monitor." },
  { name: "synthetic_rgbd_task", lang: "Python", stars: 0, ep: 1, role: "synthetic data",
    desc: "Synthetic RGB-D experiments: how depth noise and artefacts affect grasp prediction." },
];
