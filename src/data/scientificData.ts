import { BioZoomLevel, LayerInfo, SurfaceData, ScientificReference, RDStage, TeacherStep } from '../types';

export const BIO_ZOOM_LEVELS: BioZoomLevel[] = [
  {
    id: 'foot',
    name: 'Gecko Foot (Macro Scale)',
    scale: '~10 mm (1 cm)',
    magnification: '1x (Visible Anatomy)',
    description: 'The Tokay gecko (Gekko gecko) foot features five curved, flexible digits adapted for rapid vertical locomotion across smooth rock and rainforest vegetation without liquid glue or claws.',
    structures: [
      'Flexible digits capable of hyper-extension',
      'Underside covered with series of curved transverse ridges (scansors/lamellae)',
      'Subdigital tendons providing fine angular control'
    ],
    keyInsight: 'Adhesion is completely dry and reversible. No glands secrete sticky fluids, and feet do not create any suction vacuum.',
    physicsRole: 'Provides global conformational flexibility to press setae arrays against macroscopic substrate undulations.'
  },
  {
    id: 'lamellae',
    name: 'Toe Pad & Lamellae',
    scale: '~1 mm (1,000 μm)',
    magnification: '20x - 50x',
    description: 'Each toe pad is partitioned into dozens of overlapping transverse epidermal flaps called lamellae (scansors). These ridges can flex independently to maintain broad contact over curved surfaces.',
    structures: [
      'Epidermal ridge flaps (lamellae)',
      'High compliance elastomeric tissue beneath',
      'Tens of thousands of microscopic stalks emerging uniformly from each flap'
    ],
    keyInsight: 'The segmented flap structure enables the gecko to peel toes sequentially like unzipping adhesive tape, requiring negligible release energy.',
    physicsRole: 'Distributes mechanical load across the toe surface and prevents stress concentrations during peel-off.'
  },
  {
    id: 'setae',
    name: 'Setae (Microscopic Hairs)',
    scale: '~100 μm length × 5 μm diameter',
    magnification: '500x - 2,000x (Scanning Electron Microscopy)',
    description: 'Dense arrays of micro-hairs composed of beta-keratin protein. A single Tokay gecko possesses approximately 6.5 million setae across its four feet (~14,400 setae per mm²).',
    structures: [
      'Elongated beta-keratin cylindrical stalks',
      'Curved shaft geometry allowing elastic compliance (~30° angle)',
      'Branching apex terminating into hundreds of nanoscale tips'
    ],
    keyInsight: 'The high aspect ratio (~20:1) allows setae to bend and conform elastically to microscopic surface roughness.',
    physicsRole: 'Converts stiff bulk keratin into a compliant, springy brush that brings tips into sub-nanometer proximity with the surface.'
  },
  {
    id: 'spatulae',
    name: 'Spatulae (Nanoscale Terminals)',
    scale: '~200 nm wide × 10 nm thick',
    magnification: '20,000x - 100,000x (SEM & TEM)',
    description: 'Each individual seta branches at its distal tip into 100 to 1,000 triangular, flattened spoon-shaped pads known as spatulae. There are roughly 1 billion spatulae per gecko.',
    structures: [
      'Ultra-thin triangular spatula blades (~200 nm × 300 nm)',
      'Nanometer-thin edge profiles conforming to molecular contours',
      'Lipid monolayer coating providing hydrophobic self-cleaning properties'
    ],
    keyInsight: 'Because spatulae are nanoscopic, their elastic bend modulus is so low they conform perfectly to surface atoms without requiring large external preload forces.',
    physicsRole: 'Multiplies true atomic contact area by orders of magnitude compared to an equivalent flat pad.'
  },
  {
    id: 'vdw',
    name: 'Van der Waals Attraction',
    scale: '<0.4 nm (4 Angstroms - Atomic Scale)',
    magnification: 'Sub-nanometer / Molecular Level',
    description: 'When the gap between spatula atoms and substrate atoms shrinks below ~0.4 nm, transient quantum fluctuations in electron clouds create temporary electric dipoles, inducing complementary dipoles in the opposing surface.',
    structures: [
      'Instantaneous fluctuating electron clouds in keratin spatulae',
      'Induced complementary dipoles in substrate molecules',
      'Electrodynamic London dispersion forces (dominant component of Van der Waals)'
    ],
    keyInsight: 'A single spatula produces only ~10 to 40 nN of force. But aggregated across 1 billion spatulae, the cumulative holding force exceeds 130 Newtons (~13 kg) — enough to support 100 geckos!',
    physicsRole: 'Purely physical, electrodynamic attraction operating entirely without chemical adhesive, residue, or suction.'
  }
];

export const PATCH_LAYERS: LayerInfo[] = [
  {
    id: 1,
    name: 'Protective Top Encapsulation Layer',
    thickness: '~150 - 250 μm',
    candidateMaterial: 'Medical-Grade Polyurethane (PU) / Breathable Silicone Elastomer',
    role: 'Environmental barrier, mechanical protection, and vapor breathability',
    engineeringDetails: [
      'Moisture vapor transmission rate (MVTR) engineered to minimize sweat pooling',
      'Guards delicate sensor circuitry against external abrasion, water splashes, and dust',
      'Smooth outer face eliminates friction against clothing fabric to prevent accidental peeling'
    ],
    color: 'from-teal-500/20 to-teal-600/30',
    borderColor: 'border-teal-400'
  },
  {
    id: 2,
    name: 'Flexible Sensor & Electronics Layer',
    thickness: '~100 - 180 μm',
    candidateMaterial: 'Polyimide (PI) Flex-PCB / Printed Conductive Silver-Carbon Traces',
    role: 'Continuous physiological sensing, signal conditioning, and low-power telemetry',
    engineeringDetails: [
      'Serpentine copper/gold interconnects capable of enduring >25% tensile elongation without fracturing',
      'Dry biopotential electrode pads (ECG leads) or high-precision NTC thermistor array',
      'Ultra-compact Bluetooth Low Energy (BLE 5.3) beacon with integrated micro-coil antenna'
    ],
    color: 'from-emerald-500/20 to-emerald-600/30',
    borderColor: 'border-emerald-400'
  },
  {
    id: 3,
    name: 'Flexible Base Substrate & Strain Relief',
    thickness: '~300 - 500 μm',
    candidateMaterial: 'Soft Silicone (PDMS Sylgard 184, 20:1 ratio / Ecoflex 00-30)',
    role: 'Mechanical compliance matching biological epidermis and stress dissipation',
    engineeringDetails: [
      'Low Young’s Modulus (~0.8 to 1.5 MPa) matching typical human stratum corneum (~1–3 MPa)',
      'Prevents peeling stress concentrations when the patient flexes musculature or rotates joints',
      'Provides structural bridge between flexible electronics and the microstructured array'
    ],
    color: 'from-cyan-500/20 to-cyan-600/30',
    borderColor: 'border-cyan-400'
  },
  {
    id: 4,
    name: 'Gecko-Inspired Microstructured Adhesive Layer',
    thickness: '~80 - 120 μm (Pillars ~50 μm height)',
    candidateMaterial: 'High-Precision Micro-Molded PDMS with Mushroom/Spatulate Tips',
    role: 'Reversible, residue-free dry physical attachment via Van der Waals forces',
    engineeringDetails: [
      'Array of hexagonal-packed micro-pillars (~20 μm diameter, 50 μm height) with ~25 μm overhang mushroom caps',
      'Mushroom geometry provides high contact perimeter and strong resistance against normal pull-off',
      '100% dry adhesion: Leaves zero chemical adhesive residue, acrylic polymers, or solvent byproducts on skin',
      'Detaches cleanly at ~30° peel angle without stripping stratum corneum cells or causing skin erythema'
    ],
    color: 'from-emerald-600/30 to-emerald-800/40',
    borderColor: 'border-lime-500'
  }
];

export const SURFACE_CONDITIONS: Record<string, SurfaceData> = {
  dry: {
    id: 'dry',
    title: 'Clean, Dry Epidermis',
    conditionName: 'Clean & Dry Skin (Optimal)',
    contactEfficiency: 1.0,
    description: 'Skin surface cleansed with saline/mild soap and allowed to air dry. Minimal sebum lipids, low ambient relative humidity, and flat microscopic topography.',
    microscopicMechanism: 'Micropillar spatulae make direct sub-nanometer intimacy with keratinocytes. Van der Waals dispersion forces achieve predicted holding strength.',
    impactOnAdhesion: 'Maximum adhesion force; safety factor operates at baseline capacity (~100% simulated efficiency).',
    recommendedPrep: 'Standard alcohol-free skin swab, dry thoroughly with lint-free gauze.',
    statusBadge: 'Optimal'
  },
  damp: {
    id: 'damp',
    title: 'Slightly Damp / Sweaty Skin',
    conditionName: 'Damp / Perspiring Skin',
    contactEfficiency: 0.58,
    description: 'Epidermis exhibiting active perspiration or residual moisture droplets. Water contact angle on PDMS is hydrophobic (~105°–110°).',
    microscopicMechanism: 'Trapped water micro-droplets prevent intimate atomic proximity between pillar tips and skin. Hydrophobic PDMS partially beads water, creating fluid lubricating pockets.',
    impactOnAdhesion: 'Shear capacity decreases by approximately 40%–50%. Dynamic sliding can occur if normal pressure is low.',
    recommendedPrep: 'Use breathable porous patch backing to allow moisture evaporation; pre-dry skin before application.',
    statusBadge: 'Degraded'
  },
  oily: {
    id: 'oily',
    title: 'Oily / Sebum-Rich Skin',
    conditionName: 'Oily / Sebum Contaminated Skin',
    contactEfficiency: 0.35,
    description: 'High concentration of natural skin sebum (triglycerides, squalene, wax esters, free fatty acids) common in forehead, sternum, and upper chest regions.',
    microscopicMechanism: 'Viscous lipid film acts as a boundary lubricant. Sebum fouls the micropillar gaps and reduces effective surface energy, suppressing dry Van der Waals coupling.',
    impactOnAdhesion: 'Severe drop in shear resistance (~65% reduction). Patch can slide under modest lateral sensor weight.',
    recommendedPrep: 'Degrease skin surface with gentle micellar water prior to patch placement; wash patch with mild soapy water between uses.',
    statusBadge: 'Severe Degradation'
  },
  rough: {
    id: 'rough',
    title: 'Rough / Hairy / Wrinkled Skin',
    conditionName: 'Rough Skin Topology / Body Hair',
    contactEfficiency: 0.62,
    description: 'Substrates with pronounced dermatoglyphic skin grooves, natural skin fold creases, or low-density vellus hair follicles.',
    microscopicMechanism: 'Rigid body hairs elevate the patch backing, preventing micropillars from reaching the stratum corneum in adjacent valleys. Reduced effective contact area.',
    impactOnAdhesion: 'Holding power proportional to actual conforming pillar fraction (~35%–40% fewer engaged pillars).',
    recommendedPrep: 'Select flatter anatomical anchor sites (e.g., inner forearm, subclavicular fossa) or trim long coarse hair.',
    statusBadge: 'Reduced Contact'
  }
};

export const SCIENTIFIC_REFERENCES: ScientificReference[] = [
  {
    id: 'autumn-2000',
    authors: 'Autumn, K., Liang, Y. A., Hsieh, S. T., Zesch, W., Chan, W. P., Kenny, T. W., Fearing, R., & Full, R. J.',
    year: 2000,
    title: 'Adhesive force of a single gecko foot-hair',
    journal: 'Nature, Vol. 405 (Issue 6787), pp. 681–685',
    doiOrUrl: 'https://doi.org/10.1038/35015073',
    citationText: 'Autumn, K. et al. (2000). Adhesive force of a single gecko foot-hair. Nature, 405, 681–685.',
    findingSummary: 'Direct microelectromechanical systems (MEMS) cantilever measurement demonstrating a single isolated Tokay gecko seta produces an average shear force of 194 ± 25 μN and normal force of ~20 μN, confirming non-suction dry adhesion.',
    keyMetric: '194 μN shear force per single seta'
  },
  {
    id: 'autumn-2002',
    authors: 'Autumn, K., Sitti, M., Peattie, A. M., Hansen, W. R., Sponberg, S., Liang, Y. A., Kenny, T., Fearing, R., & Israelachvili, J. N.',
    year: 2002,
    title: 'Evidence for van der Waals adhesion in gecko setae',
    journal: 'Proceedings of the National Academy of Sciences (PNAS), Vol. 99 (Issue 19), pp. 12252–12256',
    doiOrUrl: 'https://doi.org/10.1073/pnas.192254599',
    citationText: 'Autumn, K. et al. (2002). Evidence for van der Waals adhesion in gecko setae. PNAS, 99(19), 12252–12256.',
    findingSummary: 'Rigorous physical proof that gecko setae adhere equally well to both hydrophobic (GaAs) and hydrophilic (SiO₂) substrates, ruling out water capillary condensation or chemical bonding and demonstrating Van der Waals dispersion forces as primary mechanism.',
    keyMetric: 'Van der Waals confirmed across 2 substrate polarities'
  },
  {
    id: 'geim-2003',
    authors: 'Geim, A. K., Dubonos, S. V., Grigorieva, I. V., Novoselov, K. S., Zhukov, A. A., & Shapoval, S. Y.',
    year: 2003,
    title: 'Microfabricated adhesive mimicking gecko foot-hair',
    journal: 'Nature Materials, Vol. 2 (Issue 7), pp. 461–463',
    doiOrUrl: 'https://doi.org/10.1038/nmat917',
    citationText: 'Geim, A. K. et al. (2003). Microfabricated adhesive mimicking gecko foot-hair. Nature Materials, 2(7), 461–463.',
    findingSummary: 'Pioneering synthetic fabrication of polyimide micropillar arrays (2 μm height, 0.5 μm diameter) mimicking gecko setae, proving that synthetic micro-hairs exhibit macroscopic dry adhesion with zero sticky chemical coating.',
    keyMetric: '3 N/cm² synthetic adhesion achieved'
  },
  {
    id: 'arzt-2003',
    authors: 'Arzt, E., Gorb, S., & Spolenak, R.',
    year: 2003,
    title: 'From micro to nano contacts in biological attachment devices',
    journal: 'Proceedings of the National Academy of Sciences (PNAS), Vol. 100 (Issue 19), pp. 10603–10606',
    doiOrUrl: 'https://doi.org/10.1073/pnas.1534701100',
    citationText: 'Arzt, E., Gorb, S., & Spolenak, R. (2003). From micro to nano contacts. PNAS, 100(19), 10603–10606.',
    findingSummary: 'Scaling analysis across climbing species (beetles, flies, spiders, geckos) demonstrating that as organism body mass increases, contact terminal density increases dramatically by contact splitting, maximizing effective perimeter.',
    keyMetric: 'Terminal density scales with body mass'
  },
  {
    id: 'jeong-2009',
    authors: 'Jeong, H. E., Lee, S. H., Kim, P., & Suh, K. Y.',
    year: 2009,
    title: 'Stretched polymer nanohairs by nanodrawing',
    journal: 'Proceedings of the National Academy of Sciences (PNAS), Vol. 106 (Issue 14), pp. 5639–5644',
    doiOrUrl: 'https://doi.org/10.1073/pnas.0900323106',
    citationText: 'Jeong, H. E. et al. (2009). Stretched polymer nanohairs. PNAS, 106(14), 5639–5644.',
    findingSummary: 'Fabrication of high-density elastomeric PDMS and polyurethane micro-hairs demonstrating self-cleaning properties, direction-dependent peel strength, and high cyclic reusability over hundreds of attachment cycles.',
    keyMetric: '>100 detachment cycles sustained'
  },
  {
    id: 'kim-2016',
    authors: 'Kim, D. W., Baik, S., Min, H., Chun, S., Lee, H. J., Kim, K. H., Lee, J. Y., & Pang, C.',
    year: 2016,
    title: 'Highly adaptable dry adhesive patch inspired by gecko and octopus suckers for wearable electronics',
    journal: 'Advanced Functional Materials, Vol. 26 (Issue 48), pp. 8842–8853',
    doiOrUrl: 'https://doi.org/10.1002/adfm.201603887',
    citationText: 'Kim, D. W. et al. (2016). Highly adaptable dry adhesive patch. Adv. Funct. Mater., 26, 8842–8853.',
    findingSummary: 'Integration of flexible biometric sensors onto biomimetic elastomeric dry adhesive patches, reporting reversible skin adhesion without skin irritation or erythema over 72-hour clinical patch tests.',
    keyMetric: '0% skin irritation observed in 72h patch test'
  }
];

export const RD_STAGES: RDStage[] = [
  {
    step: 1,
    phase: 'Discovery',
    title: 'Biological Research & Anatomy Characterization',
    objective: 'Study Tokay gecko toe pad anatomy, seta curvature angles, and spatulate contact mechanics.',
    tasks: [
      'Analyze SEM imaging of Tokay gecko setae (~14,400/mm²) and spatulae',
      'Model 3D elastic deformation under shear vs normal tensile loading',
      'Establish critical detachment peel angle (~30° detachment threshold)'
    ],
    challenges: 'Capturing non-linear biological elasticity in synthetic geometries.',
    status: 'Literature Validated'
  },
  {
    step: 2,
    phase: 'Materials',
    title: 'Polymer Selection & Biocompatibility Assessment',
    objective: 'Select medical-grade flexible elastomer matching human skin modulus with zero skin toxicity.',
    tasks: [
      'Evaluate PDMS (Sylgard 184, 10:1 vs 20:1), polyurethane, and medical silicone',
      'Measure Young’s modulus (~0.8 - 1.5 MPa) to conform with epidermal stratum corneum',
      'Screen materials against ISO 10993 cytotoxicity, sensitization, and intracutaneous reactivity guidelines'
    ],
    challenges: 'Preventing silicone oil/oligomer leaching onto human skin pores over extended wear.',
    status: 'In Silico Modeled'
  },
  {
    step: 3,
    phase: 'Micro-Design',
    title: 'Microstructure Geometry & Mold Architecture',
    objective: 'Design scalable micro-pillar architecture with mushroom-head caps for enhanced suction-free grip.',
    tasks: [
      'Design hexagonal array of micro-pillars (~20 μm diameter, 50 μm height, 30 μm pitch)',
      'Incorporate overhang mushroom caps (~25 μm diameter) to optimize stress distribution along perimeter',
      'Simulate finite element analysis (FEA) of pillar contact under varying skin roughness'
    ],
    challenges: 'Synthetic mold release: demolding delicate mushroom undercuts without tearing elastomeric stalks.',
    status: 'In Silico Modeled'
  },
  {
    step: 4,
    phase: 'Fabrication',
    title: 'Precision Micro-Molding & Soft Lithography',
    objective: 'Establish reproducible microfabrication pipeline using cleanroom soft lithography.',
    tasks: [
      'Fabricate master mold using high-aspect-ratio photolithography (SU-8 photoresist on silicon wafer)',
      'Cast medical PDMS prepolymer, degas under vacuum, and thermal cure at 70°C for 2 hours',
      'Demold microstructured sheets in cleanroom environment and inspect pillar yield via optical profilometry'
    ],
    challenges: 'Uniformity across multi-square-centimeter patches without air void entrapment.',
    status: 'Proposed Architecture'
  },
  {
    step: 5,
    phase: 'Integration',
    title: 'Sensor & Telemetry Layer Integration',
    objective: 'Laminate flexible serpentine PCB and physiological sensing electrodes onto the dry adhesive base.',
    tasks: [
      'Integrate dry biopotential ECG electrodes (silver nanowire or conductive polymer PEDOT:PSS)',
      'Laminate flexible polyimide circuit board with ultra-thin BLE 5.3 telemetry module',
      'Apply breathable polyurethane top encapsulation layer with moisture vapor transmission channels'
    ],
    challenges: 'Maintaining patch flexibility and breathability while protecting electronic components.',
    status: 'Proposed Architecture'
  },
  {
    step: 6,
    phase: 'Bench Testing',
    title: 'Controlled Mechanical Performance Testing',
    objective: 'Quantify shear adhesion, peel force, and cyclic reusability on calibrated artificial skin phantoms.',
    tasks: [
      'Conduct shear pull-off tests on polyurethane skin models (ASTM D3330 standard)',
      'Characterize adhesion across varying normal preloads (0.1 N to 5 N)',
      'Run 100 automated attach-detach cycles to chart degradation curves with and without cleaning protocols'
    ],
    challenges: 'Simulating realistic skin oil and sweat secretions in standardized benchtop rigs.',
    status: 'Future Protocol'
  },
  {
    step: 7,
    phase: 'Safety & Hygiene',
    title: 'Dermatological Safety, Cleaning & Sterilization',
    objective: 'Validate skin tolerability, bacterial bioburden accumulation, and disinfection protocols.',
    tasks: [
      'Evaluate human repeat insult patch test (HRIPT) for erythema, edema, and contact dermatitis',
      'Develop validated cleaning procedure (70% isopropyl alcohol wipe vs mild soapy water wash)',
      'Assess low-temperature ethylene oxide (EtO) sterilization impact on micropillar sharpness'
    ],
    challenges: 'Repeated alcohol sanitization causing micro-crack embrittlement in PDMS over 50+ cycles.',
    status: 'Future Protocol'
  },
  {
    step: 8,
    phase: 'Regulatory',
    title: 'Medical Device Verification & Regulatory Clearance',
    objective: 'Compile design history file (DHF) and prepare regulatory submissions for clinical telemetry.',
    tasks: [
      'Complete FDA 510(k) or De Novo classification documentation for wearable diagnostic accessories',
      'Demonstrate substantial equivalence or safety profile against traditional acrylic medical adhesives',
      'Execute pilot clinical trial with 50 ambulatory hospital patients monitoring ECG signal quality'
    ],
    challenges: 'High regulatory burden for reusable skin-contact devices compared to cheap disposables.',
    status: 'Future Protocol'
  }
];

export const TEACHER_WALKTHROUGH_STEPS: TeacherStep[] = [
  {
    stepNumber: 1,
    title: '1. Introduce the Real-World Problem',
    sectionTarget: 'problem',
    keyTalkingPoint: 'Conventional acrylic medical adhesives cause skin tearing in 1.5M+ patients yearly, leave sticky residue, and generate tons of single-use medical waste.',
    whatToShow: 'Highlight the 5 failure modes: contact dermatitis, epidermal stripping, chemical residue, single-use waste, and sweat failure.',
    conclusionTakeaway: 'The central research question: Can we achieve strong, reversible skin attachment using purely physical microstructures rather than sticky chemical glue?'
  },
  {
    stepNumber: 2,
    title: '2. Introduce the Biological Organism',
    sectionTarget: 'biology',
    keyTalkingPoint: 'Tokay geckos can sprint up vertical glass windows carrying 130 Newtons of adhesive force without any sticky glue, wet mucus, or claws.',
    whatToShow: 'Show the gecko foot anatomy and point out the curved digits and flexible lamellar flaps.',
    conclusionTakeaway: 'Geckos prove that dry, reversible adhesion is a solved problem in evolutionary biology.'
  },
  {
    stepNumber: 3,
    title: '3. Explain the Biology & Multi-Scale Zoom',
    sectionTarget: 'biology',
    keyTalkingPoint: 'Crucial scientific correction: Geckos do NOT use vacuum suction! Adhesion is powered by sub-nanometer Van der Waals intermolecular forces.',
    whatToShow: 'Click through the interactive zoom: Foot (10 mm) → Toe Pad (1 mm) → Setae (100 μm) → Spatulae (200 nm) → Van der Waals (<0.4 nm).',
    conclusionTakeaway: 'By dividing contact into billions of split nano-terminals, geckos achieve intimate proximity with atomic surface contours.'
  },
  {
    stepNumber: 4,
    title: '4. Detail the Physical Science & Mechanics',
    sectionTarget: 'science',
    keyTalkingPoint: 'Adhesion is anisotropic (direction-dependent): High grip along the shear axis (~194 μN/seta), but effortless release when peeled at a ~30° angle.',
    whatToShow: 'Step through the 5-phase adhesion animation: Approach → Molecular Contact → Van der Waals Dipoles → Collective Grip → Angle Peel.',
    conclusionTakeaway: 'Controlled peeling requires almost zero energy, eliminating pain and tissue stripping.'
  },
  {
    stepNumber: 5,
    title: '5. Present the GeckoSkin Patch Architecture',
    sectionTarget: 'solution',
    keyTalkingPoint: 'We translate this biological concept into an engineered 4-layer wearable patch utilizing micro-molded PDMS silicone elastomer.',
    whatToShow: 'Open the exploded layer visualizer: Top PU barrier, Sensor Flex-PCB, PDMS cushion base, and Micropillar adhesive layer.',
    conclusionTakeaway: 'The patch is designed for non-invasive wearable sensors like ECG and continuous skin temperature monitoring.'
  },
  {
    stepNumber: 6,
    title: '6. Live Adhesion Lab: Attach / Detach Simulation',
    sectionTarget: 'lab',
    keyTalkingPoint: 'Demonstrate Experiment A: Watch how micro-pillars seat into skin troughs under gentle normal pressure, engage shear grip, and peel away cleanly.',
    whatToShow: 'Click "Attach Patch", observe micropillar deformation, then click "Peel Detach (30° Angle)".',
    conclusionTakeaway: 'Demonstrates physical reversibility without leaving glue residue.'
  },
  {
    stepNumber: 7,
    title: '7. Live Adhesion Lab: Surface Condition Sensitivity',
    sectionTarget: 'lab',
    keyTalkingPoint: 'Real skin is not dry glass. Switch between Clean/Dry, Damp/Perspiring, Oily/Sebum, and Rough/Hairy conditions.',
    whatToShow: 'Switch between the 4 surface buttons and watch the Contact Efficiency factor (η) adjust from 1.0 down to 0.35.',
    conclusionTakeaway: 'Honest scientific assessment: moisture and sebum are major physical hurdles for dry adhesives requiring breathable substrate engineering.'
  },
  {
    stepNumber: 8,
    title: '8. Live Adhesion Lab: Load & Contact Area Physics',
    sectionTarget: 'lab',
    keyTalkingPoint: 'Explore Experiments C & D: Dynamic calculation of F_adhesion = τ × A_effective × η vs Gravitational Load F_load = m × g.',
    whatToShow: 'Slide the sensor weight from 20g to 180g. Observe the calculated Safety Factor shift from >2.0 (Stable Hold) to <1.0 (Critical Detachment).',
    conclusionTakeaway: 'All mathematical values are clearly labeled as illustrative simulation assumptions, preserving academic data integrity.'
  },
  {
    stepNumber: 9,
    title: '9. Live Adhesion Lab: Reusability Cycles & Cleaning',
    sectionTarget: 'lab',
    keyTalkingPoint: 'Experiment E: Simulate 1 to 100 cycles. Compare uncleaned degradation vs simple routine saline/alcohol cleaning maintenance.',
    whatToShow: 'Move the cycle slider to 50 cycles. Toggle "With Routine Cleaning" to show restored pillar adhesion.',
    conclusionTakeaway: 'Proves potential to eliminate single-use plastic tape waste in chronic patient monitoring.'
  },
  {
    stepNumber: 10,
    title: '10. Implementation Pathway & Concluding Statement',
    sectionTarget: 'implementation',
    keyTalkingPoint: 'Conclude with the 8-stage engineering roadmap from soft lithography to FDA 510(k) medical clearance, citing peer-reviewed literature.',
    whatToShow: 'Review the R&D timeline, the Testing Data Integrity matrix, and the Autumn et al. & Geim et al. citations in References.',
    conclusionTakeaway: 'Read the official project closing statement: "GeckoSkin demonstrates how an evolutionary biological adaptation can inspire non-invasive, reusable medical technology."'
  }
];
