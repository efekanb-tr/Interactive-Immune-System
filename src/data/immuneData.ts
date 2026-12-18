import { OdeParameters, BASELINE_PARAMETERS } from '../model/immuneOdeSolver';

export interface ImmuneCenter {
  id: string;
  number: number;
  nameEn: string;
  fullTitle: string;
  classification:
    | 'Primary Lymphoid Organ'
    | 'Secondary Lymphoid Organ'
    | 'Mucosal-Associated Lymphoid Tissue'
    | 'Systemic Conduit Network';
  anatomicalRegion: string;
  /** 3D position on our normalized human body model (y from -1.8 to +1.8) */
  position3D: [number, number, number];
  /** Camera position when zoomed into this specific organ */
  cameraFocusPos: [number, number, number];
  /** Camera look-at target when zoomed into this specific organ */
  cameraLookAt: [number, number, number];
  /** Exact photo asset path inside /Immune_System/Photos/ */
  photoPath: string;
  keyCellPopulations: string[];
  quantitativeThroughput: string;
  whatItIs: string;
  normalRole: string;
  dangerRole: string;
  howItWorks: string;
  everydayAnalogyTitle: string;
  everydayAnalogy: string;
}

export const IMMUNE_CENTERS: ImmuneCenter[] = [
  {
    id: 'bone-marrow',
    number: 1,
    nameEn: 'Bone Marrow',
    fullTitle: 'Bone Marrow',
    classification: 'Primary Lymphoid Organ',
    anatomicalRegion: 'Pelvis, sternum, ribs, vertebrae, skull, and upper leg/arm bones',
    position3D: [0.22, -0.35, 0.08],
    cameraFocusPos: [0.58, -0.28, 1.15],
    cameraLookAt: [0.18, -0.35, 0.0],
    photoPath: '/Immune_System/Photos/Bone_Marrow.jpg',
    keyCellPopulations: [
      'Blood Stem Cells (Pluripotent HSCs)',
      'Neutrophils, Monocytes & NK Cells',
      'Maturing B Cells & Long-Lived Plasma Cells (LLPCs)',
      'Skull Marrow Reserve Cells',
    ],
    quantitativeThroughput:
      'Produces ~10¹¹ white blood cells/day; plasma cells secrete up to 2,000 antibodies/sec',
    whatItIs:
      'Spongy red tissue inside flat and long bones where all blood and immune cells are born. Specialized channels in the skull bone marrow also connect directly to the protective membranes around the brain.',
    normalRole:
      'Continuously builds new blood cells through hematopoiesis and trains B cells to ignore healthy tissue. It also shelters long-lived plasma cells (LLPCs) that release baseline protective antibodies—mostly IgG (~75% of blood antibodies)—for years.',
    dangerRole:
      'When infection strikes, chemical alarm signals ramp up production of neutrophils and monocytes. At the same time, skull bone marrow detects brain-fluid (CSF) stress signals and dispatches immune cells straight to the meninges.',
    howItWorks:
      'Stem cells divide into innate and adaptive lines. First-line phagocytes detect threat markers (PAMPs/DAMPs) with surface sensors (PRRs) and neutralize microbes using hydrogen peroxide (H₂O₂) and superoxide (O₂⁻), while NK cells eliminate stressed cells that drop their MHC-I identity tags.',
    everydayAnalogyTitle: 'Central Factory & Cranial Rapid-Response Unit',
    everydayAnalogy:
      'Bone marrow acts like a national defense factory and long-term supply depot. While main factories feed the bloodstream highway, a dedicated rooftop station in the skull monitors direct CSF alerts from the brain and deploys guards locally.',
  },
  {
    id: 'thymus',
    number: 2,
    nameEn: 'Thymus',
    fullTitle: 'Thymus',
    classification: 'Primary Lymphoid Organ',
    anatomicalRegion: 'Upper chest, directly behind the breastbone (sternum)',
    position3D: [0.0, 0.88, 0.14],
    cameraFocusPos: [0.0, 0.9, 1.05],
    cameraLookAt: [0.0, 0.86, 0.0],
    photoPath: '/Immune_System/Photos/Thymus.jpg',
    keyCellPopulations: [
      'Developing T Cells (Thymocytes)',
      'Helper T Cells (T_H) & Killer T Cells (T_C)',
      'Thymic Screening Epithelial Cells',
      'Regulatory T Cells (Tregs)',
    ],
    quantitativeThroughput: 'Filters out ~98% of T-cell candidates; only ~2% graduate into service',
    whatItIs:
      'A two-lobed primary immune organ in the upper chest that serves as the training academy for T cells. Its tissue releases local guiding hormones—thymosin, thymopoietin, and thymulin—that direct T-cell maturation.',
    normalRole:
      'Runs an ultra-strict quality-control screen: roughly ~98% of developing T-cell precursors are eliminated, and only ~2% survive to join the body’s ~1 × 10¹² lymphocyte pool (5% in blood, 95% in lymphoid tissues).',
    dangerRole:
      'If self-reactive T cells slip past screening, they can attack healthy organs—leading to autoimmune conditions such as Multiple Sclerosis (MS), Type 1 Diabetes (T1DM), Rheumatoid Arthritis (RA), or Graves’ disease.',
    howItWorks:
      'First, cells are tested to ensure their receptors can read the body’s MHC ID tags (positive selection). Next, any cell that reacts strongly to normal self-proteins is deleted (negative selection). Graduates become MHC-II helper cells (T_H) or MHC-I killer cells (T_C) using perforin/granzyme and Fas signals.',
    everydayAnalogyTitle: 'Strict Quality-Control Academy (2% Pass Rate)',
    everydayAnalogy:
      'Think of the thymus as a high-security academy with a 98% rejection rate. Only the 2% of cadets that prove they can read encrypted ID badges without ever attacking friendly infrastructure are cleared for active duty.',
  },
  {
    id: 'lymph-nodes',
    number: 3,
    nameEn: 'Lymph Nodes',
    fullTitle: 'Lymph Nodes',
    classification: 'Secondary Lymphoid Organ',
    anatomicalRegion: 'Clusters along lymphatic vessels in the neck, armpits, chest, abdomen, and groin',
    position3D: [-0.28, 0.78, 0.08],
    cameraFocusPos: [-0.55, 0.8, 1.05],
    cameraLookAt: [-0.24, 0.78, 0.0],
    photoPath: '/Immune_System/Photos/Lymph_Nodes.jpg',
    keyCellPopulations: [
      'B Cells & High-Output Plasma Cells',
      'Helper (T_H) & Killer (T_C) T Cells',
      'Antigen-Presenting Dendritic Cells',
      'Filtering Macrophages & NK Cells',
    ],
    quantitativeThroughput: '~500–700 checkpoints filtering ~3 L/day of interstitial lymph fluid',
    whatItIs:
      'Small, bean-shaped filter stations wired along the lymphatic drainage network. Inside, separate zones organize B cells, T cells, and scout cells so threats can be inspected efficiently.',
    normalRole:
      'House a large share of the body’s ~1 × 10¹² lymphocytes (95% stationed in tissues) while continuously filtering ~3 L/day of drained fluid for hidden microbes or abnormal cells.',
    dangerRole:
      'During local infection, histamine and inflammatory signals increase fluid swelling (edema), which speeds up drainage into nearby lymph nodes. Matching T and B cells rapidly multiply—making nodes swell—and produce plasma cells secreting up to 2,000 antibodies/sec.',
    howItWorks:
      'Scout cells capture microbes via PAMP/DAMP sensors, break them down using H₂O₂/O₂⁻, and display fragments on MHC-II to activate Helper T cells (T_H). T_H cells then unlock B-cell antibody production and boost Killer T cells (T_C) to eliminate MHC-I infected cells via perforin/granzyme and Fas pathways.',
    everydayAnalogyTitle: 'Regional Security Checkpoints & Command Hubs',
    everydayAnalogy:
      'Lymph nodes work like regional command centers along drainage canals. Local swelling acts like a pressurized flush that delivers captured threat samples faster so defense teams can scale up a targeted response.',
  },
  {
    id: 'spleen',
    number: 4,
    nameEn: 'Spleen',
    fullTitle: 'Spleen',
    classification: 'Secondary Lymphoid Organ',
    anatomicalRegion: 'Upper left abdomen, tucked safely under the lower ribcage',
    position3D: [-0.2, 0.36, 0.06],
    cameraFocusPos: [-0.52, 0.38, 1.05],
    cameraLookAt: [-0.18, 0.36, 0.0],
    photoPath: '/Immune_System/Photos/Spleen.jpg',
    keyCellPopulations: [
      'White Pulp Helper (T_H) & Killer (T_C) T Cells',
      'Marginal Zone & Follicular B Cells',
      'Red Pulp Filtering Macrophages',
      'Splenic NK Cells',
    ],
    quantitativeThroughput: 'Filters ~250–300 mL/min (~5% of total heart output) of arterial blood',
    whatItIs:
      'The largest blood-connected lymphoid organ (~150 g). Its interior splits into two functional units: Red Pulp for mechanical blood cleaning and White Pulp for immune monitoring.',
    normalRole:
      'Red Pulp filters out worn-out red blood cells (over 120 days old), recycles iron, and clears bloodborne debris. Meanwhile, White Pulp continuously scans circulating blood for invading pathogens.',
    dangerRole:
      'When bacteria or viruses enter the bloodstream, the White Pulp launches fast adaptive antibody and T-cell responses directly against bloodborne invaders before they can spread to vital organs.',
    howItWorks:
      'Blood flows past White Pulp T- and B-cell zones before passing through narrow Red Pulp slits. Rigid, aged red blood cells get trapped and cleared by macrophages (using H₂O₂/O₂⁻), while bloodborne antigens trigger MHC-II → T_H and MHC-I → T_C activation.',
    everydayAnalogyTitle: 'Dual-Core Blood Recycling & Defense Plant',
    everydayAnalogy:
      'Built directly across the main arterial highway, the spleen combines a recycling plant (Red Pulp removing worn-out vehicles and debris) with a rapid-response defense hub (White Pulp intercepting highway intruders).',
  },
  {
    id: 'tonsils',
    number: 5,
    nameEn: 'Tonsils & Adenoids',
    fullTitle: 'Tonsils & Adenoids',
    classification: 'Mucosal-Associated Lymphoid Tissue',
    anatomicalRegion: 'Ring of lymphoid tissue guarding the back of the mouth and nasal passages',
    position3D: [0.0, 1.32, 0.13],
    cameraFocusPos: [0.0, 1.34, 0.98],
    cameraLookAt: [0.0, 1.32, 0.0],
    photoPath: '/Immune_System/Photos/Tonsils_Adenoids.jpg',
    keyCellPopulations: [
      'Antigen-Sampling Crypt Surface Cells',
      'Antibody-Producing B Cells (IgA & IgG)',
      'Helper (T_H) & Killer (T_C) T Cells',
      'Resident Macrophages & NK Cells',
    ],
    quantitativeThroughput: '10–30 deep sampling folds (crypts) per tonsil (~300 cm² surface area)',
    whatItIs:
      'A protective ring of immune tissue positioned around the airway and throat entrance. Deep surface folds (crypts) trap tiny samples of inhaled air and swallowed particles for early inspection.',
    normalRole:
      'Continuously samples airborne and dietary microbes entering the nose and mouth, training B and T cells to build local mucosal protection (IgA) and lasting systemic memory.',
    dangerRole:
      'During respiratory or throat infections, resident cells trigger rapid local defense—deploying neutrophil H₂O₂/O₂⁻ bursts, MHC-II → T_H antibody production, and MHC-I → T_C / NK clearance of virus-infected cells.',
    howItWorks:
      'Specialized surface cells pull trapped microbes from the tonsil crypts into underlying immune zones. There, scout cells activate T_H and B cells (ramping antibody output up to 2,000/sec), while NK cells remove infected cells with low MHC-I.',
    everydayAnalogyTitle: 'Port-of-Entry Customs Scanner',
    everydayAnalogy:
      'Tonsils and adenoids act like customs inspection scanners placed right at the main terminal gates (nose and mouth), sampling incoming traffic early so security forces know what is arriving.',
  },
  {
    id: 'malt-peyer',
    number: 6,
    nameEn: 'MALT / GALT',
    fullTitle: "MALT / GALT & Peyer's Patches",
    classification: 'Mucosal-Associated Lymphoid Tissue',
    anatomicalRegion: 'Lining of the digestive tract (GALT / intestinal Peyer’s patches) and airways',
    position3D: [0.06, 0.08, 0.14],
    cameraFocusPos: [0.08, 0.1, 1.05],
    cameraLookAt: [0.04, 0.08, 0.0],
    photoPath: '/Immune_System/Photos/MALT_GALT.jpg',
    keyCellPopulations: [
      'Microfold (M) Sampling Cells',
      'IgA-Secreting Mucosal Plasma Cells',
      'Dendritic Cells, T_H Cells & Regulatory T Cells',
      'Killer T_C Cells, NK Cells & Gut Neurons',
    ],
    quantitativeThroughput:
      'GALT is the largest lymphoid organ by surface area (~300 m²), holding >70% of all lymphocytes',
    whatItIs:
      'Immune tissue woven into the body’s moist inner linings—led by Gut-Associated Lymphoid Tissue (GALT) and intestinal Peyer’s patches. By surface area (~300 m²), GALT is the largest lymphoid organ in the human body.',
    normalRole:
      'Balances peaceful tolerance toward food and helpful gut microbes (using regulatory T cells and gentle secretory IgA antibodies) while communicating directly with the brain’s insular cortex along the brain–gut axis.',
    dangerRole:
      'When harmful microbes breach the gut lining, pattern sensors switch local cells into defense mode—deploying H₂O₂/O₂⁻ killing, MHC-II → T_H antibody surges, and MHC-I / NK elimination of infected lining cells.',
    howItWorks:
      'M cells ferry tiny samples across the gut wall to waiting scout cells, which instruct T_H and B cells to release protective IgA. Nerve pathways simultaneously link gut immune activity with the brain’s insular cortex.',
    everydayAnalogyTitle: 'Massive Border Port with a Direct Brain Hotline',
    everydayAnalogy:
      'GALT is the body’s largest shipping port (~300 m²), peacefully clearing friendly food and microbiome cargo while keeping a direct fiber-optic line to the brain’s insular cortex to coordinate defense.',
  },
  {
    id: 'circulatory-lymphatic',
    number: 7,
    nameEn: 'Circulatory & Lymphatic Network',
    fullTitle: 'Circulatory & Lymphatic Network',
    classification: 'Systemic Conduit Network',
    anatomicalRegion: 'Body-wide blood vessels, one-way lymphatic capillaries, and the thoracic duct',
    position3D: [0.22, 0.52, 0.08],
    cameraFocusPos: [0.48, 0.52, 1.18],
    cameraLookAt: [0.14, 0.5, 0.0],
    photoPath: '/Immune_System/Photos/Circulatory_Lymphatic_Network.jpg',
    keyCellPopulations: [
      'Lymphatic Capillaries with One-Way Endothelial Flaps',
      'Circulating White Blood Cells (~7,000/µL)',
      'Neutrophils (50–70%), Lymphocytes (20–35%), Monocytes (1–6%)',
      'Plasma IgG (~75% of Blood Antibodies)',
    ],
    quantitativeThroughput: 'Recovers ~15% (~3 L/day) of capillary fluid via one-way flaps',
    whatItIs:
      'The dual transport network connecting every tissue to immune centers. Blood circulates ~7,000 white blood cells/µL and antibodies, while lymphatic vessels built with overlapping one-way flaps drain excess tissue fluid back to the bloodstream.',
    normalRole:
      'Recovers ~15% (~3 L/day) of fluid filtered out of capillaries via one-way endothelial flaps, preventing swelling while moving the ~1 × 10¹² lymphocyte pool between blood (5%) and lymphoid organs (95%).',
    dangerRole:
      'During infection, histamine and inflammatory signals increase vessel leakage and tissue swelling (edema). That rising fluid pressure pulls the one-way lymphatic flaps wider open—accelerating delivery of microbes and scout cells to lymph nodes.',
    howItWorks:
      'Higher tissue pressure swings overlapping lymphatic flaps inward so fluid and antigens enter, while internal one-way valves keep lymph moving strictly toward lymph nodes. Meanwhile, white blood cells exit blood vessels at the injury site to neutralize threats.',
    everydayAnalogyTitle: 'Express Highway & Pressure-Activated Storm Drains',
    everydayAnalogy:
      'Blood vessels act like an express highway carrying ~7,000 patrol units per microliter, while lymphatics are one-way storm drains whose flap valves swing wider during inflammatory flooding to rush threat samples to the nearest checkpoint.',
  },
];

export interface ExperimentalScenario {
  id: string;
  number: number;
  title: string;
  badgeLabel:
    | 'Baseline Physiological'
    | 'Pathological Deficit'
    | 'Pathological Instability'
    | 'Physiological Perturbation';
  parameters: Required<OdeParameters>;
  initialConditionsSummary: string;
  manipulatedVariablesSummary: string;
  expectedPhysiologicalResponse: string;
  underlyingMechanism: string;
  clinicalTranslationNote?: string;
}

export const EXPERIMENTAL_SCENARIOS: ExperimentalScenario[] = [
  {
    id: 'baseline',
    number: 1,
    title: 'Normal Acute Infection & Recovery (Baseline)',
    badgeLabel: 'Baseline Physiological',
    parameters: { ...BASELINE_PARAMETERS },
    initialConditionsSummary:
      'Standard initial threat P(0) = 15.0 CFU-eq/mL with normal resting innate surveillance I(0) = 0.10 and naive adaptive baseline A(0) = 0.04.',
    manipulatedVariablesSummary:
      'r_p = 0.18 h⁻¹, k_inn = 0.18 mL/(unit·h), k_adap = 0.12 h⁻¹, u_reg = 0.60 (illustrative educational parameters reproducing normal timescales).',
    expectedPhysiologicalResponse:
      'Innate cells engage within hours to slow pathogen growth; adaptive cells expand over days to clear the infection (P(t) < 1.0) cleanly with minimal tissue stress.',
    underlyingMechanism:
      'Threat sensors trigger fast phagocyte H₂O₂/O₂⁻ killing and edema-accelerated lymph drainage to nodes. MHC-II → T_H activation ramps up antibodies (up to 2,000/sec) and T_C clearance, while regulatory T cells, IL-10, TGF-β, and omega-3 pro-resolving lipids restore baseline.',
    clinicalTranslationNote:
      'Captures the normal three-phase timeline: fast innate response (hours), targeted primary adaptive response (days), and active anti-inflammatory resolution.',
  },
  {
    id: 'immunodeficiency',
    number: 2,
    title: 'Immunodeficiency / Suppressed Response',
    badgeLabel: 'Pathological Deficit',
    parameters: {
      r_p: 0.22,
      k_inn: 0.07,
      k_adap: 0.03,
      u_reg: 0.65,
      P0: 15.0,
      A0: 0.04,
    },
    initialConditionsSummary:
      'Same starting infection P(0) = 15.0 CFU-eq/mL entering a host with weakened first-line killing and blunted adaptive activation.',
    manipulatedVariablesSummary:
      'Innate clearance cut by 61% (k_inn = 0.07), adaptive gain cut by 75% (k_adap = 0.03 h⁻¹), slightly faster pathogen growth (r_p = 0.22 h⁻¹).',
    expectedPhysiologicalResponse:
      'Pathogen load escapes early control and climbs toward the tissue ceiling without clearing within 168 hours (Chronic-Uncontrolled regime).',
    underlyingMechanism:
      'Total immune clearance stays below the pathogen growth rate (k_inn·I(t) + k_kill,A·A(t) < r_p), causing persistent infection—similar to severe immunodeficiency or broad systemic immunosuppressants.',
    clinicalTranslationNote:
      "Transplant Engineering Contrast (King's College London Protocol): Broad systemic immunosuppressants lower k_inn and k_adap globally, raising infection risk. Targeted donor-specific Regulatory T-cell (Treg) therapy selectively protects the transplant while keeping general antiviral defense intact.",
  },
  {
    id: 'cytokine-storm',
    number: 3,
    title: 'Hyper-Inflammatory Response (Cytokine Storm)',
    badgeLabel: 'Pathological Instability',
    parameters: {
      r_p: 0.22,
      k_inn: 0.22,
      k_adap: 0.14,
      u_reg: 0.12,
      P0: 15.0,
      A0: 0.04,
    },
    initialConditionsSummary:
      'P(0) = 15.0 CFU-eq/mL in a host with strong immune firepower but a broken anti-inflammatory brake.',
    manipulatedVariablesSummary:
      'Anti-inflammatory brake cut by 80% (u_reg = 0.12 vs. 0.60 baseline), paired with brisk innate recruitment (k_inn = 0.22) and growth (r_p = 0.22 h⁻¹).',
    expectedPhysiologicalResponse:
      'The pathogen is cleared, but unbraked positive feedback drives cytokines C(t) above 200 pg/mL-eq and pushes Tissue Damage D(t) into the critical Hyper-Inflammatory zone.',
    underlyingMechanism:
      'Without enough negative feedback (regulatory T cells, IL-10, TGF-β, cortisol, and omega-3 pro-resolving lipids), self-amplifying cytokines and H₂O₂/O₂⁻ bursts injure healthy tissue even after the threat is gone.',
    clinicalTranslationNote:
      'Shows from a control-systems view why shutting inflammation down is an active feedback process—not just passive decay.',
  },
  {
    id: 'vaccinated-primed',
    number: 4,
    title: 'Primed / Vaccinated Rapid Response',
    badgeLabel: 'Physiological Perturbation',
    parameters: {
      r_p: 0.18,
      k_inn: 0.21,
      k_adap: 0.27,
      u_reg: 0.68,
      P0: 15.0,
      A0: 0.55,
    },
    initialConditionsSummary:
      'Same live threat P(0) = 15.0 CFU-eq/mL facing a previously immunized host with ready-made memory cells and baseline antibodies (A(0) = 0.55 vs. 0.04 naive).',
    manipulatedVariablesSummary:
      'Initial adaptive memory A(0) raised 13.7× (0.55), adaptive gain boosted (k_adap = 0.27 h⁻¹), antibody-assisted innate killing (k_inn = 0.21), balanced brake (u_reg = 0.68).',
    expectedPhysiologicalResponse:
      'Secondary adaptive immunity intercepts the microbe before it can surge—cutting Peak Pathogen Load by >70%, clearing in under 42 hours, and keeping cytokines and tissue damage low.',
    underlyingMechanism:
      'Baseline IgG antibodies (~75% of plasma pool, from bone-marrow LLPCs) tag microbes immediately while memory B and T cells skip the multi-day naive delay and rapidly scale up antibody output (up to 2,000/sec).',
    clinicalTranslationNote:
      'Capsid-Based Vaccine Principle (e.g., HPV Vaccine): Uses empty viral capsid protein shells containing zero viral DNA. This trains immune memory (raising A(0) and k_adap) with zero risk of viral replication (r_p = 0 during vaccination).',
  },
];

export interface AssessmentQuestion {
  id: string;
  number: number;
  category:
    | 'Parameter Prediction'
    | 'Graph & Phase Interpretation'
    | 'Feedback Control & Stability'
    | 'Anatomical-Mathematical Coupling'
    | 'Biomaterials & Foreign Body Reaction';
  title: string;
  scenarioPrompt: string;
  options: {
    id: 'A' | 'B' | 'C' | 'D';
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  engineeringTakeaway: string;
}

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1-threshold-bifurcation',
    number: 1,
    category: 'Feedback Control & Stability',
    title: 'Early Clearance Threshold & Growth Rate Sign Flip',
    scenarioPrompt:
      'Near the start of an infection (P(t) ≪ K_p), pathogen growth follows dP/dt ≈ [r_p − k_inn·I(0) − k_kill,A·A(0)]·P(t). Predict what happens in a naive host (I(0) = 0.10, A(0) = 0.04) when r_p = 0.25 h⁻¹, k_inn = 0.15 mL/(unit·h), and k_kill,A = 0.28 mL/(unit·h):',
    options: [
      {
        id: 'A',
        label:
          'Pathogen load drops immediately from t = 0 because both immune clearance terms are positive.',
        isCorrect: false,
        feedback:
          'Incorrect. At t = 0, initial clearance is k_inn·I(0) + k_kill,A·A(0) = 0.015 + 0.0112 = 0.0262 h⁻¹, which is much smaller than r_p = 0.25 h⁻¹. So dP/dt starts positive.',
      },
      {
        id: 'B',
        label:
          'dP/dt starts positive (+0.2238·P(t) h⁻¹), so pathogen load rises until recruited I(t) and expanding A(t) push total clearance above r_p.',
        isCorrect: true,
        feedback:
          'Correct! At t = 0, the net growth rate is λ(0) = 0.25 − 0.0262 = +0.2238 h⁻¹ > 0. Pathogen load grows until rising I(t) and A(t) flip dP/dt negative at the peak.',
      },
      {
        id: 'C',
        label: 'The system jumps straight into chaotic oscillations at t = 0.',
        isCorrect: false,
        feedback:
          'Incorrect. λ(0) = +0.2238 h⁻¹ is a real positive rate causing smooth exponential growth until immune feedback catches up.',
      },
      {
        id: 'D',
        label:
          'The regulatory brake u_reg directly kills the pathogen in the dP/dt equation.',
        isCorrect: false,
        feedback:
          'Incorrect. u_reg acts as an anti-inflammatory controller on cytokines C(t) and innate damping I(t)—it does not directly kill pathogens.',
      },
    ],
    engineeringTakeaway:
      'Resting immune surveillance is often weaker than a fast-dividing microbe. Clearance relies on closed-loop feedback: rising P(t) recruits I(t) and A(t) until clearance exceeds r_p.',
  },
  {
    id: 'q2-regulatory-brake',
    number: 2,
    category: 'Parameter Prediction',
    title: 'Lowering the Anti-Inflammatory Brake (u_reg)',
    scenarioPrompt:
      'Holding r_p = 0.20 h⁻¹, k_inn = 0.20 mL/(unit·h), and k_adap = 0.14 h⁻¹ fixed, suppose you lower u_reg from 0.65 down to 0.12 (weakening regulatory T cells, IL-10, cortisol, and pro-resolving lipids). How do P(t), C(t), and D(t) change?',
    options: [
      {
        id: 'A',
        label:
          'Pathogen clearance fails completely and cytokine levels C(t) drop to zero.',
        isCorrect: false,
        feedback:
          'Incorrect. Lowering u_reg removes braking on innate cells and cytokines, so I(t) and C(t) surge upward rather than dropping.',
      },
      {
        id: 'B',
        label:
          'Pathogen P(t) still clears effectively, but unbraked cytokine feedback sends C(t) and Tissue Damage D(t) sharply higher.',
        isCorrect: true,
        feedback:
          'Correct! In dC/dt, positive cytokine feedback is damped by (1 + η_reg·u_reg²) and clearance scales with u_reg. Cutting u_reg to 0.12 unleashes a cytokine storm and slows tissue repair, causing high collateral damage D(t) despite clearing P(t).',
      },
      {
        id: 'C',
        label:
          'Both Peak Cytokine Level C(t) and Tissue Damage D(t) decrease along with u_reg.',
        isCorrect: false,
        feedback:
          'Incorrect. Because u_reg acts as a negative-feedback brake, lowering it amplifies C(t) and D(t).',
      },
      {
        id: 'D',
        label: 'Only P(0) changes; all curves after t = 0 stay identical.',
        isCorrect: false,
        feedback:
          'Incorrect. u_reg actively governs dI/dt, dC/dt, and dD/dt across the entire 168-hour simulation.',
      },
    ],
    engineeringTakeaway:
      'High-gain control systems face a trade-off between fast disturbance rejection (pathogen killing) and collateral damage to the plant (host tissue). Negative feedback (u_reg) keeps the loop stable.',
  },
  {
    id: 'q3-thymic-selection-autoimmunity',
    number: 3,
    category: 'Anatomical-Mathematical Coupling',
    title: 'Thymic Screening (~2% Survival) & Autoimmune Risk',
    scenarioPrompt:
      'In the Thymus (guided by thymosin, thymopoietin, and thymulin), ~98% of T-cell candidates are eliminated and only ~2% enter the ~1 × 10¹² lymphocyte pool. Why is this 98% filter required, and what happens if self-reactive cells escape?',
    options: [
      {
        id: 'A',
        label:
          'Random receptor assembly produces many T cells that either cannot read self-MHC tags or bind too tightly to healthy self-proteins; if self-reactive clones escape, they attack host tissues—driving autoimmune diseases like Multiple Sclerosis (MS), Type 1 Diabetes (T1DM), Rheumatoid Arthritis (RA), and Graves’ disease.',
        isCorrect: true,
        feedback:
          'Correct! Because T-cell receptors are built randomly, ~98% fail either positive selection (reading MHC) or negative selection (ignoring self-proteins). Deleting self-reactive cells prevents attacks on myelin (MS), pancreas cells (T1DM), joints (RA), or the thyroid (Graves’ disease).',
      },
      {
        id: 'B',
        label:
          'The 98% drop happens because thymocytes are worn-out red blood cells filtered by the spleen.',
        isCorrect: false,
        feedback:
          'Incorrect. Thymocytes are developing T cells in the thymus; worn-out red blood cells are filtered by the spleen’s red pulp.',
      },
      {
        id: 'C',
        label:
          'Thymic screening deletes B cells that fail to produce 2,000 antibodies per second.',
        isCorrect: false,
        feedback:
          'Incorrect. B cells mature in the bone marrow, while the thymus screens T cells.',
      },
      {
        id: 'D',
        label:
          'Only 2% survive because one-way lymphatic flaps block 98% of capillary fluid.',
        isCorrect: false,
        feedback:
          'Incorrect. Lymphatic flaps recover ~15% (~3 L/day) of capillary fluid; thymic screening is a cellular receptor-affinity check.',
      },
    ],
    engineeringTakeaway:
      'Any adaptive detector built from random templates needs strict pre-deployment filtering (98% rejection) to avoid catastrophic false positives against the system itself (autoimmunity).',
  },
  {
    id: 'q4-graph-interpretation-lag',
    number: 4,
    category: 'Graph & Phase Interpretation',
    title: 'Why Adaptive Immunity A(t) Lags Behind Innate Immunity I(t)',
    scenarioPrompt:
      'In the Baseline simulation, Innate Activity I(t) rises sharply within 6–24 hours, while Adaptive Activity A(t) stays low for 36–48 hours before surging over days. What explains this time lag both biologically and in the equations?',
    options: [
      {
        id: 'A',
        label: 'The RK4 solver pauses integrating dA/dt during the first 48 hours.',
        isCorrect: false,
        feedback:
          'Incorrect. The RK4 solver updates all 5 equations together at every 0.25-hour step starting at t = 0.',
      },
      {
        id: 'B',
        label:
          'Innate cells are already patrolling (~7,000 white blood cells/µL) and activate immediately via PAMP/DAMP sensors, whereas matching naive T/B cells start from a tiny pool A(0) and require lymph transport, MHC-II → T_H signaling, and multi-day cell division (1 + 1.45·A(t)).',
        isCorrect: true,
        feedback:
          'Correct! Mathematically, dI/dt responds immediately to P(t)/(P(t)+K_half,P) within hours, while dA/dt starts at A(0) = 0.04 and depends on upstream presentation P(t)·I(t)/(P(t)+K_half,A) plus self-amplifying clonal growth (1 + 1.45·A(t)).',
      },
      {
        id: 'C',
        label: 'Adaptive cells only begin dividing after pathogen load P(t) drops to zero.',
        isCorrect: false,
        feedback:
          'Incorrect. Once P(t) reaches zero, the driving term P(t)/(P(t) + K_half,A) vanishes and adaptive expansion stops.',
      },
      {
        id: 'D',
        label: 'Cytokines C(t) completely block T- and B-cell division until hour 100.',
        isCorrect: false,
        feedback:
          'Incorrect. Cytokines help coordinate and promote lymphocyte activation rather than blocking it.',
      },
    ],
    engineeringTakeaway:
      'The immune system works like a two-stage cascade controller: a fast, broad proportional loop (Innate, hours) holds the disturbance bounded while a slower, high-gain adaptive loop (days) builds targeted clearance.',
  },
  {
    id: 'q5-vaccine-perturbation',
    number: 5,
    category: 'Parameter Prediction',
    title: 'How Capsid-Based Vaccination Lowers Cytokine Spikes (Scenario 4)',
    scenarioPrompt:
      'Compare Scenario 4 (Primed / Vaccinated, such as a DNA-free HPV capsid vaccine raising A(0) = 0.55 and k_adap = 0.27 h⁻¹) with Scenario 1 (Naive Baseline, A(0) = 0.04). Why does Peak Cytokine Level C_max drop so sharply when the live pathogen arrives?',
    options: [
      {
        id: 'A',
        label:
          'Capsid vaccines shut down bone marrow production of macrophages and neutrophils.',
        isCorrect: false,
        feedback:
          'Incorrect. Vaccination keeps innate defense fully active and even improves it through antibody tagging.',
      },
      {
        id: 'B',
        label:
          'Pre-existing bone-marrow antibodies and memory cells A(0) clear P(t) quickly before it can heavily stimulate innate threat sensors, cutting short cytokine buildup.',
        isCorrect: true,
        feedback:
          'Correct! Cytokine production in dC/dt is driven by I(t)·[P(t)/(P(t) + K_half,P)]. Rapid clearance of P(t) collapses that trigger early, keeping C(t) and tissue stress D(t) very low.',
      },
      {
        id: 'C',
        label: 'Scenario 4 sets the incoming pathogen dose P(0) to zero.',
        isCorrect: false,
        feedback:
          'Incorrect. Both Baseline and Vaccinated scenarios test the exact same incoming dose P(0) = 15.0 CFU-eq/mL.',
      },
      {
        id: 'D',
        label: 'Antibodies directly destroy host cytokine molecules in the blood.',
        isCorrect: false,
        feedback:
          'Incorrect. Antibodies neutralize the pathogen P(t), removing the upstream trigger for cytokine release.',
      },
    ],
    engineeringTakeaway:
      'Capsid vaccines train the high-gain adaptive controller offline (raising A(0) and k_adap with zero replication risk), allowing fast threat rejection with minimal inflammatory wear on the body.',
  },
  {
    id: 'q6-fbr-biomechanical-loop',
    number: 6,
    category: 'Biomaterials & Foreign Body Reaction',
    title: 'Foreign Body Reaction (FBR) Design Loop: PP vs. Inert PVDF Mesh',
    scenarioPrompt:
      'Follow the FBR Biomechanical Design Loop: Polymer Selection → Protein Adsorption (T = 0.005 s) → Macrophage Activation (min–hrs) → Fibroblast Capsule Thickness (days–weeks) → Final Structural Flexibility. Why does Polypropylene (PP) mesh stiffen more than inert PVDF mesh (150 ± 5 µm pores)?',
    options: [
      {
        id: 'A',
        label:
          'Within T = 0.005 s, blood proteins coat and unfold on reactive PP surfaces, triggering chronic macrophage activation (min–hrs) and thick fibroblast collagen buildup (days–weeks) that bridges across pores (cicatricial bridging)—whereas inert PVDF minimizes protein unfolding and macrophage activation, keeping the capsule thin and flexible.',
        isCorrect: true,
        feedback:
          'Correct! Cells interact with the protein layer adsorbed in the first 5 milliseconds (T = 0.005 s). Reactive PP unfolds those proteins, driving chronic macrophage activity and overlapping scar capsules across pores, while inert PVDF with 150 ± 5 µm pores preserves compliance.',
      },
      {
        id: 'B',
        label: 'Polypropylene meshes dissolve completely in 0.005 seconds.',
        isCorrect: false,
        feedback:
          'Incorrect. T = 0.005 s is the timescale of blood protein adsorption, not polymer dissolution. PP stiffens because of thick scar encapsulation.',
      },
      {
        id: 'C',
        label:
          'Inert PVDF is designed to maximize macrophage H₂O₂ bursts to harden surrounding muscle.',
        isCorrect: false,
        feedback:
          'Incorrect. Inert PVDF is chosen specifically to minimize macrophage activation and prevent rigid fibrotic capsules.',
      },
      {
        id: 'D',
        label:
          'Fibroblast scar capsules form at T = 0.005 s before any proteins or macrophages reach the implant.',
        isCorrect: false,
        feedback:
          'Incorrect. FBR unfolds in a strict sequence across timescales: Protein Adsorption (0.005 s) → Macrophage Activation (min–hrs) → Fibroblast Capsule (days–weeks) → Final Flexibility.',
      },
    ],
    engineeringTakeaway:
      'Implant flexibility is controlled by a multi-timescale chemo-mechanical chain: millisecond surface protein adsorption sets hour-scale macrophage activation and week-scale scar thickness.',
  },
];

export interface AcademicReference {
  id: string;
  authors: string;
  title: string;
  publisherOrJournal: string;
  doiOrUrl?: string;
  scopeNote: string;
}

export const ACADEMIC_REFERENCES: AcademicReference[] = [
  {
    id: 'robbins-cotran',
    authors: 'Kumar, V., Abbas, A. K., & Aster, J. C.',
    title: 'Robbins & Cotran Pathologic Basis of Disease.',
    publisherOrJournal: 'Elsevier.',
    scopeNote:
      'Core pathology reference for acute and chronic inflammation, PAMP/DAMP–PRR signaling, phagocyte H₂O₂/O₂⁻ killing, and foreign body reactions.',
  },
  {
    id: 'robbins-basic',
    authors: 'Kumar, V., Abbas, A. K., & Aster, J. C.',
    title: 'Robbins Basic Pathology.',
    publisherOrJournal: 'Elsevier.',
    scopeNote:
      'Reference covering innate vs. adaptive tissue responses, MHC-I/MHC-II signaling, autoimmune conditions (MS, T1DM, RA, Graves), and tissue fibrosis.',
  },
  {
    id: 'medical-pathology-compendium',
    authors: 'Clinical Pathology Review Compendium (TUSMER).',
    title: 'Medical Pathology & Lymphoid Histopathology Reference Compendium.',
    publisherOrJournal: 'Clinical Medical Education Series.',
    scopeNote:
      'Structured pathology review used for lymphoid organ structure, germinal center activity, and inflammatory mediators.',
  },
  {
    id: 'silverthorn-ch24',
    authors: 'Silverthorn, D. U.',
    title:
      '"Chapter 24: The Immune System", in Human Physiology: An Integrated Approach, pp. 755–782.',
    publisherOrJournal: 'Pearson / Mastering A&P.',
    scopeNote:
      'Primary physiology reference for baseline white blood cell counts (~7,000/µL), lymphocyte pool (~1 × 10¹² cells; 5% blood, 95% lymphoid tissue), thymic hormones (thymosin, thymopoietin, thymulin), plasma cell output (2,000 antibodies/sec; IgG ~75%), and system crosstalk.',
  },
  {
    id: 'kwon-2022',
    authors: 'Kwon, D. (2022).',
    title: '"Guardians of the Brain."',
    publisherOrJournal: 'Nature, 606, 22–25.',
    scopeNote:
      'Neuro-immunology reference detailing skull bone marrow channels responding to CSF signals and the insular cortex brain–gut axis.',
  },
  {
    id: 'van-wijk-2022',
    authors: 'van Wijk, F., de Bruin, M., Leavis, H., & Nierkens, S. (2022).',
    title: '"Immune-Mediated Inflammatory Diseases."',
    publisherOrJournal: 'Springer Nature Limited / Nature.',
    doiOrUrl: 'https://doi.org/10.1038/s41467-022-30891-7',
    scopeNote:
      'Reference on immune-mediated inflammation, regulatory T-cell balance, and dysregulated cytokine amplification.',
  },
  {
    id: 'ward-2008',
    authors: 'Ward, W. K. (2008).',
    title: 'Foreign Body Reaction reference cited in "Engineering the Immune-Implant Interface."',
    publisherOrJournal: 'Journal of Diabetes Science and Technology.',
    doiOrUrl: 'https://doi.org/10.1177/193229680800200504',
    scopeNote:
      'Foundational analysis of the Foreign Body Reaction (FBR), protein adsorption, macrophage fusion, and fibrotic implant encapsulation.',
  },
  {
    id: 'klink-2011',
    authors: 'Klink, C. D., et al. (2011).',
    title: 'Biomaterial mesh integration reference.',
    publisherOrJournal: 'Journal of Investigative Surgery.',
    doiOrUrl: 'https://doi.org/10.3109/08941939.2011.589883',
    scopeNote:
      'Comparative study contrasting Polypropylene (PP) chronic macrophage activation and cicatricial bridging against inert PVDF mesh compliance.',
  },
  {
    id: 'balabiyev-2021',
    authors: 'Balabiyev, A., et al. (2021).',
    title: 'Biomaterials / Foreign Body Reaction reference.',
    publisherOrJournal: 'Biomaterials.',
    doiOrUrl: 'https://doi.org/10.1016/j.biomaterials.2021.121087',
    scopeNote:
      'Quantitative study of protein adsorption, macrophage activation intensity, and capsule mechanics at the immune-implant interface.',
  },
  {
    id: 'course-educational-media',
    authors: 'Educational Media & Course Materials.',
    title:
      'Alila Medical Media ("The Immune System Overview", "Inflammatory Response", "The Lymphatic System Overview", YouTube); Endotech AS ("Foreign Body Reaction", YouTube); Medical Research Council / King\'s College London ("Preserving Disease Resistance After a Transplant", YouTube); Course Lecture Slides ("Lesson 1: The Immune System"; "The Immune System", 24/11/14; "The Foreign Body Reaction: Engineering the Immune-Implant Interface").',
    publisherOrJournal: 'Physiology for Engineers Course Curriculum & Multimedia Repository.',
    scopeNote:
      'Course slides and videos detailing the FBR Biomechanical Design Loop (T = 0.005 s protein adsorption → macrophage activation → fibroblast capsule thickness → structural flexibility), mesh specs (150 ± 5 µm pores, ≥ 50 MPa longitudinal / ≥ 30 MPa transverse tensile strength, 0.45 mm thickness, 80 µm filament), and donor-specific Treg transplant tolerance.',
  },
];
