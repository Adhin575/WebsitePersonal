
export interface GalleryItem {
  type: 'image' | 'video';
  url: string;
  caption?: string;
  poster?: string;
}

export interface Project {
  id: string;
  title: string;
  role: string;
  duration: string;
  thumbnail: string;
  gallery?: GalleryItem[];
  technologies: string[];
  description: string;
  impact: string;

  technicalDetails?: {
    overview: string;
    results: string;
    contribution?: string;
    techStack?: string;
  };

  attachments: {
    pdf?: string;
    pdf1?: string;
    pdf2?: string;
    pdfLabel?: string;
    pdfLabel2?: string;
    presentation?: string;
    presentation2?: string;
    presentationLabel2?: string;
    presentationLabel?: string;
    github?: string;
    publication?: string;
  };
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  highlights?: string[];
  gpa?: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface ProfessionalExperience {
  id: string;
  role: string;
  organization: string;
  description: string;
  duration: string;
}

export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  about: string;
  strengths: string[];
  philosophy?: string;
  education: Education[];
  projects: Project[];
  professionalExperiences: ProfessionalExperience[];
  skills: SkillCategory[];
  profileImage: string;
  resumeUrl: string;

  contact: {
    email: string;
    linkedin: string;
    github: string;
    website: string;
  };
}

export const resumeData: ResumeData = {
  name: "Adhindra VS",

  title: "Aerospace & Mechanical Engineer",

  summary:
    "Aspiring engineer specializing in bioastronautics, space mission and satellite design, astrodynamics, with additional skills in additive manufacturing, CAD/CAE, Python, and structural analysis.",

  about:
    "MS Aerospace Engineering student specializing in Bioastronautics, with hands-on experience in CubeSat missions and space mission development. Worked on SWARM-ex and MAXWELL CubeSat programs, along with other mechanical and aerospace projects. Research and industry interests include mission and spacecraft design, ECLSS systems, spacesuit design, habitat design, UAV formulation, and Lunar space missions.",

  strengths: [
    "Space Mission Design & Satellite Systems Design",
    "Advanced Additive Manufacturing (FDM, Composites)",
    "Astrodynamics and Satellite Navigation",
    "Bio-Astronautics and Systems Engineering",
    "Technical Leadership & Project Management",
    "Mechanical Design and Analysis"
  ],

  education: [
    {
      institution: "University of Colorado - Boulder",
      degree:
        "M.S. in Aerospace Engineering Sciences (Focus: Bioastronautics)",
      duration: "Aug 2025 - present",
      highlights: [
        "Certification in Satellite Systems Design",
        "Special Topics in Astrodynamics, Satellite Navigation, and Engineering Management",
        "Relevant Coursework: ECLSS Systems, Space Habitat Design, Space Life Sciences, Spacecraft Design, Space Mission Design and Development, Systems Engineering"
      ],
      gpa: "4.0/4.0"
    },
    {
      institution: "Shiv Nadar University (Institute of Eminence)",
      degree:
        "BTech in Mechanical Engineering (Focus: Computational Techniques in Mech. Engg.)",
      duration: "Aug 2021 - May 2025",
      highlights: [
        "Minor in Communications and Media Arts",
        "Relevant Coursework: Mechatronics, Computational Fluid Dynamics, Mechanics of Composite Materials, Finite Element Methods, Computational Methods in Mechanical Engg., Advanced Thermodynamics"
      ],
      gpa: "9.02/10 (High Distinction)"
    }
  ],

  projects: [
    {
      id: "cooperative-uav-ugv-localization",
      title: "Cooperative Air-Ground Robot (UAV / UGV) Localization",
      role: "State Estimation and Navigation Algorithms Engineer",
      duration: "Sep 2026 - Dec 2026",
      thumbnail: "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20450%22%3E%3Crect%20width%3D%22800%22%20height%3D%22450%22%20fill%3D%22%23101d30%22%2F%3E%3Cpath%20d%3D%22M0%20350L800%20100M0%20400L800%20150%22%20stroke%3D%22%23304a67%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%22720%22%20height%3D%22370%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22%235c7a9a%22%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22225%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2234%22%20fill%3D%22%23e8eef5%22%3ECooperative%20UAV%20%2F%20UGV%20Localization%3C%2Ftext%3E%3C%2Fsvg%3E",
      technologies: [
        "MATLAB",
        "State Estimation",
        "Linearized Kalman Filter (LKF)",
        "Extended Kalman Filter (EKF)",
        "Sensor Fusion",
        "Monte Carlo Simulation"
      ],
      description:
        "A cooperative navigation study investigating how a GPS-enabled unmanned aerial vehicle (UAV) can support localization of a GPS-denied unmanned ground vehicle (UGV) using intervehicle range, relative bearing, and GPS measurements.",
      technicalDetails: {
        overview:
          "Developed the mathematical framework for estimating vehicle positions and headings, derived continuous- and discrete-time Jacobians, and evaluated system observability. Implemented Linearized and Extended Kalman Filters in MATLAB, incorporating sensor fusion, covariance tuning, and uncertainty propagation.",
        results:
          "Evaluated filter performance through 120 independent Monte Carlo simulations using normalized estimation error squared (NEES) and normalized innovation squared (NIS) consistency tests. The EKF achieved sub-meter positional RMSE per coordinate for the GPS-denied UGV.",
        contribution:
          "Developed the state-estimation framework, implemented the filtering algorithms, and evaluated navigation accuracy and statistical consistency.",
        techStack:
          "MATLAB, LKF, EKF, Jacobian linearization, observability analysis, NEES/NIS, Monte Carlo simulation."
      },
      impact:
        "Demonstrated in simulation the potential of cooperative sensor fusion to maintain accurate ground-vehicle localization in GPS-denied environments.",
      // Add project gallery, report, and repository URLs when available.
      attachments: {}
    },

    {
      id: "phalanx-ciws-systems-engineering",
      title: "Phalanx 1B Targeting CIWS System Design",
      role: "Lead Systems Engineer",
      duration: "Sep 2026 - Dec 2026",
      thumbnail: "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20450%22%3E%3Crect%20width%3D%22800%22%20height%3D%22450%22%20fill%3D%22%23101d30%22%2F%3E%3Cpath%20d%3D%22M0%20350L800%20100M0%20400L800%20150%22%20stroke%3D%22%23304a67%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%22720%22%20height%3D%22370%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22%235c7a9a%22%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22225%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2234%22%20fill%3D%22%23e8eef5%22%3EPhalanx%20Systems%20Engineering%3C%2Ftext%3E%3C%2Fsvg%3E",
      technologies: [
        "Systems Engineering",
        "Requirements Management",
        "Program Scheduling",
        "Risk Management",
        "Verification Planning"
      ],
      description:
        "Graduate systems engineering case study focused on the proposed development lifecycle, requirements management, program planning, and technical risk assessment for a complex defense system.",
      technicalDetails: {
        overview:
          "Led systems engineering documentation and contributed to requirements allocation, specification compliance, program planning, and risk management. Prepared lifecycle and review documentation for the proposed development program.",
        results:
          "Developed an integrated 365-day program schedule based on the Work Breakdown Structure (WBS) and Statement of Work (SOW), incorporating SRR, PDR, CDR, integration, verification, and environmental qualification milestones. Contributed to technical risk assessment and risk burndown planning.",
        contribution:
          "Led the systems engineering and program planning activities, emphasizing requirements traceability, schedule integration, and verification readiness."
      },
      impact:
        "Established a structured development and review framework for a multidisciplinary engineering program, connecting requirements, schedule, risk, and verification planning.",
      // Add approved public-facing project materials when available.
      attachments: {}
    },

    {
      id: "steve-eclss-reduced-order-model",
      title: "A Reduced-Order Model of the Simulation Testbed for Exploration Vehicle ECLSS (STEVE)",
      role: "Individual Researcher",
      duration: "Sep 2026 - Dec 2026",
      thumbnail: "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20450%22%3E%3Crect%20width%3D%22800%22%20height%3D%22450%22%20fill%3D%22%23101d30%22%2F%3E%3Cpath%20d%3D%22M0%20350L800%20100M0%20400L800%20150%22%20stroke%3D%22%23304a67%22%20stroke-width%3D%222%22%2F%3E%3Crect%20x%3D%2240%22%20y%3D%2240%22%20width%3D%22720%22%20height%3D%22370%22%20rx%3D%2212%22%20fill%3D%22none%22%20stroke%3D%22%235c7a9a%22%2F%3E%3Ctext%20x%3D%22400%22%20y%3D%22225%22%20text-anchor%3D%22middle%22%20dominant-baseline%3D%22middle%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2234%22%20fill%3D%22%23e8eef5%22%3ESTEVE%20ECLSS%20Reduced-Order%20Model%3C%2Ftext%3E%3C%2Fsvg%3E",
      technologies: [
        "ECLSS",
        "V-HAB",
        "Reduced-Order Modeling",
        "CO₂ Removal",
        "Fault Propagation",
        "Model Validation"
      ],
      description:
        "Individual research project developing a reduced-order representation of the Simulation Testbed for Exploration Vehicle ECLSS (STEVE), with emphasis on carbon dioxide removal under nominal and degraded operating conditions.",
      technicalDetails: {
        overview:
          "Developed a mathematical model and an associated V-HAB simulation of the STEVE testbed. Introduced vacuum degradation associated with reduced pump efficiency to investigate fault propagation and its effect on CO₂ removal performance.",
        results:
          "Simulated nominal and degraded CO₂ removal conditions and compared model responses as part of the validation effort. Submitted a journal-quality research paper and a conference presentation documenting the modeling approach and findings.",
        contribution:
          "Independently developed the reduced-order mathematical model, implemented the V-HAB representation, investigated degraded operating scenarios, and prepared the research documentation.",
        techStack:
          "V-HAB, mathematical modeling, reduced-order simulation, ECLSS performance analysis, fault propagation."
      },
      impact:
        "Provided a computational framework for studying life-support performance under degraded conditions and supporting model-based assessment of CO₂ removal systems for exploration vehicles.",
      // Add research paper, presentation, and gallery URLs when available.
      attachments: {}
    },

    {
      id: "watchdog-l2",
      title:
        "WatchDogL2 - Earth-Moon L2 Surveillance & Interception Satellite",
      role:
        "Fault Protection Systems Engineering Lead and Flight Software Sub-Lead",
      duration: "Jan 2026 - May 2026",
      thumbnail: "media/images/Screenshot 2026-04-29 111758.png",
      technologies: [
        "FDIR Architecture",
        "Decision Autonomy",
        "Systems Engineering",
        "Flight Software"
      ],
      description:
        "Conceptual spacecraft mission for autonomous surveillance, tracking, and interception operations near Earth–Moon L2, requiring resilient flight software and fault protection during limited ground contact.",
      technicalDetails: {
        overview:
          "Led the spacecraft Fault Detection, Isolation, and Recovery (FDIR) design and served as Flight/Simulation Software second. Developed subsystem fault logic, escalation and containment strategies, Safe Hold configurations, and mode-dependent responses for proximity operations and loss of communications.",
        results:
          "Produced the preliminary-design Fault Protection Design Document, including fault classifications, subsystem response matrices, Level 3/4 requirements, single-point failure analysis, and verification approach. Contributed to flight-software architecture, operational modes, and state-machine planning."
      },
      impact:
        "Established a traceable, mission-wide fault protection framework intended to protect spacecraft survivability and mission continuity during autonomous cislunar operations.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1HeUHIWj8K5uMi3bOwugUvZPron2nrd1E",
          caption: "Spacecraft CAD"
        },
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1gSLDGNww5uq2bUM86kq536B16bH0EH_H",
          caption: "Mission Patch"
        }
      ],
      attachments: {
        pdf1:
          "https://drive.google.com/file/d/1ayGQCikx1nGVS1KJua9S4T94EKSysGMJ/view?usp=drive_link",
        pdfLabel: "Fault Protection Design Document",
        pdf2:
          "https://drive.google.com/file/d/158UrJImTHKtz1bPXlTMlnXd8VZQziRfd/view?usp=sharing",
        pdfLabel2: "WatchDog L2 PDR Design Document"
      }
    },

    {
      id: "mars-adc",
      title:
        "Attitude Dynamics and Control of a Nano-Satellite Orbiting Mars",
      role: "Graduate Researcher",
      duration: "Jan 2026 - Mar 2026",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1CpH1fHQ7bxStkTIPYjsoW4__mce8yYnK",
      technologies: [
        "Python",
        "ADCS",
        "Satellite Navigation",
        "STK"
      ],
      description:
        "Simulation study of autonomous attitude control for a nanosatellite in 400-km low Mars orbit, coordinating surface observation, solar-power generation, and relay communications with a geosynchronous Mars orbiter.",
      technicalDetails: {
        overview:
          "Developed the Sun-, nadir-, and GMO-pointing reference frames, Modified Rodrigues Parameter attitude dynamics, and analytically tuned PD feedback control. Implemented an RK4 propagator with MRP shadow-set switching and autonomous mission-mode selection.",
        results:
          "Validated torque-free dynamics and closed-loop pointing behavior across all three modes. The 6,500-second mission simulation demonstrated five operating phases with autonomous transitions, stable tracking, and gain designs satisfying the prescribed 120-second decay-time requirements."
      },
      impact:
        "Demonstrated a reproducible multi-mode attitude-control architecture for small Mars-orbiting spacecraft with changing science, power, and communication demands.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1CpH1fHQ7bxStkTIPYjsoW4__mce8yYnK",
          caption: "Orbital Trajectory Plotting"
        },
        {
          type: "video",
          url: "https://drive.google.com/file/d/1vIBbrQf054mtopMhu17GmTVzEgzQxqIk/preview",
          caption: "Mars ADC Simulation"
        }
      ],
      attachments: {
        pdf:
          "https://drive.google.com/file/d/1SkxzJqeQRlILCJnkSajnnOzq-wiWO4Z9/view?usp=sharing",
        pdfLabel: "Mars Nanosatellite ADCS Report",
        github:
          "https://github.com/Adhin575/NanoSatelliteMarsADC"
      }
    },

    {
      id: "nrho-stationkeeping",
      title:
        "Autonomous Low-Thrust Station-Keeping in Earth-Moon NRHO using Invariant Manifolds",
      role: "Graduate Researcher",
      duration: "Jan 2026 - Feb 2026",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1Y4M8Bzs6L30LIOD2izI6UVPzYFqoC400",
      technologies: [
        "CR3BP Modeling",
        "LQR Control",
        "Invariant Manifolds",
        "Python"
      ],
      description:
        "Computational research on fuel-efficient autonomous station-keeping for Earth–Moon near-rectilinear halo orbits, examining orbital instability, invariant manifolds, and solar gravitational perturbations.",
      technicalDetails: {
        overview:
          "Modeled a periodic NRHO using the Earth–Moon CR3BP, differential correction, state-transition matrices, and Floquet analysis. Extended the stability investigation to solar perturbations and compared full-state LQR with invariant/Floquet-mode-aligned feedback.",
        results:
          "Converged the reference periodic orbit to about 2.94 × 10⁻¹¹ closure error and identified an unstable Floquet multiplier magnitude of 2.214. Both controllers tracked the test disturbance; the tuned LQR used less total ΔV (0.03406 versus 0.05498 in the reported simulation)."
      },
      impact:
        "Quantified the trade-off between manifold-aware control and full-state LQR, informing autonomous station-keeping strategies for future cislunar platforms such as Lunar Gateway.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1Y4M8Bzs6L30LIOD2izI6UVPzYFqoC400",
          caption: "Orbital Trajectory "
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1pfWxmhfPvI_kaoErivtyCpqwVx5f8H15",
          caption: "Stable Eigenstructure Simulation using Python"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/17XYpQWxqohJkt4eubJxC_PMgyYWn4iK3",
          caption: "Results of the experiment"
        }
      ],
      attachments: {
        presentation:
          "https://drive.google.com/file/d/1bamGIxFNk5kAjnu-8Z9QE7tbUJuUIrf6/view?usp=sharing",
        github:
          "https://github.com/Adhin575/NRHOStationkeeping"
      }
    },

    {
      id: "sans-research",
      title:
        "Mechanistic Investigation for Spaceflight Associated Neuro-ocular Syndrome (SANS)",
      role: "Lead Researcher / Co-Author",
      duration: "Jan 2026 - May 2026",
      thumbnail: "https://lh3.googleusercontent.com/d/1pHntW6svg03blkJoWIipCla5jUEmQ0Bh",
      technologies: [
        "Microgravity Research",
        "Fluid Dynamics",
        "Paper Writing",
        "SANS"
      ],
      description:
        "Narrative review of Spaceflight Associated Neuro-ocular Syndrome (SANS), examining how microgravity-related fluid shifts, cerebral venous drainage, and optic-nerve biomechanics may contribute to astronauts’ ocular changes.",
      technicalDetails: {
        overview:
          "Co-authored a literature synthesis comparing evidence from spaceflight observations, terrestrial analogs, animal studies, and computational models. Examined venous outflow, translaminar pressure gradients, glymphatic clearance, and cellular factors alongside potential countermeasures.",
        results:
          "The review identified venous outflow impairment and translaminar pressure-gradient disruption as comparatively well-supported contributors, while glymphatic, immune, and mitochondrial processes remain less established. It also found that currently studied countermeasures have incomplete efficacy."
      },
      impact:
        "Synthesized competing SANS mechanisms into an evidence-based framework to guide future multi-target countermeasures, research priorities, and individualized risk assessment.",
      gallery: [
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1pHntW6svg03blkJoWIipCla5jUEmQ0Bh",
          caption: "Eyes before and after spaceflight to illustrate SANS"
        }
      ],
      attachments: {
        pdf: "https://drive.google.com/file/d/1f6W4mS9Qa0OxM7u9hELKejVpJZ1uJ9lM/view?usp=sharing",
        pdfLabel: "Review Paper"
      }
    },

    {
      id: "flair",
      title:
        "Flying Lab for Airborne Isotope Research (FLAIR) - INSTAAR Lab",
      role:
        "Software Lead / Data Analyst / Fabrication Engineer",
      duration: "Sep 2025 - May 2026",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1aljQ6j_b8ifiHK4QpS0q1zjyXz5AlbsC",
      technologies: [
        "Python",
        "Arduino",
        "3D Printing",
        "TCFA Testing",
        "Data Analysis"
      ],
      description:
        "FLAIR is a UAV-mounted atmospheric research payload developed to measure water-vapor isotopes (δ¹⁸O) alongside humidity, temperature, and altitude for studies of moisture transport and boundary-layer mixing.",
      technicalDetails: {
        overview:
          "Led development of the Python/PyQt ground-station interface for Arduino telemetry, live plotting, diagnostics, recording, and fan control. Supported structural fabrication, 3D-printed enclosure and bulkhead testing, and integration of the isotope payload into the Black Swift S3 platform.",
        results:
          "Delivered and demonstrated the ground-station interface with raw-packet diagnostics, fan-speed commands, and offline analysis capability. Supported mechanical fit, loading and integration tests; the ORR documented an as-built payload and verification results ahead of operational flight activities."
      },
      impact:
        "Advanced a compact airborne isotope-sampling payload toward operational readiness by linking telemetry and airflow control with practical fabrication, test, and UAV integration.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1-QH3aOCbRBU0G40WEAqG0dV70BComhUu",
          caption: "Ground Station Dashboard Interface"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1gd5smT6H8yS-Md5MNzGPM3oLvhIW6xJI",
          caption: "BlackSwift S3 Integration"
        },
        {
          type: "video",
          url: "https://drive.google.com/file/d/1dCGVYlZS1iK-9JEAjnSX7tJior5hANBw/preview",
          caption: "FLAIR field run",
        }
      ],
      attachments: {
        presentation:
          "https://drive.google.com/file/d/1YQfDouzujvs3Z--T90m6GpDX9jf0biVw/view?usp=drive_link",
        presentationLabel: "CDR Presentation",
        presentation2:
          "https://docs.google.com/presentation/d/1bEegOnieLgfwRlbI-9eGp5pLfArBd0Ye/edit?usp=sharing&ouid=113711368431435030458&rtpof=true&sd=true",
        presentationLabel2: "ORR Presentation",
        github:
          "https://github.com/Adhin575/FLAIRGroundStation"
      }
    },

    {
      id: "shine",
      title:
        "SHINE (Survey of Hidden water-Ice in Non-illuminated Environments)",
      role: "Principal Investigator / Project Manager / Lead Engineer",
      duration: "Sep 2025 - Dec 2025",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1OOvuHuVljF1qNh9sKtfDQhA8hgF3Y48C",
      technologies: [
        "Mission Design",
        "ConOps",
        "Budgeting",
        "V&V Plans",
        "TRL Management"
      ],
      description:
        "SHINE is a proposed NASA Class-D lunar small-spacecraft mission to detect, map, and distinguish water-ice deposits in permanently shadowed regions near the Moon’s south pole.",
      technicalDetails: {
        overview:
          "Served as Principal Investigator, Project Manager, and Lead Engineer on the mission concept. Coordinated science traceability, near-infrared spectrometer/camera selection, spacecraft and mission architecture, concepts of operations, subsystem interfaces, budgets, schedules, risks, and verification planning.",
        results:
          "Delivered a comprehensive preliminary mission proposal with requirements, a phased trajectory and operations plan, spacecraft sizing and subsystem trades, a programmatic budget, risk register, and verification matrix. The proposed payload targets ≤500-m mapping resolution for PSRs at least 10 km across."
      },
      impact:
        "Developed a traceable, resource-conscious lunar water-ice mapping concept intended to inform volatile science and future Artemis in-situ resource utilization planning.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1OOvuHuVljF1qNh9sKtfDQhA8hgF3Y48C",
          caption: "SHINE Spacecraft Configuration"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1v-bfmQeBnIFPsqXnL_03PORGrHo5CYm9",
          caption: "Mission Trajectory Map"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1aTLuHDFcZ6lvg7uppIZET9K9iL7dEu6A",
          caption: "Mission Path and Timeline Simulator"
        }
      ],
      attachments: {
        pdf:
          "https://drive.google.com/file/d/1qrxZ6ymutSDUYI0pE8ztbpcn5wjD9tf0/view?usp=drive_link",
        pdfLabel: "Mission Proposal",
        presentation:
          "https://docs.google.com/presentation/d/12lcgb_0XOjSiEmUWDgdtAf_bDMTOfeWn/edit?usp=sharing&ouid=113711368431435030458&rtpof=true&sd=true",
        presentationLabel: "PDR Presentation",
        github:
          "https://github.com/Adhin575/SHINEMissionSimulator"
      }
    },

    {
      id: "horizon-nexus",
      title:
        "Horizon Nexus - LEO Long Duration Human Space Habitat",
      role:
        "Power & Thermal Lead / Crew Accommodation and EVA Lead, ECLSS Co-Lead",
      duration: "Sep 2025 - Dec 2025",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1fMHF6CnJZwDaRZXhd1JaQzMgltJPlq3B",
      technologies: [
        "Thermal Systems",
        "Mass, Volume, and Power Budgeting",
        "ECLSS",
        "Human Factors"
      ],
      description: "Horizon Nexus is a conceptual design for a long-duration human habitat in Low Earth Orbit.",
      technicalDetails: {
        overview: "I was responsible for ideating, designing and calculating the requirements and concept study for the Power/Thermal, Crew Accomodation and EVA subsystems/tasks. I also assisted in doing the same tasks for the ECLSS and C3/Avionics Subsystem.",
        results: "Conceptualized a thermal management system that improved efficiency and reduced the required power to make the habitat more sustainable and feasible to operate over longer durations in space. I optimized the mass budget for a crew of six over a 5-year operational lifespan, while taking into account consumables, ECLSS system subordinates, avionics, power, thermal, EVA,PA,CA additions."
      },
      impact: "We ended up with a highly feasible and highly convincing space habitat design that finished among the top 2 designs.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1fMHF6CnJZwDaRZXhd1JaQzMgltJPlq3B",
          caption: "Habitat Interior Design Concept"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1IPotEyr8oXok4LDVrjVYg-X2hACt9x9J",
          caption: "Horizon Nexus Concept of Operations"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/18u0iFkWktkucAnGJm9xGhFnhyykFCgdL",
          caption: "Habitat System Flowchart"
        }
      ],
      attachments: {
        pdf:
          "https://drive.google.com/file/d/1mqU46v4jv0UGQprFDEBJcvFFl5m1tuii/view?usp=drive_link",
        pdfLabel: "Habitat Design Document"
      }
    },

    {
      id: "maxwell",
      title: "Maxwell and SWARM-Ex CubeSat Programs",
      role: "AI&T, Systems and Structural Engineer",
      duration: "Aug 2025 - present",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1L7iUe-4On_zYTXlpLUMLhvpAlTh35OnQ",
      technologies: [
        "Thermal Testing",
        "Structural Stability",
        "V&V Test Plan",
        "Systems Engineering"
      ],
      description: "Two university CubeSat programs focused on spacecraft assembly, integration, testing, and systems readiness: the Maxwell 6U satellite and the SWARM-Ex multi-satellite mission.",
      technicalDetails: {
        overview: "Supported Maxwell PLDC design, installation, and structural, thermal, and vibration testing as part of spacecraft AI&T. For SWARM-Ex, developed systems-engineering readiness documentation, verification and validation test plans, and interface requirements to support preliminary design review.",
        results: "Completed PLDC-level structural, thermal, and vibration verification activities and supported installation within the Maxwell spacecraft chassis. Prepared SWARM-Ex readiness and V&V documentation for system-level design review.",
        techStack: "Vibration and Thermal Testing using ANSYS, Thermal Vacuum (TVAC) Chamber, Systems Engineering, JIRA/Confluence."
      },
      impact: "Linked hardware verification and flight-system integration with traceable systems-engineering documentation across two CubeSat development programs.",
      gallery: [
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1L7iUe-4On_zYTXlpLUMLhvpAlTh35OnQ",
          caption: "Maxwell CubeSat "
        },
        {
          type: "video",
          url: "https://drive.google.com/file/d/1OLI9YDv-K-Tu6R_xb3V7Sw8165AjPhHX/preview",
          caption: "Maxwell CubeSat Assembly, Integration and Testing",
        }
      ],
      attachments: {}
    },

    {
      id: "am-optimization",
      title: "Property Optimization of Additively Manufactured Components using Heat Treatment, Geometric Interlocking, and Purity of Filaments",
      role: "Lead Researcher / Co-Author",
      duration: "Aug 2024 - May 2025",
      thumbnail:
        "https://lh3.googleusercontent.com/d/1vkIUG8HW4lGDMyKd6RQSRzZZTrQwSW-C",
      technologies: [
        "3D Printing",
        "ABAQUS",
        "ANSYS Granta",
        "SEM Analysis"
      ],
      description: "Undergraduate research on improving the mechanical performance and sustainability of fused-deposition-modeled polymer components through interlocking interfaces, thermal post-processing, and recycled feedstocks.",
      technicalDetails: {
        overview: "Led experimental studies of PLA–TPU interlocking composites and virgin/recycled polypropylene specimens under Dr. Ankit Gupta. Investigated interlock density, printing orientation, and heat-treatment effects using tensile testing, microscopy, ABAQUS-based analysis, and ANSYS Granta sustainability assessment.",
        results: "Denser PLA–TPU interlocks improved strength and stiffness; polypropylene tensile strength and modulus peaked near 80°C heat treatment. Treated recycled PP approached virgin-PP performance, while the Granta assessment estimated over 70% lower production energy use and carbon emissions for recycled PP.",
        techStack: "ABAQUS (Finite Element Analysis), ANSYS Granta, Tensile Testing Machines, 3D printing, and Scanning Electron Microscopy (SEM)."
      },
      impact: "Contributed to two research publications exploring stronger multi-material prints and lower-impact recycled polymer components for additive manufacturing.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/1vkIUG8HW4lGDMyKd6RQSRzZZTrQwSW-C",
          caption: "3D printing an ASTM Dogbone using 2 filaments in an interlock pattern"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1_oRtSmheG-Or5j7m2OxYTUK1zxG-EgNW",
          caption: "SEM Analysis of a single composite"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1TbyR3QQyT2Vp2y-kGU8YK5RT11Kgv8u7",
          caption: "Sample Load Displacement Curve Obtained for a 132 PD configuration at 90 degrees celsius"
        }
      ],
      attachments: {
        pdf1:
          "https://drive.google.com/file/d/1mgRlJJMSnkqV8k2iD4n7FSC3pc6QX_R-/view?usp=drive_link",
        pdfLabel: "PLA-TPU Published Paper",
        pdf2:
          "https://drive.google.com/file/d/1zCJBiRCiWL3Ru0T3MrLX0oa3jhU3ZBOU/view?usp=drive_link",
        pdfLabel2: "rPP and vPP Published Paper"
      }
    },

    {
      id: "fgm-apparatus",
      title: "Functionally Graded Materials Apparatus using Electromagnetic Separation Methods",
      role: "Researcher / Design Patent Holder",
      duration: "Aug 2023 - Sep 2024",
      thumbnail:
        "https://lh3.googleusercontent.com/d/15zBK97adxXQn7lXKa1FBHf6zU964hhhl",
      technologies: [
        "CAD Assembly",
        "Electromagnetic Separation",
        "Industry-Grade Research",
        "Python"
      ],
      description: "Undergraduate research project at Shiv Nadar University exploring an electromagnetic apparatus for synthesizing functionally graded materials with controlled material distribution.",
      technicalDetails: {
        overview: "Developed the apparatus concept with faculty guidance, modeled its mechanical assembly in SolidWorks, designed the electrical control mock-up, and worked on solenoid-assisted material separation and automated handling of iron filings. Participated in fabrication and patent documentation.",
        results: "Produced a detailed CAD assembly, electrical prototype concept, and fabricated apparatus for controlled material placement in FGM synthesis. The design received an Indian design patent; a utility-patent application was also pursued.",
        techStack: "Electromagnetic Simulation, SolidWorks CAD, Arduino-based PID control, Thermal Analysis, Industry Research"
      },
      impact: "Advanced a prototype approach to FGM fabrication that combines electromagnetic material handling with an integrated, documented apparatus design.",
      gallery: [
        {
          type: "image",
          url:
            "https://lh3.googleusercontent.com/d/15zBK97adxXQn7lXKa1FBHf6zU964hhhl",
          caption: "CAD Model of the FGM Apparatus"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/13mE9JYZJsX9Q2skw1a38uZtMQ8qCLQGs",
          caption: "Device in Real Life"
        },
      ],
      attachments: {
        pdf:
          "https://drive.google.com/file/d/1uitB-R2ppRoM4UFsXKYeMOKmzDG-kg-5/view?usp=drive_link",
        pdfLabel: "Conference Presentation"
      }
    },

    {
      id: "sae-baja",
      title: "SAE e-Baja - Electric All-Terrain Vehicle Design Competition",
      role: "Wheel Assembly, Suspension and CAE Co-lead",
      duration: "May 2022 - May 2023",
      thumbnail: "https://lh3.googleusercontent.com/d/12Iznh89MgTQ25rqO75DEwj6CXwm3314C",
      technologies: [
        "Lotus Shark Suspension Analysis",
        "Wheel Assembly",
        "SolidWorks CAD Design",
        "Ansys CAE Analysis",
        "Engineering Trade Studies",
        "Assembly & Testing",
      ],
      description:
        "Baja SAE is a collegiate engineering competition in which student teams design, manufacture, inspect, and test off-road all-terrain vehicles; this entry covers an electric ATV built for the Indian competition.",
      technicalDetails: {
        overview: "Co-led wheel assembly, suspension, and CAE work for the electric ATV. Conducted suspension-geometry trade studies in Lotus Shark, supported chassis and wheel-assembly design and ANSYS analysis, prepared technical reports, and participated in subsystem assembly and testing.",
        results: "The team completed vehicle fabrication about two weeks ahead of its deadline and reported approximately ₹12,000–₹15,000 in fabrication savings through COTS-based design choices. It placed among the top 15 CAE submissions from 150+ teams and the top 50 overall after inspections and the off-road event.",
        techStack: "Lotus Shark - Suspension Analysis, Wheel Assembly Design, CAE, Engineering Trade Studies, Mechanical Assembly & Testing."
      },
      impact: "Supported faster design convergence and practical subsystem integration, contributing to the team’s cost, schedule, and competition outcomes.",
      gallery: [
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/12Iznh89MgTQ25rqO75DEwj6CXwm3314C",
          caption: "SAE e-Baja Electric All-Terrain Vehicle — BEAST v8"
        },
        {
          type: "image",
          url: "https://lh3.googleusercontent.com/d/1bmG9xKUu5TOcGm8CV3WRTx1fLtWxl-9e",
          caption: "SAE e-Baja Project Team "
        }
      ],
      attachments: {}
    }
  ],

  professionalExperiences: [
    {
      id: "bioserve-intern",
      role: "Data Scientist and Graduate Research Assistant",
      organization: "BioServe Space Technologies, University of Colorado Boulder, USA",
      description:
        "Researched about workload and its relationship with cognitive fatigue using eye and pupil tracking biomarkers such as cognitive load, attention type classifiers, and conscious perception index. Project was in collaboration with SOMA reality and I was a reseacher under Dr. Allison Hayman and Dr. Prachi Dutta.",
      duration: "Oct 2026 - Present"
    },
    {
      id: "intern-ret",
      role: "R&D Aerospace Engineer (Internship & Part-Time)",
      organization: "RE&T, Muscat, Oman",
      description:
        "Developed a MATLAB-based N-node turbopump vibration model with customizable design parameters. Worked on the design optimization of an 80-bar liquid methane (LCH4)/LOX turbopump and am developing an integrated MATLAB engineering interface for parametric rocket-engine component design, analysis, and optimization.",
      duration: "Jul 2026 - Present"
    },
    {
      id: "aaeio",
      role: "Junior Director of Outreach",
      organization:
        "American Association for Engineers of Indian Origin (AAEIO)",
      description:
        "Organized events, handled a team of 20-25 students, and curated databases. Handled social media to increase viewership.",
      duration: "2026 - present"
    },
    {
      id: "agso",
      role:
        "MS Representative of Graduate and PhD Aerospace Engineering Batch",
      organization: "Aerospace Graduate Student Organization",
      description:
        "Developed a robust feedback system and created a more research-oriented community for aerospace students.",
      duration: "2025 - 2026"
    },
    {
      id: "ta",
      role: "Teaching Assistant - Material Sciences",
      organization: "Shiv Nadar Institution of Eminence",
      description:
        "Assisted in grading and planning laboratory sessions for 150+ students. Conducted lectures on crystal configurations.",
      duration: "Aug 2024 - Dec 2024"
    }
  ],

  skills: [
    {
      category: "Programming",
      skills: [
        { name: "Python", level: 95 },
        { name: "MATLAB", level: 90 },
        { name: "SQL", level: 80 },
        { name: "PowerBi", level: 85 },
        { name: "Tableau", level: 80 },
        { name: "GitHub", level: 90 }
      ]
    },
    {
      category: "CAD/CAE",
      skills: [
        { name: "SolidWorks", level: 95 },
        { name: "Autodesk Fusion 360", level: 90 },
        { name: "ANSYS Fluent & Structural", level: 85 },
        { name: "3D Experience", level: 85 },
        { name: "GMAT", level: 80 },
        { name: "Ansys STK", level: 80 },
        { name: "Abaqus", level: 85 },
        { name: "Altium PCB Designer", level: 75 }
      ]
    },
    {
      category: "Manufacturing",
      skills: [
        { name: "3D Printing", level: 95 },
        { name: "Laser Cutting", level: 85 },
        { name: "Carbon Fiber Fabrication", level: 80 },
        { name: "Carpentry", level: 75 },
        { name: "Sheet Metal Working", level: 80 },
        { name: "Welding", level: 70 }
      ]
    },
    {
      category: "Soft",
      skills: [
        { name: "Technical Leadership", level: 90 },
        { name: "Technical Writing", level: 90 },
        { name: "Project Management", level: 85 },
        { name: "Creative Thinking", level: 80 },
        { name: "Systems Engineering - Capella", level: 80 },
        { name: "Project Management", level: 85 }
      ]
    },
    {
      category: "Additional",
      skills: [
        { name: "MS Office Tools", level: 95 },
        { name: "Canva", level: 90 },
        { name: "Figma", level: 85 },
        { name: "Adobe Premier Pro", level: 80 },
        { name: "After Effects", level: 80 }
      ]
    }
  ],

  profileImage:
    "https://lh3.googleusercontent.com/d/15zM68OM3zZH4TKm2L4WwD34kzYJD9XVV",

  resumeUrl:
    "https://drive.google.com/file/d/1Ccx91_vkiSLrCkEneoncJWyA-kUHzkU-/preview",

  contact: {
    email: "vsadhi70@gmail.com",
    linkedin: "https://linkedin.com/in/adhindravs",
    github: "https://github.com/Adhin575",
    website: "adhindravs.com"
  }
};