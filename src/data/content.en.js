export const personalInfo = {
  name: "Agustín Avelino Pineda",
  title: "Mechatronics Engineering Student",
    bio: "I design the hardware and write the firmware that moves it. Embedded systems, power electronics and analog instrumentation: I led the electronics area of a 51.2 V/300 A competition kart and developed the full firmware for an autonomous AGV.",
  // Two paragraphs: this is the way into the site, not the CV. The detail of
  // each piece of work lives in Projects and Experience.
  about: [
    "Mechatronics engineering student with a strong software foundation from my technical training at IPN. I work where code, electronics and mechanical design meet. At Omega Lightning, Tecnológico de Monterrey's student racing team, I went from co-lead to lead of the electronics area and took ownership of the kart's 51.2 V/300 A electrical system, coordinating four people under competition deadlines.",
    "My most recent work was the instrumentation of a hybrid dehydrator, solved without microcontrollers: two sensor chains with instrumentation amplification and a two-layer PCB routed in KiCad. I'm interested in automation, automotive systems and mobile robotics, and I'm looking for internships where I can take a system from schematic to working prototype.",
  ],
  email: "avelino.pineda.agustin@gmail.com",
  github: "https://github.com/agustinavelino",
  linkedin: "https://www.linkedin.com/in/agustin-avelino",
  photo: "/images/imagen1.webp",
  cv: "CV_Agustin_Avelino_Pineda_EN.pdf",
};

// Each entry is verified in one of two ways: `badgeId` (public Credly badge) or
// `file` (own PDF served from /public). Never both.
export const certifications = [
  {
    name: "Global Student Experience — Supply Chain",
    issuer: "Schneider Electric",
    date: "October 2026",
    file: "/Certificado_Schneider_Supply_Chain.pdf",
  },
  {
    name: "NX Associate",
    issuer: "Siemens",
    platform: "Credly",
    badgeId: "3566df32-6716-4967-8da1-751c5f123116",
  },
];

export const skills = {
  programacion: ["C++", "Python", "Git / GitHub", "Linux"],
  electronica: ["PCB design in KiCad", "Signal conditioning", "Power electronics", "Arduino", "I2C / PWM"],
  control: ["PD / PID control", "Kalman filtering", "Instrumentation (PT100, AD620)", "Firmware debugging and tuning"],
  disenio: ["SolidWorks", "NX Siemens"],
  laboratorio: ["Soldering", "Electronic systems integration", "Multimeter and oscilloscope troubleshooting"],
  idiomas: ["Spanish", "English (advanced)"],
};

export const projects = [
  {
    title: "Electrical and control system for a 2-axis gantry crane",
    category: "Power electronics and control",
    details: [
      "An academic prototype of a gantry crane that lifts, moves and lowers a 20 L water jug (about 20 kg), designed for food bank logistics. The challenge required lifting at least 50 cm, moving between 0.9 and 1.1 m in a single degree of freedom, a metal frame of at most 1.25 m per side, final electronics without breadboards, manual and automatic modes, an emergency stop and indicators for mode, stage, count and measurements, all without buying ready-made mechanisms. My part was the electronics: the power and isolation architecture, the design and soldering of the interface boards, the panel wiring and the integration with the ESP32 and the Raspberry Pi.",
      "The system is split into three domains that never share ground: power, with a 24 V, 14.6 A switching supply; control, with an ESP32 powered by an isolated 5 V, 2 A charger, because a buck converter from the 24 V rail would have tied the grounds together; and interface, with a Raspberry Pi 5 and a 7\" touchscreen. Each axis has a 1.8 N·m NEMA23 at 1600 pulses per revolution, which gives 40 pulses/mm on X with a GT2 pulley and 16 pulses/mm on Z with a 100 mm per revolution drum. Signals cross between domains through interface boards built for each function. STEP, DIR and ENA use one 2N2222 per signal, because a TXS0108E level shifter cannot deliver the 7 to 16 mA the driver's optical inputs need. Eight PC817 channels handle the limit switches, the emergency stop sensing and the three 24 V pilot lights; the limits are normally closed, so a broken wire reads as an active stop. The UART link between the Pi and the ESP32 uses two 6N137, since at 115 200 baud a bit lasts about 8.7 µs and the PC817 is too slow for that. Isolating the communication was decided after a laptop USB port was damaged during testing. A TCA9548A multiplexer makes it possible to read two 12-bit AS5600 encoders that share the same I²C address. Protection combines a 10 A main slow-blow fuse, a 4 A fuse per driver and a 1 A fuse for limits and pilot lights, a normally closed mushroom emergency stop that cuts the 24 V in hardware, and a relay the ESP32 opens on a fault. The ESP32 makes every safety decision; the Pi only sends commands and displays telemetry.",
      "The prototype was assembled in its enclosure, with the touch HMI, the pilot lights following the system state and the Z axis lifting a test box. The most important fault during integration was the HMI showing \"NO LINK\", and it had three causes. The emergency stop sensing GPIO was floating and kept triggering its interrupt. The 10 ms control task did not yield the CPU when the encoders' I²C reads failed, which was fixed by yielding at least 1 ms every cycle and lowering the timeout from 10 to 5 ms. And a NaN value broke the telemetry JSON, so it is now sent as 0. A second communication path over USB was added afterwards.",
    ],
    highlights: [
      "Three isolated ground domains (24 V, ESP32 and Pi) joined only by 10 optocouplers: 8 PC817 and 2 6N137",
      "24 V/14.6 A supply with 4 slow-blow fuses (10 A, 2 × 4 A and 1 A) and a mushroom stop that cuts power in hardware",
      "Isolated UART link at 115 200 baud, with JSON telemetry every 100 ms and link-loss detection at 1.5 s",
      "Closed loop with 12-bit encoders every 10 ms; flags a fault if the error exceeds 400 steps",
      "Resolution of 40 pulses/mm on X over 1000 mm of travel and 16 pulses/mm on Z over 550 mm",
      "Three causes of communication loss found and fixed: floating GPIO, a task that did not yield the CPU and invalid JSON",
    ],
    tags: ["ESP32", "Galvanic isolation", "Stepper motors", "Raspberry Pi"],
    github: "",
    image: "/images/grua/portada-grua.jpeg",
    gallery: [
      { video: "/videos/grua/grua-cerca.mp4", poster: "/videos/grua/grua-cerca.webp" },
      "/images/grua/gabinete-abierto.webp",
      "/images/grua/placa-optoacopladores.webp",
    ],
  },
  {
    title: "DASH: wireless 40-yard dash timer with ESP32",
    category: "Wireless embedded systems",
    details: [
      "A system for timing the 40-yard dash in a youth American football league in Mexico City, developed together with the team's coach. It covers the electronics, firmware, web app, 3D-printed enclosure and testing. Today the dash is timed with a handheld stopwatch, which typically reads 0.2 to 0.3 s faster than the real time and varies with whoever holds it, and commercial systems cost thousands of dollars. The requirements were times to the hundredth with a measured, documented error, splits at 10 and 40 yd, the result on the coach's phone in under 2 s, and battery operation on a field with no internet.",
      "There are three identical tripod stations: start, intermediate gate and finish. Each one carries an ESP32 WROOM-32U with an external SMA antenna, a VL53L1X laser distance sensor and an 18650 cell with a TP4056 charger and MT3608 boost converter. All run the same firmware, and a DIP switch sets the role. The core decision is distributed timestamping: each station stamps the crossing with its own clock inside the interrupt, so radio latency never enters the measurement. The finish station syncs the clocks every 30 s with bursts of 7 ESP-NOW ping-pongs and keeps the one with the shortest round trip instead of averaging them, which cuts the link-asymmetry bound from ±10 ms to ±75 µs. The finish also acts as the hub, so no fourth unit is needed: it runs its own WiFi network and serves a 15.4 KB app with no external dependencies over WebSocket. In parallel, a 4-layer 50×80 mm PCB was designed in KiCad with the module soldered on (76 parts, zero DRC errors). It was quoted at ~4,100 MXN, so the first delivery was built on perfboard, with ~455 MXN in materials for all three boards. The enclosure is ASA, modeled in SolidWorks with parametric Python scripts, with interchangeable 0° to 25° wedges to tilt the sensor.",
      "Each term of the error budget was validated on the bench, with the prediction written down before measuring. With one wired pulse feeding two boards, where the true value is zero, sync came out at σ = 168 µs over 200 events, 30 times below the 5 ms requirement. With the finish serving the app to three phones reloading every second, it rose to σ ≤ 488 µs with no losses, although slow sync bursts went from 14 % to 30 %. With two sensors watching the same crossing, the measured σ was 10.93 ms between them (7.73 ms per sensor), against a prediction of 10.7 ms. The number matches, but the mechanism the prediction was built on is not what the data shows, and ~3.8 ms per sensor remains unexplained. What is clear is that the error is dominated by the sensor's sampling, not the radio. Along the way, several faults were fixed: an offset of exactly 4 pulses (the node counted edges while the hub was booting, solved with a handshake before enabling interrupts), hangs caused by the sensor's latched INT pin, an I2C bus that only worked on the breadboard after dropping it from 400 to 100 kHz, and ESP32 brownouts when powered from the PC's USB. In December 2026 the complete system was tested on the field, on battery and measuring for real: runs of 4.75 and 5.23 s with a 1.74 s split at 10 yd. Comparing its field accuracy against an independent reference is still pending. For a next version, the lesson is to move off the breadboard sooner and use a reference LED in bench tests from the start.",
    ],
    highlights: [
      "Radio clock sync: σ = 168 µs against a 5 ms requirement",
      "With WiFi and three phones loading the app: σ ≤ 488 µs and 0 losses",
      "Per-sensor error of σ = 7.73 ms; between two sensors, 10.93 ms measured against 10.7 ms predicted",
      "Real field test: 40 yd in 5.23 s with a 1.74 s split, live on the phone",
      "15.4 KB web app served by the station itself over WebSocket, no internet",
      "110 unit tests of the timing logic with g++",
    ],
    tags: ["ESP32 / C++", "KiCad", "Embedded systems", "SolidWorks"],
    github: "",
    image: "/images/dash/estacion-tripie.webp",
    gallery: [
      { video: "/videos/dash/corrida-cancha.mp4", poster: "/videos/dash/corrida-cancha.webp" },
      { video: "/videos/dash/resultado-telefono.mp4", poster: "/videos/dash/resultado-telefono.webp" },
      "/images/dash/estacion-interior.webp",
      "/images/dash/render-gabinete.webp",
      "/images/dash/pcb-3d.webp",
      "/images/dash/pcb-ruteo.webp",
      "/images/dash/exp0-sincronizacion.webp",
      "/images/dash/exp1-sensores.webp",
    ],
  },
  {
    title: "Analog instrumentation for a hybrid dehydrator",
    category: "Electronics and instrumentation",
    details: [
      "A food dehydrator with two heat sources (a solar collector and a 127 VAC heating element), for which I designed the measurement, indication and control electronics. The goal was to monitor and regulate the drying process without microcontrollers or any programmable device: the requirement forced me to solve with discrete analog electronics what would normally be done with an ADC and firmware. It had to measure at least two variables using non-digital sensors, display them to the operator, and regulate an actuator continuously rather than by on/off switching, running day and night.",
      "The temperature channel is a class B PT100 in the upper leg of a Wheatstone bridge excited at 5.00 V, followed by an AD620 at a gain of 29.6 and a 1.69 Hz passive filter: 1.00 to 4.60 V across 20 to 100 °C. It sits in the upper leg because with the sensor below, the nodes settle at 0.49 V and the amplifier saturates. Humidity comes from a capacitive HIH-4030. The whole design is ratiometric: bridge, references and scale endpoints all hang off the same 5 V rail, so battery discharge doesn't shift the reading. Two LM3914s drive 10-LED bars, a comparator with hysteresis switches the heater through an SSR, and an NE555 at 151 Hz with an IRLZ44N drives the exhaust fan by PWM.",
      "Both signal chains were validated on a breadboard, with zero and span trimmed against a reference thermometer and checked by replacing the PT100 with resistors from 110 to 138.5 Ω. I debugged three faults: the 0.80 V reference follower stuck because of the 250 µA the LM3914's internal divider pushes into that node, a floating RLO pin that collapsed the scale window, and resistance readings falsified by parallel paths when measuring in-circuit. Schematic and PCB were laid out in KiCad; fabrication didn't fit the term because I checked the supplier's capabilities after routing. Manufacturing rules are a design input, not a final check.",
    ],
    highlights: [
      "45 mV/°C scale using an AD620 at a gain of 29.6, with 8 °C of resolution per LED",
      "151 Hz PWM on a 302 mA exhaust fan: the MOSFET dissipates 2 mW instead of 1.8 W",
      "3S 4000 mAh pack gives 15 h of runtime; sensing and airflow continue off-grid",
      "A single 1 kΩ pulldown fixed the LM324's current-sink limit at 0.80 V output",
      "Two-layer PCB, 150×100 mm, 74 THT components, routed in KiCad",
    ],
    tags: ["KiCad", "Signal conditioning", "PT100 / AD620", "Analog PWM"],
    github: "",
    image: "/images/portada-deshidratador.webp",
    gallery: ["/images/visor3d-deshidratador.webp", "/images/esquema-pcb-deshidratador.webp"],
  },
  {
    title: "51.2 V/300 A electrical system for a racing kart",
    category: "Power electronics",
    details: [
      "Omega Lightning is Tecnológico de Monterrey's student racing team, competing in Electratón, an electric kart race. I led the electronics area, a team of four people, and owned the full electrical system: a Motenergy ME0708 permanent-magnet motor rated 6.3 kW continuous and 16.2 kW peak, driven by an ALLTRAX SR48400 controller and a sealed Tyco LEV200 contactor rated 500 A continuous, fed by two Tronix 51.2 V LiFePO4 packs in parallel (180 A continuous and 190 A pulse each), which sustain the system's 300 A peaks. At that power level, wiring and the order of the cut-off elements stop being assembly details: they are the difference between a kart that finishes the race and one that dies on track or puts the driver at risk. The job was to specify, build and validate that system within the competition rules and against the race date.",
      "Before mounting anything on the chassis we assembled the complete power system on a bench (motor, controller, contactor, fuse and batteries) following the manufacturer's wiring diagram, to test it outside the kart. The wiring decision came out of that bench, and it came out the opposite way to how I had framed it: my first plan was to move everything up to 3/0 to give the system headroom. What changed my mind was looking at where the current actually comes from. The packs ship from the factory with 6 AWG on their own terminals, so the bottleneck is already set there: thickening the rest of the loop does not raise the system's limit by a single amp, it only adds weight and a cable that refuses to be routed. The 3/0 in polyflex we had was made of few very thick strands and was brutal to bend; 6 AWG silicone, with many fine strands, installs without fighting you. At equal cross-section, the strand count does not change how much current the cable carries, but it completely changes how manageable it is. The ammeter pointed the same way: across the testing we managed to do, draw stayed well below anything that would justify 3/0, with 300 A showing up only as peaks. I never got to measure it with the driver aboard and the kart running, so I take it as evidence for the decision rather than as validation of it. Standardising on 6 AWG left the whole loop at one gauge, which is also what the other teams in the competition run. In parallel I designed and built a sealed enclosure in SolidWorks to protect the components, implemented the Safe-to-Touch system to electrically isolate the chassis, and set up a secondary system independent from traction: 12 V, 3 W (250 mA) panels in parallel charging a 12 V, 6 Ah LiFePO4 battery that powers the lighting, audio and protections.",
      "The change I learned the most from came from the rulebook. We had the key switch and the emergency stop on the contactor's KSI side, on the coil, so they cut the signal holding the contactor closed, not the power current. The organizers required the stop to cut directly from the batteries, so I reordered the power branch. It ended up fuse → emergency stop, with the analog ammeter's shunt resistor moved to the battery negative. The reasoning: the shunt is in series and measures the same current wherever it sits in the loop, so it can be relocated for free; the stop cannot. It has to open the positive side. If you cut the negative, the load stays internally tied to the positive and a single contact with the chassis is enough to close the circuit through another path. It is the kind of detail that does not show up in the schematic until you think about what happens when someone actually hits the stop. With that system the team finished third at Electratón on 23 August 2025, at the Cuautla kart track.",
    ],
    highlights: [
      "Third place at Electratón 2025, Cuautla kart track",
      "Motenergy ME0708 motor at 16.2 kW peak with an ALLTRAX SR48400 controller and a 500 A LEV200 contactor",
      "Two 51.2 V LiFePO4 packs in parallel: 180 A continuous and 190 A pulse each",
      "Emergency stop rewired to open the positive side from the battery, not the contactor coil",
      "Wiring standardised on 6 AWG silicone, the same gauge the packs ship with from the factory",
      "Self-sufficient secondary system: 12 V/3 W panels in parallel on a 12 V/6 Ah LiFePO4 battery",
    ],
    tags: ["Power electronics", "High-current wiring", "Electrical safety", "SolidWorks"],
    github: "",
    image: "/images/escuderia/kart-en-pista.webp",
    gallery: [
      "/images/escuderia/cableado-alta-potencia.webp",
      "/images/escuderia/equipo-competencia.webp",
    ],
  },
  {
    title: "Line-following AGV with load/unload system",
    category: "Autonomous robotics",
    description: "Design and construction of an autonomous Arduino Uno-based AGV capable of following a predefined route, detecting loading/unloading stations, and operating a lifting mechanism to transport materials without human intervention.",
    details: [
      "This project consisted of the design and construction of an AGV (Automated Guided Vehicle) based on an Arduino Uno, capable of autonomously following a predefined route, detecting loading/unloading stations along the way, and operating a lifting mechanism to transport materials without human intervention. The goal was to integrate motion control, sensing, and mechanisms into a single functional platform, replicating the operation of an industrial AGV at a small scale.",
      "Navigation was achieved using a pair of analog optical sensors and a PD controller with a dead zone and an exponential smoothing filter on the PWM signal, which significantly reduced mechanical vibration when correcting course. Differential traction is managed with BTS7960 drivers, and two quadrature encoders monitor each motor's RPM in real time. For loading and unloading, a stepper motor drives a lifting mechanism that activates upon detecting station markers, while a load cell with a Kalman filter measures the transported weight. All electronics communicate via I2C (PCF8574 expander and OLED display), and the system includes a serial interface to adjust control parameters (speeds, PD gains, dead zones) in real time without recompiling.",
      "The result is a functional AGV that travels the route stably, identifies loading/unloading stations, and executes the complete cycle of lifting, transporting, and depositing material, dynamically adjusting its behavior based on the detected weight. Beyond the final result, the project was an iterative exercise in debugging and tuning a real control system, identifying and correcting typical embedded systems problems: sensor noise, actuator saturation, logical race conditions, and hardware calibration.",
    ],
    highlights: [
      "PD controller with dead zone and exponential smoothing filter on the PWM signal",
      "HX711 load cell with a Kalman filter and 494 PPR quadrature encoders",
      "TMC2209 stepper motor driving the automated lifting mechanism",
      "400 kHz I2C architecture with a PCF8574 expander and OLED display on the same bus",
      "20+ firmware versions to reach stable navigation and path-loss recovery",
    ],
    tags: ["C++", "PD control", "SolidWorks", "I2C"],
    github: "",
    image: "/images/robot.jpeg",
    // Imágenes adicionales: mantener en paralelo con content.js
    gallery: [],
  },
  {
    title: "Reaction Board for American Football Wide Receivers",
    category: "Electronics & firmware",
    description: "Interactive board with an Arduino-controlled LED matrix to train wide receivers, measuring and improving their reaction time in the field.",
    details: [
      "The American football team needed a training tool to work on their receivers' reaction time and decision-making. I designed and built a board with 16 LED panels that light up in random sequences; the player must touch the correct panel as quickly as possible.",
      "The system combines custom hardware (LED circuit, buttons, and wiring soldered on stripboard) with Arduino programming for game logic and time logging via a display.",
      "The main challenge was robustness under heavy physical use: false contacts from rapid prototyping forced me to migrate to permanent soldering and implement series resistors to stabilize the battery supply. The result is a portable, organized, field-proof system.",
    ],
    highlights: [
      "Circuit soldered on stripboard with power management for 16 LED buttons",
      "Random sequence logic and time logging on Arduino",
      "Python interface with per-session performance metrics",
    ],
    tags: ["Arduino", "C++"],
    github: "https://github.com/agustinavelino/tablero_receptores",
    image: "/images/tablero.jpeg",
    gallery: [],
  },
  {
    title: "Voice Chatbot with Conversation Analytics",
    category: "Software & AI",
    description: "Voice-first web chatbot built to explore the integration of language models with real-time audio processing: an end-to-end system that captures user speech, generates an intelligent response, and returns it as audio.",
    details: [
      "Voice-first web chatbot built to explore the integration of language models with real-time audio processing. The goal was an end-to-end system that captures user speech, generates an intelligent response, and returns it as audio.",
      "Built with Flask as the server, it integrates the OpenAI API for response generation, SpeechRecognition for speech-to-text transcription, and gTTS with Pygame for voice synthesis. Messages are persisted in SQLite and the interface uses Bootstrap and Tailwind CSS. Real-time client-server communication was implemented with Server-Sent Events (SSE).",
      "The result is a functional application that enables fluid voice conversations, complemented by a conversation analytics module using Pandas and Matplotlib that generates automatic downloadable PDF reports.",
    ],
    highlights: [
      "Full voice → text → AI → voice cycle using STT, OpenAI API, and TTS",
      "Data analysis module with automatic PDF report generation",
    ],
    tags: ["Flask", "SQLite", "OpenAI API"],
    github: "https://github.com/agustinavelino/chatbott",
    image: "/images/chatbot.webp",
    gallery: [],
  },
];

export const education = [
  {
    degree: "B.S. in Mechatronics Engineering",
    institution: "Tecnológico de Monterrey, Campus Santa Fe",
    period: "2024 — 2028",
    description: [
      "Technical focus: embedded systems, automatic control, power electronics, analog instrumentation and mechanical design.",
      "Projects: the electrical system of a 51.2 V/300 A competition kart, the full firmware of an autonomous AGV, and the analog instrumentation of a hybrid dehydrator built with an industry partner.",
      "Tools: microcontroller programming in C++ (Arduino), schematic and PCB design in KiCad, assembly modeling and simulation in SolidWorks and NX.",
      "Expected graduation: August 2028.",
    ],
  },
  {
    degree: "Technical Degree in Programming",
    institution: "CECyT 9 «Juan de Dios Bátiz» — IPN",
    period: "2021 — 2025",
    description: [
      "Software foundations: programming logic, data structures and object-oriented programming.",
      "Languages: application development and database management with Java and Python.",
      "Degree obtained in March 2025.",
    ],
  },
];

export const experience = [
  {
    role: "Lead, Electronics Area",
    institution: "Omega Lightning · Student racing team, Tecnológico de Monterrey",
    period: "Feb 2026 — Aug 2026",
    description: [
      "Led the development of the electrical system of a 51.2 V/300 A competition kart, making component specification decisions and coordinating a team of 4 under competition deadlines.",
      "Redesigned the kart wiring (from 3/0 to 6 AWG silicone cable) after a component analysis, cutting weight through the right choice of technical specifications.",
      "Designed in SolidWorks and manufactured a sealed enclosure to protect components, and implemented a Safe-to-Touch system to electrically isolate the chassis in high-power operation (51.2 V/300 A peak).",
      "Integrated solar panels for autonomous charging of the secondary electrical system, which powers lighting, audio and protection independently from the motor power system, and built a speed-adaptive audio system that improves pedestrian safety in the pit area.",    ],
  },
  {
    role: "Co-lead, Electronics Area",
    institution: "Omega Lightning · Student racing team, Tecnológico de Monterrey",
    period: "Aug 2025 — Dec 2025",
    description: [
      "Supported the design and integration of the kart's electrical system, laying the groundwork for the project I later led.",
            "Installed the complete lighting system, with headlights, taillights and brake lights in a parallel arrangement, guaranteeing 100% lighting redundancy in case of failure.",
      "Collaborated on motor and battery integration and general technical development under competition deadlines.",
    ],
  },
];

export const ui = {
  hero: {
    greeting: "Hi, I'm",
    viewProjects: 'View projects',
    contact: 'Contact',
    downloadCV: 'Download CV',
  },
  nav: {
    toggleLanguage: 'Switch language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
  },
  projects: {
    viewMore: 'View more',
    prev: 'Previous project',
    next: 'Next project',
    close: 'Close',
    image: 'Image {n}',
    video: 'Video {n}',
    viewOnGitHub: 'View on GitHub →',
    highlights: 'Highlights',
  },
  skills: {
    verify: 'Verify →',
    viewCertificate: 'View certificate →',
    certificationsLabel: 'Certifications',
        categories: [
      { key: 'programacion', label: 'Programming' },
      { key: 'electronica', label: 'Electronics & embedded' },
      { key: 'control', label: 'Control & instrumentation' },
      { key: 'disenio', label: 'Mechanical design' },
      { key: 'laboratorio', label: 'Lab' },
      { key: 'idiomas', label: 'Languages' },
    ],
  },
};
