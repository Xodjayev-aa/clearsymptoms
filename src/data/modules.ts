import type { SymptomModule } from '../types';

export const CATEGORIES = [
  'All topics',
  'Body signals & pain',
  'First-aid myths',
  'Infections & medicines',
  'Everyday comfort',
] as const;

export const SYSTEM_CATEGORIES: { id: string; label: string; icon: string; blurb: string }[] = [
  { id: 'Neurological', label: 'Neurological', icon: 'Brain', blurb: 'Brain, nerves & sleep signals' },
  { id: 'Cardio & Chest', label: 'Cardio & Chest', icon: 'HeartPulse', blurb: 'Heart, chest & breathing' },
  { id: 'First Aid & Myths', label: 'First Aid & Myths', icon: 'Bandage', blurb: 'What to do in the first minutes' },
  { id: 'General & Fatigue', label: 'General & Fatigue', icon: 'Zap', blurb: 'Whole-body & energy symptoms' },
  { id: 'Infectious & ENT', label: 'Infectious & ENT', icon: 'Virus', blurb: 'Infections, throat, ear & urine' },
];

export const BODY_REGIONS: { id: string; label: string; icon: string; blurb: string }[] = [
  { id: 'Head & Neuro', label: 'Head & Neuro', icon: 'Brain', blurb: 'Headache, dizziness, throat, teeth' },
  { id: 'Chest & Breathing', label: 'Chest & Breathing', icon: 'Wind', blurb: 'Chest pain, cough, allergies' },
  { id: 'Digestive', label: 'Digestive', icon: 'Salad', blurb: 'Gut, heartburn, pelvic & urinary' },
  { id: 'Skin & First Aid', label: 'Skin & First Aid', icon: 'Bandage', blurb: 'Burns, rashes, nosebleeds' },
  { id: 'Whole Body', label: 'Whole Body', icon: 'Sparkles', blurb: 'Fever, fatigue, joints, back' },
];

export const MODULES: SymptomModule[] = [
  {
    id: 'dizziness',
    title: 'Unexplained dizziness or lightheadedness',
    shortTitle: 'Dizziness',
    category: 'Body signals & pain',
    systemCategory: 'Neurological',
    bodyRegion: 'Head & Neuro',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Feeling faint, unsteady, or like the room is spinning. Often minor — but new or worsening dizziness should be checked by a doctor.',
    icon: 'Orbit',
    patientSummary:
      'Feeling lightheaded when you stand, the room spinning, or unsteady walking can have many everyday causes — standing up too fast, dehydration, low blood sugar, missed meals, poor sleep, or a side effect of medicine. It is often brief and settles with rest, fluids, and sitting down. New, repeated, or worsening dizziness deserves a doctor visit because ear, blood-pressure, heart, and nerve causes look similar at first.',
    myth: '“Just drink water and lie flat — dizziness is always dehydration, and spinning means low blood sugar.”',
    mythSourceNote: 'Common social-media advice; it collapses many different causes into one.',
    reality:
      'Dizziness is a symptom, not a diagnosis. Vertigo (spinning), presyncope (feeling faint), and disequilibrium (unsteadiness) point to different systems and need different evaluation.',
    realityDetail:
      'Clinicians sort dizziness by type and timing: brief seconds on rolling in bed suggests a benign positional ear disorder; minutes-to-hours with hearing changes suggests inner-ear disease; faintness on standing suggests blood-pressure or volume issues; and dizziness with weakness, speech change, or severe headache can signal a neurologic emergency. Home fluids help only some causes.',
    everydayMeaning:
      'Note whether it is spinning, faint, or unsteady, what you were doing, and how long it lasts. That detail is more useful to your doctor than guessing the cause at home.',
    safeHomeCare: [
      'Sit or lie down right away and avoid driving until it fully passes.',
      'Get up slowly — sit on the bed edge, then stand, pausing at each step.',
      'Sip water if you have not eaten or drunk recently and that feels safe.',
      'Keep a short note: time, trigger, how long it lasted, and any hearing or vision changes.',
    ],
    avoid: [
      'Driving, climbing ladders, or operating machinery while dizzy.',
      'Skipping meals, alcohol on an empty stomach, or suddenly stopping prescribed medicines.',
      'Repeatedly trying rapid head movements to “test” yourself if you feel faint.',
    ],
    redFlags: [
      'Weakness, numbness, trouble speaking, facial droop, or vision loss.',
      'Fainting, chest pain, palpitations, or severe shortness of breath.',
      'Sudden severe headache, inability to walk straight, or repeated vomiting.',
      'Dizziness after a head injury, or with hearing loss in one ear.',
    ],
    seeDoctorSoon: [
      'New dizziness that keeps recurring, lasts hours, or interferes with work or walking.',
      'Dizziness within days of starting or changing a medicine.',
    ],
    student: {
      oldcarts: {
        onset: 'Sudden vs gradual; first episode; positional trigger (rolling in bed, standing)?',
        location: 'Spin sensation, lightheaded, or imbalance? One ear vs both; associated tinnitus/hearing loss?',
        duration: 'Seconds (BPPV), minutes–hours (Ménière, labyrinthitis), or persistent disequilibrium?',
        character: 'Vertigo vs presyncope vs disequilibrium — ask the patient to describe, not just “dizzy.”',
        aggravatingRelieving: 'Head position, standing, meals, dehydration, exertion; relief sitting/lying?',
        timing: 'Morning, postural, episodic vs continuous; relation to meals/medicines?',
        severity: 'Fall risk, nausea/vomiting, ability to walk/work; 1–10 and impact on function?',
      },
      differentials: [
        'Benign paroxysmal positional vertigo (BPPV)',
        'Orthostatic hypotension / dehydration / anemia',
        'Vestibular neuritis, Ménière disease',
        'Hypoglycemia, medication adverse effects',
        'Cardiac arrhythmia / structural disease (presyncope)',
        'Posterior circulation TIA/stroke — exclude first in acute presentations',
      ],
      clinicalRedFlagReasoning: [
        'Focal neurology, dysarthria, ataxia, or diplopia — urgent neuroimaging pathway, do not attribute to ear.',
        'Exertional presyncope, palpitations, chest pain — cardiac syncope work-up.',
        'Unilateral hearing loss with vertigo — retrocochlear pathology until proven otherwise.',
      ],
      historyPearls: [
        'Dix-Hallpike and orthostatic vitals discriminate more than the word “dizzy.”',
        'Medication reconciliation: antihypertensives, sedatives, hypoglycemics.',
      ],
    },
    pubmedQuery: 'dizziness vertigo causes red flags evaluation',
    drugQuery: 'meclizine',
  },
  {
    id: 'night-sweats-fatigue',
    title: 'Persistent night sweats or unusual fatigue',
    shortTitle: 'Night sweats & fatigue',
    category: 'Body signals & pain',
    systemCategory: 'General & Fatigue',
    bodyRegion: 'Whole Body',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Waking up drenched in sweat, or feeling tired for weeks. One hot night is normal; repeated drenching sweats need a check.',
    icon: 'Moon',
    patientSummary:
      'Waking drenched in sweat at night or feeling drained for weeks has many possible explanations — a warm room, fever, hormonal changes, stress, poor sleep, thyroid or blood-sugar problems, infections, or medicines. One hot night is common. Repeated drenching sweats with weight loss, fever, or swollen glands should be checked promptly rather than slept off for months.',
    myth: '“Night sweats mean menopause or a detox problem — just change your sheets and take a cleanse.”',
    mythSourceNote: 'TikTok “detox” framing ignores infection, endocrine, and malignant causes.',
    reality:
      'Drenching night sweats plus fatigue are non-specific but clinically meaningful when persistent, especially with fever, unintentional weight loss, or lymphadenopathy.',
    realityDetail:
      'Evaluation usually starts with history (fever pattern, weight trend, exposures, travel, sexual history, medicines, substance use) and targeted labs. “Toxin” cleanses have no role in diagnosing the cause and can delay care.',
    everydayMeaning:
      'Track temperature if you feel feverish, weigh yourself weekly, and note sleep, medicines, and any new lumps, cough, or appetite change.',
    safeHomeCare: [
      'Keep the bedroom cool, use breathable bedding, and shower after drenching sweats.',
      'Keep a 1–2 week diary of temperature, sleep, alcohol, and medicines.',
      'Protect sleep routine and avoid late caffeine/alcohol screens close to bed.',
    ],
    avoid: [
      'Detox cleanses, unregulated herbal “hormone balancers,” or mega-dose vitamins.',
      'Ignoring drenching sweats that recur most nights for weeks.',
      'Masking ongoing fever with round-the-clock fever reducers without medical advice.',
    ],
    redFlags: [
      'Fever above 38.3 °C / 101 °F persisting or recurring without clear cause.',
      'Unintended weight loss, swollen glands, or a new lump.',
      'Night sweats with chronic cough, breathlessness, or coughing blood.',
      'Severe fatigue with pallor, jaundice, or feeling faint.',
    ],
    seeDoctorSoon: [
      'Drenching night sweats most nights for >2 weeks.',
      'Fatigue that limits daily activities despite adequate sleep.',
    ],
    student: {
      oldcarts: {
        onset: 'Weeks vs months; abrupt with fever/illness or insidious?',
        location: 'Whole-body drenching vs localized; need to change sheets/clothes?',
        duration: 'Nightly pattern; how many nights per week; seasonal?',
        character: 'Sweat volume, associated fever, chills, weight change, cough?',
        aggravatingRelieving: 'Room temperature, bedding, alcohol, medicines (SSRIs, antipyretics)?',
        timing: 'Night only vs daytime sweats; relation to fever curve?',
        severity: 'Sleep disruption scale; functional impact of fatigue 1–10?',
      },
      differentials: [
        'Infection: tuberculosis, endocarditis, HIV, occult abscess',
        'Malignancy / lymphoma',
        'Endocrine: hyperthyroidism, hypoglycemia, menopause/andropause',
        'Medication/substance: SSRIs, opioids, alcohol withdrawal',
        'Autoimmune / inflammatory disease',
      ],
      clinicalRedFlagReasoning: [
        'B-symptoms (fever, drenching sweats, >10% weight loss) — malignancy/infection work-up.',
        'Fatigue + pallor/bruising — anemia/hematologic evaluation.',
      ],
      historyPearls: [
        'Quantify sweats (“change sheets” = drenching) — vague “sweaty” has low specificity.',
        'Review travel, exposures, sick contacts, IV drug use, sexual history sensitively.',
      ],
    },
    pubmedQuery: 'night sweats differential diagnosis evaluation fatigue',
    drugQuery: 'paracetamol',
  },
  {
    id: 'chest-wall-pain',
    title: 'Sharp chest or rib-wall pain vs. cardiac warning signs',
    shortTitle: 'Chest / rib pain',
    category: 'Body signals & pain',
    systemCategory: 'Cardio & Chest',
    bodyRegion: 'Chest & Breathing',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Sharp chest pain you can point to. Often a muscle or rib problem — but chest pain can be serious, so err on the side of caution.',
    icon: 'HeartPulse',
    patientSummary:
      'A sharp pain you can point to, that changes when you press the ribs or breathe in, often comes from the chest wall, a strained muscle, or inflammation where ribs meet cartilage. Heart pain more often feels like pressure, squeezing, or heaviness in the centre of the chest, may spread to arm, jaw, or back, and can come with sweating, nausea, or breathlessness. The overlap is real — when in doubt, treat new chest pain as urgent and get checked the same day.',
    myth: '“If you can press it and it hurts, it cannot be your heart — and sharp pain is always harmless.”',
    mythSourceNote: 'Reassuring one-liner that is unsafe: reproducible tenderness does not exclude cardiac disease.',
    reality:
      'Chest-wall features lower probability but never exclude acute coronary syndrome or other emergencies on their own. Risk factors, exertional pattern, and associated symptoms drive urgency.',
    realityDetail:
      'Clinicians combine pain character, provocation, cardiometabolic risk, ECG and troponin when indicated. Young age and a clear musculoskeletal trigger make cardiac causes less likely, not impossible.',
    everydayMeaning:
      'Be ready to describe: exact spot, pressure vs sharp, relation to effort, breathing, pressing, and any spread to arm/jaw/back.',
    safeHomeCare: [
      'Stop exertion and rest if pain is new, central, or pressure-like.',
      'For clearly musculoskeletal pain already assessed as low risk: gentle rest, warm/cold packs, and avoiding heavy lifting.',
      'Write down timing, duration, triggers, and associated symptoms to show the clinician.',
    ],
    avoid: [
      '“Testing” the pain with exercise, or assuming a pressed spot rules out the heart.',
      'Taking repeated painkillers to push through exertional chest pain.',
      'Delaying care because pain eased after rest — cardiac pain often does.',
    ],
    redFlags: [
      'Central pressure/heaviness, pain spreading to arm, jaw, shoulder, or back.',
      'Shortness of breath, sweating, nausea, palpitations, or feeling faint.',
      'Pain triggered by exertion, or lasting more than a few minutes.',
      'Sudden tearing back pain, or chest pain with one leg swelling.',
    ],
    seeDoctorSoon: [
      'Any new chest pain you have not had assessed, especially with risk factors.',
      'Recurring rib pain that limits breathing or lasts days.',
    ],
    student: {
      oldcarts: {
        onset: 'Sudden at rest/exertion vs after strain, cough, or trauma?',
        location: 'Precise fingertip point vs diffuse retrosternal; radiation to arm/jaw/back?',
        duration: 'Seconds vs minutes vs hours; constant or episodic?',
        character: 'Sharp/pleuritic vs pressure/squeezing; reproducible on palpation?',
        aggravatingRelieving: 'Exertion, deep breath, palpation, position; relief with rest/nitrates?',
        timing: 'Exertional pattern, diurnal variation, relation to meals?',
        severity: '1–10; functional limitation; associated autonomic symptoms?',
      },
      differentials: [
        'Musculoskeletal: costochondritis, muscle strain, rib fracture',
        'Acute coronary syndrome',
        'Pulmonary embolism, pneumothorax, pneumonia/pleurisy',
        'GERD / esophageal spasm; pericarditis',
      ],
      clinicalRedFlagReasoning: [
        'Exertional pressure + diaphoresis/nausea — ACS until excluded, regardless of tenderness.',
        'Pleuritic pain + tachycardia/hypoxia/leg symptoms — PE pathway.',
      ],
      historyPearls: [
        'Ask explicitly about exertional threshold and crescendo pattern (unstable angina).',
        'Risk-factor set: smoking, lipids, BP, diabetes, family history, cocaine use.',
      ],
    },
    pubmedQuery: 'chest pain differential diagnosis cardiac musculoskeletal evaluation',
    drugQuery: 'aspirin',
  },
  {
    id: 'worst-headache',
    title: 'Sudden severe headache — the “worst ever” headache',
    shortTitle: 'Severe headache',
    category: 'Body signals & pain',
    systemCategory: 'Neurological',
    bodyRegion: 'Head & Neuro',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'A headache that explodes to its worst in seconds. This is an emergency until proven otherwise — do not just sleep it off.',
    icon: 'Zap',
    patientSummary:
      'A headache that explodes to maximum intensity in seconds to a minute, or feels unlike any headache you have had before, is treated as an emergency until proven otherwise. Migraine is common and usually builds gradually, but a sudden thunderclap headache can be caused by bleeding around the brain or other serious problems. Do not just take a painkiller and sleep it off.',
    myth: '“The worst headache just needs a strong painkiller, dark room, and sleep — waking up fine means it was migraine.”',
    mythSourceNote: 'Dangerous reassurance; thunderclap headache requires same-day emergency assessment.',
    reality:
      'Thunderclap headache is a red-flag presentation. Subarachnoid hemorrhage, reversible cerebral vasoconstriction, arterial dissection, and meningitis are among causes that must be excluded urgently.',
    realityDetail:
      'Emergency evaluation typically includes neurologic exam and non-contrast head CT ± lumbar puncture and vascular imaging depending on findings. Delayed presentation worsens outcomes after hemorrhage.',
    everydayMeaning:
      'If onset was sudden and maximal within a minute, note the exact time it started — emergency teams will ask.',
    safeHomeCare: [
      'Seek emergency care immediately for sudden maximal headache; do not drive yourself.',
      'Rest in a quiet, dark place while waiting for help; avoid straining, heavy lifting, or blood-thinning self-medication unless directed.',
      'Tell responders about blood thinners, recent trauma, fever, neck stiffness, and vision/speech changes.',
    ],
    avoid: [
      'Waiting overnight to “see if it passes” for a thunderclap headache.',
      'Heat, massage, or repeated painkiller doses as a substitute for assessment.',
      'Assuming prior migraine history makes a new-pattern headache safe.',
    ],
    redFlags: [
      'Headache reaching peak in under a minute (“thunderclap”) or worst ever felt.',
      'Weakness, speech difficulty, vision loss, confusion, seizure, or fainting.',
      'Fever with neck stiffness, light sensitivity, or rash.',
      'Headache after head/neck trauma, or progressive headache with vomiting in the morning.',
    ],
    seeDoctorSoon: [
      'Any new headache pattern after age 50, in pregnancy, or with cancer/immunosuppression.',
      'Headaches steadily increasing in frequency or differing from your usual pattern.',
    ],
    student: {
      oldcarts: {
        onset: 'Thunderclap (peak <1 min) vs gradual; triggered by exertion, sex, Valsalva, trauma?',
        location: 'Occipital vs frontal/generalized; neck pain/stiffness?',
        duration: 'Seconds vs hours; persistent vs resolved?',
        character: 'Explosive, pulsating, pressing; “worst ever” verbatim?',
        aggravatingRelieving: 'Position, cough/Valsalva, light/sound; any relievers tried?',
        timing: 'Time of onset (critical for SAH work-up window); morning predominance?',
        severity: '1–10, vomiting, photophobia, altered consciousness?',
      },
      differentials: [
        'Subarachnoid hemorrhage / aneurysm rupture',
        'RCVS, cervical artery dissection, cerebral venous thrombosis',
        'Meningitis/encephalitis, pituitary apoplexy',
        'Migraine (including first presentation) — diagnosis of exclusion acutely',
      ],
      clinicalRedFlagReasoning: [
        'Thunderclap — emergent CT/CTA pathway even if improving.',
        'Fever + neck stiffness/petechiae — meningitis empiric pathway, do not delay antibiotics for LP if indicated.',
      ],
      historyPearls: [
        'SNNOOP10 red-flag screen is a structured shortcut for secondary headache.',
        'Ask about anticoagulants, recent procedures, pregnancy/postpartum state, stimulant use.',
      ],
    },
    pubmedQuery: 'thunderclap headache subarachnoid hemorrhage evaluation',
    drugQuery: 'ibuprofen',
  },
  {
    id: 'tingling-hands',
    title: 'Tingling or numbness in the hands',
    shortTitle: 'Tingling hands',
    category: 'Body signals & pain',
    systemCategory: 'Neurological',
    bodyRegion: 'Head & Neuro',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Pins and needles in your hands. Usually settles within minutes; tingling that lasts or keeps coming back needs a look.',
    icon: 'Hand',
    patientSummary:
      'Pins-and-needles after sleeping on an arm usually settles in minutes as blood flow and nerve pressure normalize. Persistent tingling — one hand, both hands, specific fingers, or with weakness, dropping objects, or neck pain — has different causes: a pinched wrist nerve (carpal tunnel), neck nerve irritation, vitamin B12 or thyroid problems, diabetes, or medicine effects. Pattern matters more than the word “tingling.”',
    myth: '“Tingling always means poor circulation — shake your hands and take a circulation vitamin.”',
    mythSourceNote: 'Circulation supplements are marketed for symptoms that are usually nerve-related.',
    reality:
      'Paresthesia localizes by distribution: median-nerve fingers suggest wrist entrapment; thumb-side forearm symptoms suggest neck radiculopathy; stocking-glove suggests systemic/metabolic neuropathy.',
    realityDetail:
      'Focused history (which fingers, nocturnal, neck/shoulder pain, weakness, glucose/thyroid/B12 risk, alcohol, repetitive use) often localizes the lesion before any test. Persistent or progressive deficits warrant examination and often nerve conduction or labs.',
    everydayMeaning:
      'Draw which fingers tingle, when (night?), and whether grip or buttoning buttons has changed. Bring that map to your visit.',
    safeHomeCare: [
      'Change position and gently move fingers after sleeping oddly; it should ease within minutes.',
      'Take wrist breaks during repetitive typing/manual work; keep wrists neutral at night.',
      'Note duration, distribution, weakness, and neck pain in a symptom diary.',
    ],
    avoid: [
      'Mega-dose B vitamins without testing (some can worsen neuropathy).',
      'Ignoring weakness, clumsiness, or spreading numbness.',
      'Tight wrist braces worn too tight or all day without guidance.',
    ],
    redFlags: [
      'Sudden weakness, face/arm/leg numbness, speech or vision change (possible stroke).',
      'Progressive weakness, dropping objects, or loss of fine hand control.',
      'Tingling with severe neck pain after trauma, fever, or rash/blisters in a band.',
      'Both-feet numbness, balance problems, or sores you cannot feel.',
    ],
    seeDoctorSoon: [
      'Tingling most days for >1–2 weeks, or waking you at night repeatedly.',
      'Any associated weakness or muscle wasting.',
    ],
    student: {
      oldcarts: {
        onset: 'Acute vs insidious; postural, nocturnal, occupational/repetitive?',
        location: 'Exact dermatome/nerve territory — median, ulnar, radial, dermatomal, stocking-glove?',
        duration: 'Seconds–minutes transient vs persistent hours–days?',
        character: 'Pins-and-needles, burning, electric; numb vs tingling distinction?',
        aggravatingRelieving: 'Wrist flexion (Phalen), neck movement, shaking hands, position?',
        timing: 'Nocturnal predominance classic for carpal tunnel?',
        severity: 'Sensory loss vs functional weakness; 1–10 distress?',
      },
      differentials: [
        'Carpal tunnel syndrome; ulnar neuropathy at elbow',
        'Cervical radiculopathy; thoracic outlet',
        'Diabetic / metabolic peripheral neuropathy; B12 deficiency',
        'Hypothyroidism, alcohol, medicationinduced neuropathy',
        'Central: TIA/stroke if sudden with other deficits',
      ],
      clinicalRedFlagReasoning: [
        'Sudden focal deficit — stroke pathway regardless of “just tingling.”',
        'Progressive symmetric neuropathy — systemic/metabolic work-up, gait and proprioception exam.',
      ],
      historyPearls: [
        'Flick sign and nocturnal symptoms raise carpal tunnel probability.',
        'Always test thenar strength, sensation mapping, and reflexes.',
      ],
    },
    pubmedQuery: 'paresthesia tingling hands carpal tunnel neuropathy evaluation',
    drugQuery: 'gabapentin',
  },
  {
    id: 'burn-first-aid',
    title: 'Burn first aid — the butter and ice myth',
    shortTitle: 'Burn first aid',
    category: 'First-aid myths',
    systemCategory: 'First Aid & Myths',
    bodyRegion: 'Skin & First Aid',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'For a minor burn, cool running water is the most helpful first step. Butter and ice make burns worse.',
    icon: 'Flame',
    patientSummary:
      'For a minor kitchen burn, cool (not icy) running water promptly is the single most helpful first step. Butter traps heat, can infect the burn, and makes hospital assessment harder. Ice can damage skin further and worsen injury. Gentle cooling, covering loosely with a clean dressing, and pain relief are the evidence-based basics for small superficial burns.',
    myth: '“Put butter, toothpaste, or ice on a burn immediately — it seals and soothes it.”',
    mythSourceNote: 'Household folklore repeated for generations; first-aid guidelines recommend the opposite.',
    reality:
      'Cool running water for about 20 minutes (within the first hours) reduces pain and burn depth. Fats, foams, and ice increase tissue damage or contamination risk.',
    realityDetail:
      'After cooling, cover with cling film or a sterile non-stick dressing. Burns to face/hands/joints, electrical/chemical burns, large areas, blistering with swelling, or burns in children need medical assessment.',
    everydayMeaning:
      'Cool first, then cover. Everything else is secondary — and butter/toothpaste should not go on fresh burns.',
    safeHomeCare: [
      'Run cool (not cold/ice) tap water over the burn for ~20 minutes as soon as safe.',
      'Remove jewellery/watches near the burn before swelling; do not peel stuck clothing.',
      'Cover loosely with cling film or clean non-stick dressing; keep person warm.',
      'Use standard pain relief as directed on the label if safe for you.',
    ],
    avoid: [
      'Butter, oils, toothpaste, egg white, or home remedies on a fresh burn.',
      'Ice cubes directly on skin, and bursting blisters.',
      'Adhesive bandages stuck directly onto a fresh burn.',
    ],
    redFlags: [
      'Burn larger than your palm, or on face, hands, feet, joints, or genitals.',
      'Electrical or chemical burn, or smoke inhalation (sooty nose/mouth, hoarse voice).',
      'White/charred/leathery skin, huge blisters, or no pain in a deep burn.',
      'Signs of infection: spreading redness, pus, fever, increasing pain after 48 hours.',
    ],
    seeDoctorSoon: [
      'Any burn in a child, or tetanus status uncertain for a dirty burn.',
      'Burn not improving after several days.',
    ],
    student: {
      oldcarts: {
        onset: 'Thermal scald/flame/contact, chemical, electrical; time of injury?',
        location: 'Body surface area (rule of nines / palm); depth assessment?',
        duration: 'Contact time; first-aid cooling duration?',
        character: 'Superficial vs partial vs full thickness; blistering, circumferential?',
        aggravatingRelieving: 'Applied substances; analgesia response?',
        timing: 'Within golden cooling window?',
        severity: 'Pain score, TBSA %, associated trauma/inhalation?',
      },
      differentials: [
        'Depth classification drives management: superficial, partial-thickness, full-thickness',
        'Inhalation injury coexisting with flame burns',
        'Compartment risk: circumferential full-thickness burns',
      ],
      clinicalRedFlagReasoning: [
        'TBSA, depth, mechanism (electrical/chemical), and inhalation signs determine burns-centre referral.',
        'Reassess tetanus and analgesia; early cooling is a time-critical intervention.',
      ],
      historyPearls: [
        'Ask what was applied before arrival — butter/toothpaste alters wound assessment.',
        'Document cooling duration; “some water” is not guideline care.',
      ],
    },
    pubmedQuery: 'burn first aid cool running water guideline evidence',
    drugQuery: 'silver sulfadiazine',
  },
  {
    id: 'antibiotics-sore-throat',
    title: 'Antibiotics for a viral sore throat',
    shortTitle: 'Sore throat & antibiotics',
    category: 'Infections & medicines',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Head & Neuro',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'Most sore throats are caused by viruses. Antibiotics do not kill viruses — and using them anyway causes real harm.',
    icon: 'Pill',
    patientSummary:
      'Most sore throats are caused by viruses, and antibiotics do not kill viruses. Unnecessary antibiotics cause side effects like diarrhoea and rash, disrupt gut bacteria, and drive antibiotic resistance that makes real bacterial infections harder to treat. Some sore throats are bacterial (for example strep throat) and do need antibiotics — a clinician can test and decide rather than guessing.',
    myth: '“A bad sore throat always needs antibiotics, and taking leftover antibiotics early prevents complications.”',
    mythSourceNote: 'Leftover-antibiotic sharing is a major driver of resistance and harm.',
    reality:
      'Antibiotics help when a bacterial cause is likely or confirmed; they do not shorten uncomplicated viral sore throat meaningfully and should not be saved, shared, or self-started.',
    realityDetail:
      'Features such as fever, tonsillar exudate, tender neck glands, and absence of cough raise bacterial probability, but rapid strep testing/culture in appropriate settings guides therapy. Most viral upper-respiratory infections resolve with supportive care.',
    everydayMeaning:
      'Pain relief, warm fluids, rest, and monitoring breathing/swallowing are the core. Ask whether a strep test is indicated instead of demanding antibiotics.',
    safeHomeCare: [
      'Warm drinks, honey in tea (not for infants under 12 months), lozenges, and rest.',
      'Paracetamol/ibuprofen per label directions if safe for you.',
      'Salt-water gargle for comfort; humid air may soothe cough.',
    ],
    avoid: [
      'Leftover, shared, or bought-without-prescription antibiotics.',
      'Stopping a prescribed antibiotic early because you feel better, unless clinician advises.',
      'Antiseptic sprays as a substitute for assessment when breathing/swallowing is hard.',
    ],
    redFlags: [
      'Difficulty breathing, drooling, or cannot open mouth fully / severe one-sided throat pain.',
      'Neck swelling, stiff neck, high fever with rash, or dehydration (very little urine).',
      'Sore throat lasting >1 week, blood in saliva, or ear pain with hearing loss.',
    ],
    seeDoctorSoon: [
      'Fever persists >3 days, or symptoms worsen after initial improvement.',
      'Recurrent tonsillitis episodes.',
    ],
    student: {
      oldcarts: {
        onset: 'Abrupt vs gradual; exposures, sick contacts?',
        location: 'Throat pain, neck glands, ears; unilateral vs bilateral (peritonsillar concern)?',
        duration: 'Days; trajectory improving/worsening?',
        character: 'Scratchy vs severe odynophagia; exudate?',
        aggravatingRelieving: 'Swallowing, talking; response to analgesics?',
        timing: 'Fever pattern; associated coryza/cough (viral predictors)?',
        severity: 'Pain 1–10, hydration, ability to swallow saliva?',
      },
      differentials: [
        'Viral pharyngitis (majority)',
        'Group A streptococcal pharyngitis',
        'Infectious mononucleosis; peritonsillar abscess',
        'Epiglottitis (airway emergency, esp. children)',
      ],
      clinicalRedFlagReasoning: [
        'Stridor, drooling, tripod posture — airway emergency.',
        'Centor/McIsaac scoring + testing stewardship, not empiric antibiotics for all.',
      ],
      historyPearls: [
        'Absence of cough + fever + exudate + tender nodes raises GAS probability.',
        'Counsel on resistance and adverse effects as part of shared decision-making.',
      ],
    },
    pubmedQuery: 'antibiotics viral sore throat pharyngitis stewardship guidelines',
    drugQuery: 'amoxicillin',
  },
  {
    id: 'nosebleed',
    title: 'Nosebleed posture — tilt back is wrong',
    shortTitle: 'Nosebleeds',
    category: 'First-aid myths',
    systemCategory: 'First Aid & Myths',
    bodyRegion: 'Skin & First Aid',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'Pinch your nose and lean slightly forward for 10-15 minutes. Tilting your head back makes nosebleeds worse.',
    icon: 'Droplets',
    patientSummary:
      'When a nosebleed starts, lean slightly forward, pinch the soft part of your nose, and breathe through your mouth for 10–15 minutes. Tilting your head back sends blood down your throat, which can cause nausea or vomiting and hides how much blood you are losing. Most nosebleeds stop with correct pressure; bleeding that will not stop needs medical care.',
    myth: '“Tilt your head back, swallow the blood, and stuff tissue up your nose.”',
    mythSourceNote: 'Instinctive but incorrect first aid taught in many households.',
    reality:
      'Leaning forward and sustained pinching of the soft lower nose compresses the usual anterior bleeding site and lets clot form. Blowing, picking, or checking every minute disrupts clotting.',
    realityDetail:
      'After bleeding stops, avoid blowing/picking for 24 hours, avoid hot drinks/alcohol/exercise that day, and moisturize gently. Recurrent one-sided bleeds, blood thinners, or bleeding after injury need evaluation.',
    everydayMeaning:
      'Forward, pinch, patience — 15 timed minutes. Use a clock, not guesswork.',
    safeHomeCare: [
      'Sit, lean slightly forward, and pinch the soft part of the nose firmly for 10–15 minutes.',
      'Spit out blood in your mouth rather than swallowing it.',
      'Once stopped: rest, avoid blowing/picking, hot drinks, and heavy lifting for 24 hours.',
    ],
    avoid: [
      'Tilting head back or lying flat during an active bleed.',
      'Stuffing deep tissue/gauze packs up the nose at home.',
      'Repeatedly releasing pressure to “check” before 10–15 minutes.',
    ],
    redFlags: [
      'Bleeding continues beyond 20–30 minutes of correct pressure.',
      'Heavy bleeding, difficulty breathing, or blood pouring from mouth/throat.',
      'Nosebleed after facial/head injury, or clear watery fluid with bleed.',
      'Bleeding while on blood thinners with dizziness/faintness.',
    ],
    seeDoctorSoon: [
      'Frequent nosebleeds (weekly) or always from the same side.',
      'Easy bruising, gum bleeding, or blood in urine alongside nosebleeds.',
    ],
    student: {
      oldcarts: {
        onset: 'Spontaneous vs trauma, nose blowing, dry air, URI?',
        location: 'Anterior vs posterior bleed signs; laterality?',
        duration: 'Minutes of bleeding; prior episodes/cautery?',
        character: 'Flow rate, clots, unilateral vs bilateral?',
        aggravatingRelieving: 'Pinching correctness, position, recent NSAIDs/anticoagulants?',
        timing: 'Time of day, recent illness, blood pressure symptoms?',
        severity: 'Estimated loss, hemodynamic symptoms, hemoglobin context?',
      },
      differentials: [
        'Anterior epistaxis (Kiesselbach plexus) — most common',
        'Posterior epistaxis (sphenopalatine) — harder to control',
        'Coagulopathy, anticoagulant/NSAID effect, hypertension association',
        'Local: rhinitis, trauma, tumor (recurrent unilateral)',
      ],
      clinicalRedFlagReasoning: [
        'Posterior bleed with blood in throat despite pinching — ENT/emergency pathway.',
        'Recurrent unilateral epistaxis in older adults — nasopharyngeal pathology exclusion.',
      ],
      historyPearls: [
        'Medication history (warfarin, DOACs, clopidogrel, NSAIDs, nasal steroids technique) is decisive.',
        'Teach correct compression — most “failed” first aid is technique failure.',
      ],
    },
    pubmedQuery: 'epistaxis nosebleed first aid management guidelines',
    drugQuery: 'oxymetazoline',
  },
  {
    id: 'dehydration-ors',
    title: 'Dehydration and oral rehydration',
    shortTitle: 'Dehydration & ORS',
    category: 'Everyday comfort',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Digestive',
    verdict: 'backed',
    verdictLabel: 'True',
    cardSummary: 'Vomiting or diarrhoea drains your fluids. Small, frequent sips of oral rehydration solution help your body absorb water better.',
    icon: 'GlassWater',
    patientSummary:
      'When vomiting or diarrhoea drains fluids, oral rehydration solution (ORS) — water with the right balance of salt and sugar — helps you absorb fluid better than water alone. Signs you need fluids include thirst, dark urine, dry mouth, and urinating less often. Small frequent sips beat large gulps when your stomach is upset. Severe dehydration still needs urgent care.',
    myth: '“Just chug plain water, or clear soda/jelly is enough — hydration is only needed if you feel very thirsty.”',
    mythSourceNote: 'Sugary drinks alone can worsen diarrhoea; waiting for extreme thirst under-treats losses.',
    reality:
      'WHO oral rehydration salts exploit sodium-glucose co-transport to restore volume effectively in most dehydration from diarrhea. Sports drinks and sodas have wrong ratios and excess sugar.',
    realityDetail:
      'Assess by thirst, mucous membranes, urine output/color, dizziness, and skin turgor (in children, tears and alertness). IV fluids are for shock, inability to drink, or severe losses.',
    everydayMeaning:
      'Sip ORS frequently, eat light foods as tolerated, and track urine. Clear/yellow urine and regular urination suggest rehydration is working.',
    safeHomeCare: [
      'Mix ORS exactly as packet directs; sip small amounts every few minutes.',
      'Eat light, familiar foods when hungry; avoid alcohol and caffeine to excess.',
      'Rest, and note urine frequency/color, vomiting/diarrhoea counts.',
    ],
    avoid: [
      'Large boluses of plain water, soda, or juice as the only rehydration during heavy losses.',
      'Anti-diarrhoeal self-medication masking blood/fever/high-output diarrhoea without advice.',
      'Pushing fluids by mouth if drowsy, vomiting everything, or unable to swallow safely.',
    ],
    redFlags: [
      'Cannot keep fluids down, very little/no urine for 8+ hours, or extreme thirst/dry mouth.',
      'Dizziness on standing, confusion, rapid breathing/pulse, or sunken eyes.',
      'Blood in stool/vomit, severe abdominal pain, or fever with diarrhoea.',
      'Infants/older adults with dehydration signs — seek care early.',
    ],
    seeDoctorSoon: [
      'Diarrhoea/vomiting >48 hours, or after travel with fever.',
      'Dark urine persisting despite regular ORS sips.',
    ],
    student: {
      oldcarts: {
        onset: 'Acute gastroenteritis vs heat/exercise/diuretic losses?',
        location: 'GI losses quantified; urine output?',
        duration: 'Hours–days of losses; intake achieved?',
        character: 'Watery vs bloody stool; vomitus volume?',
        aggravatingRelieving: 'Oral intake tolerance; ORS vs plain water?',
        timing: 'Relation to meals, travel, sick contacts, antibiotics?',
        severity: 'Orthostatics, mucous membranes, capillary refill, mental status?',
      },
      differentials: [
        'Infectious gastroenteritis (viral/bacterial)',
        'Heat illness / exercise-associated dehydration',
        'Diuretic, SGLT2-inhibitor, or laxative effects',
        'DKA / hyperglycemia osmotic diuresis',
      ],
      clinicalRedFlagReasoning: [
        'Hypovolemia signs + inability to absorb oral fluids — IV resuscitation pathway.',
        'Bloody diarrhoea + fever — bacterial/inflammatory work-up, not blind antimotility agents.',
      ],
      historyPearls: [
        'Urine output and thirst are bedside severity markers families recognize.',
        'ORS preparation errors (too concentrated/dilute) are a common counseling point.',
      ],
    },
    pubmedQuery: 'oral rehydration solution dehydration evidence WHO',
    drugQuery: 'oral rehydration salts',
  },
  {
    id: 'fever-adults',
    title: 'Fever in adults — how worried to be',
    shortTitle: 'Fever',
    category: 'Body signals & pain',
    systemCategory: 'General & Fatigue',
    bodyRegion: 'Whole Body',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'A fever means your body is fighting something. How ill you feel matters more than the exact number on the thermometer.',
    icon: 'Thermometer',
    patientSummary:
      'Fever is your body raising its thermostat to fight infection — the number alone matters less than how ill you feel and what else is present. Many adult fevers from colds settle in a few days with rest and fluids. Fever with stiffness, rash, breathing difficulty, confusion, dehydration, or a pattern that lasts beyond a few days needs medical assessment. Cold sponges and alcohol rubs are not recommended.',
    myth: '“Bring the fever down at all costs with cold baths and alcohol rubs, or fever always means serious infection.”',
    mythSourceNote: 'Aggressive cooling can cause shivering and discomfort without improving outcomes.',
    reality:
      'Antipyretics improve comfort; they do not reliably prevent complications in most infections, and the fever height correlates poorly with severity in adults. Context — age, immunity, associated signs, duration — drives decisions.',
    realityDetail:
      'Seek care thresholds vary by vulnerability. Persistent fever >3 days, recurring fever, or fever with localizing signs (chest pain, dysuria, neck stiffness, rash) warrants evaluation rather than repeated self-medication.',
    everydayMeaning:
      'Treat discomfort, drink fluids, rest, and track temperature and symptoms. Use the pattern, not a single reading, to decide.',
    safeHomeCare: [
      'Rest, fluids, light clothing/bedding; lukewarm (not icy) environment.',
      'Paracetamol/acetaminophen or ibuprofen per label if safe for you, for comfort.',
      'Note temperature times, medicines taken, and accompanying symptoms.',
    ],
    avoid: [
      'Alcohol rubs, ice baths, or bundling/unbundling extremes.',
      'Combining duplicate fever medicines (hidden paracetamol) beyond label limits.',
      'Ignoring fever in a newborn/infant — always urgent in babies under 3 months.',
    ],
    redFlags: [
      'Stiff neck, severe headache, confusion, seizure, or non-blanching rash.',
      'Breathing difficulty, chest pain, severe dehydration, or fainting.',
      'Fever >39.4 °C / 103 °F not responding, or any fever in a young infant.',
      'Fever with recent travel to malaria region, or weakened immunity.',
    ],
    seeDoctorSoon: [
      'Fever lasting >3 days, recurring after improving, or >38.3 °C beyond a week.',
      'Fever with urinary, chest, or abdominal localizing symptoms.',
    ],
    student: {
      oldcarts: {
        onset: 'Abrupt with rigors vs gradual; exposures/travel/contacts?',
        location: 'Localizing symptoms: cough, dysuria, abdominal, joint, rash?',
        duration: 'Days; continuous vs intermittent (fever curve)?',
        character: 'Height, rigors, sweats; response to antipyretics?',
        aggravatingRelieving: 'Fluids, antipyretic timing/dose (check total daily dose)?',
        timing: 'Diurnal pattern; relation to medicines?',
        severity: 'Associated functional impairment, hydration, vitals?',
      },
      differentials: [
        'Viral URI/influenza/COVID; bacterial pneumonia, UTI, cellulitis',
        'Meningitis/encephalitis if neuro signs',
        'Endocarditis, occult abscess with persistent fever',
        'Non-infectious: drug fever, autoimmune, malignancy',
      ],
      clinicalRedFlagReasoning: [
        'Fever + neck stiffness/petechiae/confusion — meningitis pathway same hour.',
        'Persistent fever without source — structured FUO approach after initial assessment.',
      ],
      historyPearls: [
        'Ask total acetaminophen intake — duplicate therapy is a common toxicity trap.',
        'Vaccination, travel, sick contacts, and sexual history often localize source.',
      ],
    },
    pubmedQuery: 'fever adults evaluation when to seek care guidelines',
    drugQuery: 'paracetamol',
  },
  {
    id: 'back-pain',
    title: 'Low back pain — bed rest is outdated',
    shortTitle: 'Back pain',
    category: 'Body signals & pain',
    systemCategory: 'General & Fatigue',
    bodyRegion: 'Whole Body',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'Sudden low back pain usually improves faster with gentle movement. Days in bed actually slow recovery.',
    icon: 'PersonStanding',
    patientSummary:
      'Most sudden low back pain from muscle strain improves faster if you keep moving gently rather than staying in bed for days. Short rest (a day or two) for severe pain is fine, but prolonged bed rest weakens muscles and stiffens the back. Walking, heat or cold for comfort, and avoiding heavy twisting/lifting usually help. Back pain with leg weakness, bladder changes, or fever needs urgent assessment.',
    myth: '“Stay in bed until the pain is completely gone, and always get a scan to see the damage.”',
    mythSourceNote: 'Bed-rest advice and routine imaging for non-specific back pain are both outdated.',
    reality:
      'Guidelines recommend staying active, heat therapy, and exercise-based recovery for non-specific low back pain. Routine imaging without red flags does not improve outcomes and often finds incidental changes present in pain-free people.',
    realityDetail:
      'Red-flag screening (fracture, cauda equina, infection, malignancy, progressive neurology) determines imaging urgency. Most episodes improve substantially within weeks regardless of scan findings.',
    everydayMeaning:
      'Gentle movement is treatment, not risk — within pain tolerance and without heavy loading. Escalating leg symptoms change the plan.',
    safeHomeCare: [
      'Keep walking short distances; change positions frequently; avoid prolonged sitting.',
      'Heat pack for stiffness or cold pack after strain injury, with barrier cloth.',
      'Paracetamol/NSAID per label if safe; gentle stretching as pain allows.',
    ],
    avoid: [
      'Strict bed rest beyond 1–2 days.',
      'Heavy lifting, twisting under load, or high-impact exercise during acute pain.',
      'Belt/corset dependence or opioid self-medication as first strategy.',
    ],
    redFlags: [
      'Bladder/bowel loss, numbness around genitals/saddle area, or leg weakness.',
      'Back pain after significant trauma, or with fever, unexplained weight loss.',
      'Pain spreading below knee with progressive numbness/foot drop.',
      'History of cancer with new back pain, or pain unrelieved by rest at night.',
    ],
    seeDoctorSoon: [
      'Back pain >2–3 weeks despite activity, or recurrent episodes limiting work.',
      'Sciatica persisting beyond a month.',
    ],
    student: {
      oldcarts: {
        onset: 'Sudden lifting/twist vs insidious; trauma?',
        location: 'Axial vs radiating below knee; dermatomal pattern?',
        duration: 'Days–weeks; prior episodes?',
        character: 'Dull ache, sharp, shooting sciatica; morning stiffness duration?',
        aggravatingRelieving: 'Flexion, sitting, cough/sneeze (Valsalva); relief heat/movement?',
        timing: 'Night pain, morning stiffness >30 min suggests inflammatory?',
        severity: '1–10, functional limitation (work, walking distance)?',
      },
      differentials: [
        'Non-specific mechanical low back pain (majority)',
        'Radiculopathy/disc herniation; spinal stenosis (claudication pattern)',
        'Vertebral fracture; infection (discitis); malignancy',
        'Cauda equina syndrome — emergency',
        'Inflammatory: axial spondyloarthritis',
      ],
      clinicalRedFlagReasoning: [
        'Saddle anesthesia + bladder dysfunction — emergent MRI/surgical pathway.',
        'Fever + IV drug use/diabetes + severe localized pain — spinal infection work-up.',
      ],
      historyPearls: [
        'Screen red flags explicitly and document; they change imaging decisions.',
        'Ask about work ergonomics, activity, mood/sleep — psychosocial factors predict chronicity.',
      ],
    },
    pubmedQuery: 'low back pain guidelines bed rest stay active evidence',
    drugQuery: 'ibuprofen',
  },
  {
    id: 'cold-cough',
    title: 'Colds, cough & “feed a fever, starve a cold”',
    shortTitle: 'Colds & cough',
    category: 'Infections & medicines',
    systemCategory: 'Cardio & Chest',
    bodyRegion: 'Chest & Breathing',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'Colds usually clear up in 7-10 days. Fluids and rest help most; antibiotics and vitamin megadoses do not cure a cold.',
    icon: 'Wind',
    patientSummary:
      'There is no good evidence you should starve a cold or force-feed a fever. Eat and drink as tolerated — fluids matter most when fever or a stuffy nose reduces appetite. Most colds resolve in 7–10 days; cough can linger a few weeks. Antibiotics and vitamin megadoses do not cure viral colds. Honey in warm tea can soothe a cough for adults and children over 12 months.',
    myth: '“Starve a cold, feed a fever — and megadose vitamin C cuts a cold short.”',
    mythSourceNote: 'The rhyme is folklore; high-dose vitamins do not reliably prevent or cure colds.',
    reality:
      'Supportive care: fluids, rest, saline spray, and symptom-targeted medicines. Vitamin C prophylaxis shows no consistent benefit in the general population, though it may slightly shorten duration on average.',
    realityDetail:
      'Warn signs that a “cold” is something else: breathlessness, wheeze, chest pain, fever returning after improvement, symptoms >10 days without improvement, or severe one-sided sinus pain.',
    everydayMeaning:
      'Eat normally, hydrate, rest, and track trajectory. A lingering cough alone, improving otherwise, is often healing airways.',
    safeHomeCare: [
      'Fluids, rest, saline nasal spray/rinse, humid air.',
      'Honey + warm lemon tea for cough (age >12 months only).',
      'Pain/fever relief and cough/cold products per label, avoiding duplicate ingredients.',
    ],
    avoid: [
      'Force-feeding or deliberate starvation during illness.',
      'Leftover antibiotics for cold symptoms; megadose supplements without deficiency.',
      'Honey for infants under 12 months; aspirin in children/teens with viral illness.',
    ],
    redFlags: [
      'Breathing difficulty, wheezing not relieved, blue lips, or chest pain.',
      'Fever >3 days, returning fever after improvement, or coughing blood.',
      'Symptoms >10 days without any improvement, or severe sinus pain/swelling.',
      'Dehydration signs, confusion, or extreme sleepiness.',
    ],
    seeDoctorSoon: [
      'Cough >3 weeks, or recurrent winter bronchitis-like episodes.',
      'New wheeze, or asthma symptoms worsening.',
    ],
    student: {
      oldcarts: {
        onset: 'Gradual URI prodrome; exposures, seasonality?',
        location: 'Nasal, pharyngeal, lower airway symptoms mapping?',
        duration: 'Cold 7–10 days; cough trajectory after?',
        character: 'Productive vs dry; sputum color/volume (poor discriminator alone)?',
        aggravatingRelieving: 'Cold air, lying flat, smoke; honey/fluids response?',
        timing: 'Nocturnal cough, postnasal pattern?',
        severity: 'Sleep/work disruption, fever curve?',
      },
      differentials: [
        'Viral URTI / acute bronchitis (most coughs)',
        'Pneumonia if focal signs + systemic upset',
        'Asthma exacerbation; postnasal drip; GERD-related cough',
        'Pertussis if paroxysmal cough with whoop/post-tussive vomiting',
      ],
      clinicalRedFlagReasoning: [
        'Focal chest signs + fever + breathlessness — pneumonia pathway.',
        'Cough >8 weeks — chronic cough algorithm (asthma, reflux, ACE inhibitor, smoking).',
      ],
      historyPearls: [
        'Sputum color alone does not diagnose bacterial infection.',
        'Medication review: ACE inhibitors are a classic overlooked cough cause.',
      ],
    },
    pubmedQuery: 'common cold treatment evidence vitamin C honey cough',
    drugQuery: 'dextromethorphan',
  },
  {
    id: 'heartburn',
    title: 'Heartburn and acid reflux home remedies',
    shortTitle: 'Heartburn',
    category: 'Everyday comfort',
    systemCategory: 'Cardio & Chest',
    bodyRegion: 'Digestive',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'A burning feeling behind your breastbone after meals. Smaller evening meals and avoiding your triggers usually help.',
    icon: 'FlameKindling',
    patientSummary:
      'Heartburn is a burning discomfort behind the breastbone after meals, lying flat, or bending — often triggered by large/spicy/fatty meals, alcohol, caffeine, smoking, or late eating. Occasional heartburn eases with smaller evening meals, not lying down soon after eating, and avoiding personal triggers. Baking soda water neutralizes acid briefly but brings sodium load and rebound acid, and frequent heartburn can injure the food pipe — both need a better plan.',
    myth: '“Baking soda water daily fixes reflux, and heartburn is always just indigestion.”',
    mythSourceNote: 'Daily bicarbonate can raise blood pressure/sodium and mask worsening disease.',
    reality:
      'Lifestyle measures plus antacids/alginates for occasional symptoms and clinician-guided acid suppression for frequent symptoms are standard. Persistent reflux needs assessment for esophagitis and exclusion of cardiac pain.',
    realityDetail:
      'Alarm features — food sticking, unintentional weight loss, vomiting blood/black stools, anemia, persistent vomiting — need prompt evaluation. Chest pain with exertion/sweating is cardiac until proven otherwise.',
    everydayMeaning:
      'Keep a trigger-and-timing diary: meal size/time, alcohol, tobacco, and position. That pattern guides both self-care and the doctor conversation.',
    safeHomeCare: [
      'Smaller meals; avoid eating 2–3 hours before bed; elevate head of bed if night symptoms.',
      'Identify and limit personal triggers (alcohol, smoking, late fatty meals, tight belts).',
      'Antacid/alginate per label for occasional relief; discuss frequent use with clinician/pharmacist.',
    ],
    avoid: [
      'Daily baking-soda drinks, especially with high blood pressure/swelling.',
      'Long-term self-prescribed acid blockers without review when symptoms persist.',
      'Lying flat right after large meals.',
    ],
    redFlags: [
      'Chest pressure/pain with exertion, sweating, arm/jaw spread, or breathlessness.',
      'Difficulty swallowing, food sticking, unexplained weight loss.',
      'Vomiting blood/coffee-ground material, black stools, or severe abdominal pain.',
      'Heartburn most days for weeks despite trigger changes.',
    ],
    seeDoctorSoon: [
      'Symptoms >2x weekly, or needing antacids most days.',
      'Hoarseness, chronic cough, or wheeze possibly reflux-related.',
    ],
    student: {
      oldcarts: {
        onset: 'Postprandial pattern; duration of symptoms?',
        location: 'Retrosternal burning rising upward; regurgitation?',
        duration: 'Minutes–hours per episode; frequency per week?',
        character: 'Burning vs pressure — cardiac overlap screen mandatory?',
        aggravatingRelieving: 'Meals, lying, bending, alcohol, NSAIDs; antacid response?',
        timing: 'Nocturnal symptoms, meal timing?',
        severity: 'Sleep/work disruption 1–10; alarm features screen?',
      },
      differentials: [
        'GERD with/without esophagitis',
        'Functional heartburn / dyspepsia',
        'Cardiac ischemia (exclude by pattern/risk)',
        'Eosinophilic esophagitis if dysphagia/atopy',
      ],
      clinicalRedFlagReasoning: [
        'Dysphagia + weight loss/anemia — urgent upper GI evaluation.',
        'Exertional pressure physiology — cardiac pathway before attributing to reflux.',
      ],
      historyPearls: [
        'NSAID/alcohol/smoking/weight/obesity history shapes both cause and counseling.',
        'Ask about extra-esophageal symptoms: chronic cough, laryngitis, dental erosion.',
      ],
    },
    pubmedQuery: 'GERD heartburn management guidelines lifestyle',
    drugQuery: 'omeprazole',
  },
  {
    id: 'insomnia-melatonin',
    title: 'Insomnia and the melatonin shortcut',
    shortTitle: 'Insomnia & sleep',
    category: 'Everyday comfort',
    systemCategory: 'Neurological',
    bodyRegion: 'Head & Neuro',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Melatonin helps mainly with jet lag and shift work. For ongoing insomnia, sleep habits matter more than supplements.',
    icon: 'BedDouble',
    patientSummary:
      'Short-term poor sleep after stress, travel, illness, or schedule change is common. Melatonin supplements are often marketed as sleeping pills, but they mainly nudge sleep timing and help jet lag circadian shifts more than chronic insomnia — and products vary widely in dose quality. CBT-I (cognitive behavioral therapy for insomnia), regular wake times, daylight, exercise, and limiting naps/caffeine/alcohol have stronger evidence for lasting improvement.',
    myth: '“Melatonin knocks you out like a sleeping pill, and a higher dose always works better.”',
    mythSourceNote: 'Supplement megadoses exceed physiologic needs and can cause morning grogginess/vivid dreams.',
    reality:
      'Insomnia disorder evaluation screens for sleep apnea, restless legs, mood/anxiety, pain, thyroid disease, and medicines/substances. CBT-I is first-line durable therapy; sedative-hypnotics require clinician supervision.',
    realityDetail:
      'Sleep hygiene alone is insufficient for chronic insomnia but supports CBT-I. Avoid alcohol as a nightcap — it fragments sleep despite inducing drowsiness.',
    everydayMeaning:
      'Keep wake time constant, get morning light, wind down screens/caffeine, and bring a 2-week sleep diary to your visit.',
    safeHomeCare: [
      'Regular wake time daily, morning daylight/activity, dim evenings.',
      'Limit caffeine after midday, alcohol in evening, and long daytime naps.',
      'Cool dark bedroom, bed only for sleep; get up if awake >20–30 minutes and return when sleepy.',
    ],
    avoid: [
      'Megadose melatonin or mixing sedating supplements/antihistamines nightly without advice.',
      'Alcohol to fall asleep; scrolling in bed for hours.',
      'Driving drowsy — pull over and rest if sleepy at the wheel.',
    ],
    redFlags: [
      'Loud snoring with witnessed apneas, gasping, or severe daytime sleepiness.',
      'Falling asleep while driving/work, or seizures during sleep.',
      'Severe mood symptoms, suicidal thoughts, or mania (little need for sleep + racing energy).',
      'Insomnia with weight loss, tremor, palpitations, or severe pain.',
    ],
    seeDoctorSoon: [
      'Poor sleep ≥3 nights/week for ≥3 months with daytime impairment.',
      'Suspected sleep apnea or restless legs.',
    ],
    student: {
      oldcarts: {
        onset: 'Acute stressor vs chronic; shift work/travel?',
        location: 'Sleep onset vs maintenance vs early awakening?',
        duration: 'Weeks vs ≥3 months (chronic insomnia disorder)?',
        character: 'Thoughts racing, pain, breathing interruptions, leg urges?',
        aggravatingRelieving: 'Caffeine, alcohol, naps, screens, stress; CBT-I elements tried?',
        timing: 'Weekday vs weekend pattern; circadian clues?',
        severity: 'Daytime function, mood, safety (driving) impact?',
      },
      differentials: [
        'Insomnia disorder (adjustment, psychophysiologic)',
        'Obstructive sleep apnea; restless legs syndrome',
        'Depression with early awakening; anxiety with onset insomnia',
        'Hyperthyroidism, pain, GERD, medication/substance effects',
        'Circadian rhythm disorders',
      ],
      clinicalRedFlagReasoning: [
        'Witnessed apneas + resistant hypertension — sleep study pathway.',
        'Reduced need for sleep with elevated mood — mania screen.',
      ],
      historyPearls: [
        'Two-week sleep diary beats retrospective recall for phenotyping insomnia.',
        'STOP-BANG screening when apnea features present.',
      ],
    },
    pubmedQuery: 'insomnia CBT-I melatonin evidence guidelines',
    drugQuery: 'melatonin',
  },
  {
    id: 'rash-hives',
    title: 'New rash or hives — what the skin is signaling',
    shortTitle: 'Rash & hives',
    category: 'Body signals & pain',
    systemCategory: 'First Aid & Myths',
    bodyRegion: 'Skin & First Aid',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'A new rash or hives can have many causes. Watch closely for swelling or breathing trouble — those need urgent care.',
    icon: 'Bandage',
    patientSummary:
      'Hives are raised, itchy welts that come and go within hours, often triggered by infections, foods, medicines, pressure, or heat. Many rashes settle with moisturizer, avoiding scratching and new irritants, and antihistamines for itch. A rash with swelling of lips/tongue, breathing trouble, blistering, skin pain, fever, or purple spots that do not fade under pressure needs urgent care — those patterns suggest allergy emergencies or serious illness.',
    myth: '“Any itchy rash just needs steroid cream and antihistamine — if you can breathe, it cannot be serious.”',
    mythSourceNote: 'Skin pain, blistering, and mucosal involvement change urgency completely.',
    reality:
      'Morphology and distribution localize cause: wheals (urticaria), target lesions, vesicles in a dermatome, purpura, or cellulitis each follow different pathways. Angioedema with airway symptoms is an emergency regardless of itch.',
    realityDetail:
      'Photograph evolution, list new foods/medicines/soaps, note fever/joint pain/mouth sores, and whether spots blanch under a glass. That history often determines whether urgent care, primary care, or dermatology is appropriate.',
    everydayMeaning:
      'Do not start a new medicine, supplement, or strict elimination diet for every rash without a trigger record — patterns reveal causes.',
    safeHomeCare: [
      'Gentle skin care: lukewarm baths, fragrance-free moisturizer, loose cotton clothing.',
      'Avoid scratching; keep nails short; cool compresses for itch.',
      'Oral antihistamine per label for hives itch if safe; note any swelling/breathing symptoms.',
    ],
    avoid: [
      'Strong topical steroids, bleach baths, or herbal pastes on blistered/broken skin without advice.',
      'Re-challenging a suspected drug/food that caused lip/tongue swelling.',
      'Covering spreading redness with steroid cream alone (can mask cellulitis).',
    ],
    redFlags: [
      'Lip/tongue/throat swelling, hoarse voice, wheeze, or difficulty breathing.',
      'Blistering, skin pain/peeling, mouth/eye/genital sores, or facial swelling with fever.',
      'Purple/red spots that do not fade under glass pressure, severe headache/neck stiffness.',
      'Rapidly spreading painful redness, pus, red streaks, or fever (cellulitis).',
    ],
    seeDoctorSoon: [
      'Rash lasting >1 week, recurring hives >6 weeks, or unexplained bruising spots.',
      'Rash with joint pain, mouth ulcers, or new medicine started 1–3 weeks prior.',
    ],
    student: {
      oldcarts: {
        onset: 'Minutes–hours after exposure vs days into infection/medicine?',
        location: 'Distribution map; flexural/extensor, dermatomal, photodistributed?',
        duration: 'Individual lesions <24h (urticaria) vs fixed?',
        character: 'Wheal, vesicle, purpura, targetoid; itch vs pain/burning?',
        aggravatingRelieving: 'Pressure, heat, new drugs/foods; antihistamine response?',
        timing: 'Relation to meals, medicines, infections, menses?',
        severity: 'Body surface area, sleep disruption, systemic symptoms?',
      },
      differentials: [
        'Urticaria/angioedema; contact dermatitis; viral exanthem',
        'Cellulitis; herpes zoster (dermatomal vesicles)',
        'Drug reaction incl. severe cutaneous adverse reactions (SJS/DRESS) — exclude',
        'Meningococcemia if purpuric + febrile/ill',
        'Scabies if burrows + nocturnal itch + contacts itchy',
      ],
      clinicalRedFlagReasoning: [
        'Mucosal erosions + skin pain/blistering — emergency dermatology, stop culprit drug.',
        'Non-blanching purpura + fever — meningococcal pathway.',
      ],
      historyPearls: [
        'Photograph lesions — urticaria morphology is transient and hard to recall.',
        'Drug timeline (including OTC/herbals, recent antibiotics) is the highest-yield question.',
      ],
    },
    pubmedQuery: 'urticaria rash evaluation red flags guidelines',
    drugQuery: 'cetirizine',
  },
  {
    id: 'stomach-flu-brat',
    title: 'Vomiting/diarrhoea — retiring the BRAT diet',
    shortTitle: 'Stomach flu',
    category: 'Infections & medicines',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Digestive',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'Stomach flu usually passes in a few days. Small sips of fluid help more than the old BRAT diet of bananas and toast.',
    icon: 'Virus',
    patientSummary:
      '“Stomach flu” is usually viral gastroenteritis, not influenza. The strict BRAT diet (bananas, rice, applesauce, toast) is outdated because it is low in nutrients and fluids and often unnecessary. As soon as you can, small frequent sips of oral rehydration solution plus regular light foods as tolerated work better. Antibiotics do not treat viral stomach flu.',
    myth: '“Stick to BRAT foods only, stop all food for days, and take antibiotics to kill stomach flu.”',
    mythSourceNote: 'BRAT persists by tradition, not evidence; prolonged fasting slows recovery.',
    reality:
      'Rehydration is the treatment; early refeeding with usual tolerated diet improves outcomes in children and adults. Seek care for dehydration, blood in stool/vomit, severe pain, or vulnerable age/pregnancy.',
    realityDetail:
      'Hygiene prevents spread: handwashing with soap, careful food handling, and staying home while vomiting/diarrhoea persists and shortly after. Norovirus spreads explosively in households/institutions.',
    everydayMeaning:
      'Prioritize fluids/ORS first, then eat normally as appetite returns. Track urine output — it is your hydration gauge.',
    safeHomeCare: [
      'Small frequent ORS sips; advance to light regular foods as tolerated.',
      'Rest; hand hygiene after toilet/vomiting and before eating; disinfect contaminated surfaces.',
      'Fever/pain relief per label if safe and needed.',
    ],
    avoid: [
      'Strict BRAT-only or multi-day starvation.',
      'Anti-diarrhoeal/antibiotic self-treatment for bloody or febrile diarrhoea.',
      'Preparing food for others while actively vomiting with diarrhoea.',
    ],
    redFlags: [
      'Signs of dehydration: minimal urine, dizziness, confusion, extreme thirst.',
      'Blood/black stool, vomit with blood/coffee grounds, or severe abdominal pain/distension.',
      'High fever, symptoms >3 days, or recent antibiotics (possible C. difficile).',
      'Infant/elderly/pregnant person with ongoing losses.',
    ],
    seeDoctorSoon: [
      'Diarrhoea >48–72 hours, or worsening after improvement.',
      'Recent travel with fever/bloody stool.',
    ],
    student: {
      oldcarts: {
        onset: 'Abrupt vomiting then diarrhoea (viral) vs diarrhoea-predominant; food/travel/antibiotic exposures?',
        location: 'Cramping distribution; tenesmus?',
        duration: 'Hours–days; trajectory?',
        character: 'Watery vs bloody; vomitus bilious/bloody?',
        aggravatingRelieving: 'Oral intake, ORS tolerance?',
        timing: 'Incubation clues from shared meals/outbreaks?',
        severity: 'Loss counts per 24h, hydration status, fever?',
      },
      differentials: [
        'Viral gastroenteritis (norovirus, rotavirus)',
        'Bacterial foodborne illness; C. difficile post-antibiotics',
        'Inflammatory: IBD flare if chronic/bloody',
        'Surgical abdomen if severe localized pain/distension',
      ],
      clinicalRedFlagReasoning: [
        'Blood + fever + severe pain — bacterial/inflammatory pathway, stool studies.',
        'Dehydration in extremes of age — lower IV-fluid threshold.',
      ],
      historyPearls: [
        'Quantify losses and urine output — families under-report both.',
        'Ask sick contacts and food history for outbreak patterns.',
      ],
    },
    pubmedQuery: 'acute gastroenteritis BRAT diet oral rehydration guidelines',
    drugQuery: 'ondansetron',
  },
  {
    id: 'joint-pain',
    title: 'Joint pain — swelling changes everything',
    shortTitle: 'Joint pain',
    category: 'Body signals & pain',
    systemCategory: 'General & Fatigue',
    bodyRegion: 'Whole Body',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Achy joints are common, but a hot, swollen, or very painful joint needs prompt medical attention.',
    icon: 'Bone',
    patientSummary:
      'Achy knees after activity or a sprained ankle usually needs rest, ice/heat as appropriate, elevation, and gradual movement. A hot, swollen, severely painful single joint — especially with fever — is different: infection inside the joint destroys cartilage quickly and needs same-day care. Joint pain with morning stiffness over 30 minutes, swelling in several joints, or rash needs medical review for inflammatory arthritis.',
    myth: '“All joint pain is wear-and-tear — just take painkillers and push through, swelling included.”',
    mythSourceNote: 'Septic arthritis and inflammatory arthritis are missed when every joint is blamed on overuse.',
    reality:
      'Pattern discriminates: mechanical pain worsens with use and eases with rest; inflammatory pain is worse with rest/morning, improves with movement, and often has swelling/stiffness >30 minutes. Single hot swollen joint = septic arthritis until excluded.',
    realityDetail:
      'History covers trauma, fever, prior gout, psoriasis, recent infection/GI symptoms, medicines (e.g., diuretics), and family autoimmune history. Examination of range, effusion, and surrounding skin determines urgency and aspiration need.',
    everydayMeaning:
      'Note which joint, swelling/heat/color, morning stiffness minutes, and fever. “Hot + swollen + cannot bear weight” means urgent care today.',
    safeHomeCare: [
      'For minor strain/mechanical pain: protect, elevate, gentle movement, heat/cold per comfort.',
      'Weight/activity modification and supportive footwear; gradual strengthening when pain allows.',
      'Pain relief per label if safe; avoid masking a hot swollen joint and delaying assessment.',
    ],
    avoid: [
      'Pushing through a hot, swollen joint with fever.',
      'High-impact exercise on an acutely swollen joint.',
      'Starting steroids or gout medicines from others’ prescriptions.',
    ],
    redFlags: [
      'Single joint hot, swollen, red, severely painful, especially with fever/chills.',
      'Joint pain after puncture wound, injection, or with inability to move/bear weight.',
      'Several swollen joints with morning stiffness >30 minutes, rash, mouth ulcers, or eye redness.',
      'Joint pain with severe back pain, fever, or IV drug use (spinal infection risk).',
    ],
    seeDoctorSoon: [
      'Swelling persisting >1 week, recurrent gout-like attacks, or mechanical locking/giving way.',
      'Morning stiffness >30 minutes most days.',
    ],
    student: {
      oldcarts: {
        onset: 'Traumatic vs insidious; preceding infection, psoriasis, GI/GU symptoms?',
        location: 'Mono- vs oligo- vs polyarticular; axial involvement?',
        duration: 'Acute hours (septic/gout) vs chronic weeks (inflammatory)?',
        character: 'Hot/swollen vs achy mechanical; night pain?',
        aggravatingRelieving: 'Use vs rest pattern; movement improves (inflammatory) or worsens (mechanical)?',
        timing: 'Morning stiffness duration — quantify minutes?',
        severity: 'Pain/function 1–10; fever, systemic features?',
      },
      differentials: [
        'Osteoarthritis / mechanical strain',
        'Septic arthritis — emergency',
        'Crystal arthritis: gout, pseudogout',
        'Inflammatory: rheumatoid, psoriatic, axial spondyloarthritis',
        'Reactive arthritis post GI/GU infection',
      ],
      clinicalRedFlagReasoning: [
        'Hot monoarthritis — same-day aspiration before antibiotics where feasible; do not delay if septic.',
        'Polyarticular swelling + prolonged morning stiffness — early rheumatology referral window.',
      ],
      historyPearls: [
        'Morning stiffness >30 min is a single high-yield discriminator for inflammation.',
        'Ask about psoriasis, IBD, uveitis, sexually transmitted infections, recent diarrhoea.',
      ],
    },
    pubmedQuery: 'joint pain evaluation septic arthritis inflammatory differential',
    drugQuery: 'naproxen',
  },
  {
    id: 'tooth-pain',
    title: 'Tooth pain — painkillers are not a cure',
    shortTitle: 'Tooth pain',
    category: 'Body signals & pain',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Head & Neuro',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Painkillers can dull tooth pain for a while, but they do not fix the cause. A dentist needs to see it.',
    icon: 'Cross',
    patientSummary:
      'Sensitivity to cold that fades in seconds differs from lingering pain, pain on biting, swelling, or pain that wakes you at night — the latter suggest deep decay, a cracked tooth, or infection around the root. Painkillers and salt-water rinses can bridge to a dentist, but they do not fix the source. Antibiotics help only when infection is spreading or systemic, and still need dental treatment.',
    myth: '“Put aspirin/clove oil on the tooth and take antibiotics — that cures toothache without a dentist.”',
    mythSourceNote: 'Aspirin on gum burns tissue; antibiotics alone cannot drain an abscessed tooth.',
    reality:
      'Definitive care is dental: examination, imaging, removal of infected tissue, root canal, or extraction. Spreading facial swelling, fever, trismus, or difficulty swallowing/breathing is emergency territory.',
    realityDetail:
      'Lingering thermal pain, spontaneous/night pain, and pain on biting/tapping localize pulpal/periapical disease. Diabetes, immunosuppression, and anticoagulant use modify urgency and planning.',
    everydayMeaning:
      'Describe: cold/hot/bite/spontaneous, seconds vs minutes, swelling, bad taste, fever, and what painkillers do. That maps urgency for the dentist.',
    safeHomeCare: [
      'Pain relief per label (paracetamol/ibuprofen if safe); avoid aspirin directly on gum/tooth.',
      'Warm salt-water rinse; soft foods; avoid chewing on painful side; keep head elevated at night.',
      'Cold compress outside cheek for swelling while arranging care.',
    ],
    avoid: [
      'Alcohol/herbal caustics on gum, homemade tooth drilling, or others’ antibiotics.',
      'Applying heat to a swollen face (can worsen spread); delaying care for facial swelling.',
      'Sweet/acidic drinks on a sensitive cracked tooth.',
    ],
    redFlags: [
      'Facial/neck swelling rapidly increasing, fever, difficulty opening mouth.',
      'Difficulty swallowing, drooling, voice change, or breathing difficulty.',
      'Swelling closing eye, severe uncontrolled pain, or immunocompromised status.',
      'Bad taste/pus drainage with fever or feeling unwell.',
    ],
    seeDoctorSoon: [
      'Any tooth pain lasting >1–2 days, lingering hot/cold sensitivity, or pain on biting.',
      'Broken tooth with sharp edge, loose crown, or bleeding gum swelling.',
    ],
    student: {
      oldcarts: {
        onset: 'Sudden vs gradual; trauma, recent dental work, grinding?',
        location: 'Tooth identification; radiation to ear/jaw/sinus?',
        duration: 'Seconds vs lingering minutes; spontaneous/night pain?',
        character: 'Sharp thermal, dull throbbing, bite-evoked?',
        aggravatingRelieving: 'Cold, heat, sweet, biting, lying flat; analgesic response?',
        timing: 'Nocturnal predominance suggests pulpal involvement?',
        severity: 'Pain 1–10, swelling, fever, trismus?',
      },
      differentials: [
        'Reversible/irreversible pulpitis; periapical abscess',
        'Cracked tooth; exposed dentine/recap of caries',
        'Periodontal abscess; pericoronitis (wisdom tooth)',
        'Non-odontogenic: sinusitis, TMD, trigeminal neuralgia',
      ],
      clinicalRedFlagReasoning: [
        'Submandibular/sublingual swelling + drooling — Ludwig angina airway pathway.',
        'Fever + facial cellulitis — spreading odontogenic infection, admit/IV antibiotics + source control.',
      ],
      historyPearls: [
        'Lingering >30s thermal pain and spontaneous night pain predict irreversible pulpitis.',
        'Diabetes/immunosuppression lowers threshold for urgent source control.',
      ],
    },
    pubmedQuery: 'tooth pain pulpitis abscess management guidelines',
    drugQuery: 'amoxicillin',
  },
  {
    id: 'vaccine-fever-myth',
    title: 'Fever after vaccination — expected doesn’t mean ignoring',
    shortTitle: 'Vaccine reactions',
    category: 'Infections & medicines',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Whole Body',
    verdict: 'backed',
    verdictLabel: 'True',
    cardSummary: 'A mild fever or sore arm after a vaccine is a normal immune response — usually gone within a day or two.',
    icon: 'Syringe',
    patientSummary:
      'A sore arm, tiredness, headache, or low fever for 1–3 days after vaccination is your immune system responding and usually settles with rest, fluids, and comfort measures. Severe symptoms are uncommon but real: signs of a severe allergic reaction (within minutes to hours) need emergency care, and fever that starts later, climbs high, or persists beyond a few days should be assessed — it may be an unrelated infection.',
    myth: '“Vaccines overload the immune system and cause the disease — any fever afterward proves harm.”',
    mythSourceNote: 'Immune response to vaccines is a tiny fraction of daily antigen exposure; fever is not infection caused by vaccine.',
    reality:
      'Reactogenicity reflects innate immune activation, not vaccine-strain infection with modern vaccines. Benefits of preventing severe disease outweigh common short-lived reactions; serious allergic reactions are rare and treatable when care is sought promptly.',
    realityDetail:
      'Live vaccines can cause mild delayed symptoms (e.g., low-grade fever/rash days later) without representing dangerous infection in healthy recipients — but immunocompromised-specific guidance matters and belongs in clinician counselling.',
    everydayMeaning:
      'Note timing: minutes–hours (allergy watch), 1–3 days (expected reactogenicity), or later/persistent (seek assessment for other causes).',
    safeHomeCare: [
      'Rest, fluids, cool compress on sore arm; gentle arm movement.',
      'Paracetamol/ibuprofen per label for discomfort if safe for you/child per clinician advice.',
      'Observe 15–30 minutes after vaccination as directed for allergic reactions.',
    ],
    avoid: [
      'Pre-medicating to “prevent” all fever unless clinician advises (can blunt response in some contexts).',
      'Rubbing/massaging injection site excessively; applying home pastes.',
      'Assuming every later fever is vaccine-caused and skipping evaluation.',
    ],
    redFlags: [
      'Difficulty breathing, wheeze, lip/tongue swelling, widespread hives, faintness within hours.',
      'Severe headache/neck stiffness, confusion, seizure, or unusual bruising after vaccination.',
      'Fever >39 °C, persisting >3 days, or worsening after initial improvement.',
      'Severe arm swelling/redness spreading after 48 hours, pus, or red streaks.',
    ],
    seeDoctorSoon: [
      'Any concerning symptom in an infant under 3 months with fever.',
      'Symptoms you cannot assess confidently — ask the vaccinating clinician.',
    ],
    student: {
      oldcarts: {
        onset: 'Minutes (anaphylaxis window) vs 24–72h (reactogenicity) vs delayed live-vaccine effects?',
        location: 'Injection site vs systemic; spreading redness?',
        duration: 'Expected 1–3 days; persistence beyond?',
        character: 'Fever height, rigors, rash morphology?',
        aggravatingRelieving: 'Antipyretic response; compress/rest?',
        timing: 'Vaccine type, dose number, prior reactions?',
        severity: 'Functional impact; allergy history (prior anaphylaxis, latex)?',
      },
      differentials: [
        'Expected reactogenicity (innate immune activation)',
        'Anaphylaxis (rare, immediate)',
        'Intercurrent infection unrelated to vaccination',
        'Cellulitis at injection site (delayed spreading)',
      ],
      clinicalRedFlagReasoning: [
        'Airway/breathing compromise post-vaccine — anaphylaxis protocol (IM adrenaline first-line).',
        'Persistent/high fever beyond expected window — evaluate for alternate source.',
      ],
      historyPearls: [
        'Timing is the diagnostic anchor families can report precisely.',
        'Document vaccine, lot, site, and prior adverse events for pharmacovigilance.',
      ],
    },
    pubmedQuery: 'vaccine reactogenicity fever adverse events evidence',
    drugQuery: 'epinephrine',
  },
  {
    id: 'kidney-detox',
    title: '“Kidney detox” and urine colour myths',
    shortTitle: 'Kidney detox myths',
    category: 'Infections & medicines',
    systemCategory: 'General & Fatigue',
    bodyRegion: 'Digestive',
    verdict: 'debunked',
    verdictLabel: 'Myth',
    cardSummary: 'Detox drinks and cleanses do not clean your kidneys. Healthy kidneys and liver already do that job around the clock.',
    icon: 'FlaskConical',
    patientSummary:
      'Healthy kidneys filter blood continuously — they do not need juice cleanses, detox teas, or cranberry megadoses to “flush toxins.” Pale-yellow urine with regular urination generally signals adequate hydration. Very dark, scant urine, blood, foam, swelling, or back/flank pain with fever are medical signals, not cleanse indications. Some supplements and NSAID overuse actually harm kidneys.',
    myth: '“Weekly kidney cleanses flush toxins; dark urine always means kidneys are failing and cranberry fixes UTIs.”',
    mythSourceNote: 'Detox marketing monetizes normal physiology; cranberry can reduce UTI recurrence in some groups but does not treat infection.',
    reality:
      'Kidney health rests on blood pressure, blood sugar, hydration appropriate to your situation, avoiding nephrotoxic overuse (NSAIDs, some supplements), and treating urinary infection properly when present. Urine color varies with fluids, vitamins (bright yellow with B vitamins), foods, and medicines.',
    realityDetail:
      'Proper UTI evaluation includes symptoms and testing; antibiotics are for confirmed/likely infection, while cranberry products at best modestly reduce recurrence in susceptible women and interact with warfarin in concentrated forms.',
    everydayMeaning:
      'Track urine amount, color changes, swelling, blood pressure context, and all supplements/NSAID use — bring the bottles list to your visit.',
    safeHomeCare: [
      'Drink fluids to thirst/regular pale-yellow urine unless clinician gave a fluid restriction (heart/kidney disease).',
      'Review NSAIDs, supplements, and herbal products with pharmacist/clinician.',
      'Do not delay care for burning urination with fever/flank pain — UTI can ascend to kidney.',
    ],
    avoid: [
      'Detox cleanses, high-dose vitamin/mineral “flushes,” or unregulated herbal diuretics.',
      'Daily NSAID use for minor pain without medical review (kidney, stomach, BP risks).',
      'Cranberry juice as substitute for assessment of frequent/painful urination with fever.',
    ],
    redFlags: [
      'Very little/no urine, marked swelling (face/legs), breathlessness, or confusion.',
      'Visible blood in urine, severe flank pain, fever with painful urination (kidney infection).',
      'Foamy urine persistently, severe nausea, itching, or muscle weakness.',
      'Dark/tea-colored urine after muscle injury/exercise with muscle pain (rhabdomyolysis risk).',
    ],
    seeDoctorSoon: [
      'Recurrent urinary symptoms, persistent color change, or rising blood pressure readings.',
      'New swelling of face/legs or unexplained fatigue with urine changes.',
    ],
    student: {
      oldcarts: {
        onset: 'Gradual vs acute urine change; infection symptoms, trauma, exercise?',
        location: 'Flank pain, suprapubic pain, edema distribution?',
        duration: 'Days–weeks pattern; urine output quantified?',
        character: 'Color (hematuria vs concentrated vs bilirubin), foam, odor; dysuria/frequency?',
        aggravatingRelieving: 'Fluids, NSAIDs, supplements; voiding pattern?',
        timing: 'Medication/supplement timeline?',
        severity: 'Associated fever, nausea, breathlessness, BP?',
      },
      differentials: [
        'UTI / pyelonephritis if dysuria + fever/flank pain',
        'Glomerular disease if hematuria + foam/edema/hypertension',
        'Dehydration/concentrated urine; pigmenturia (rhabdo, hemolysis)',
        'Nephrotoxin-related AKI (NSAIDs, ACEi/ARB + diuretic combos, supplements)',
        'Obstruction if anuria/palpable bladder/pain',
      ],
      clinicalRedFlagReasoning: [
        'Anuria + breathlessness/hyperkalemia signs — emergency AKI pathway.',
        'Tea-colored urine + muscle pain after exertion — CK, electrolytes, renal protection.',
      ],
      historyPearls: [
        'Supplement/herbal inventory is essential — “kidney cleanse” products can be nephrotoxic.',
        'Quantify urine output and review BP, diabetes, and recent contrast/illness exposures.',
      ],
    },
    pubmedQuery: 'kidney detox myth cranberry UTI evidence nephrotoxins',
    drugQuery: 'cranberry',
  },
  {
    id: 'antibiotic-resistance',
    title: 'Antibiotic resistance — finishing and sharing rules',
    shortTitle: 'Antibiotic resistance',
    category: 'Infections & medicines',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Whole Body',
    verdict: 'backed',
    verdictLabel: 'True',
    cardSummary: 'Taking antibiotics you do not need makes them stop working when you really do. Only take them when prescribed.',
    icon: 'ShieldAlert',
    patientSummary:
      'Antibiotics kill bacteria, not viruses, and bacteria learn to resist them. Resistance grows when antibiotics are taken unnecessarily, shared, saved for later, or bought over the counter without diagnosis. Modern guidance no longer pushes a fixed “always finish every tablet no matter what” slogan for every infection — courses should be as short as effective and reviewed with the prescriber. The safest rule: take exactly as prescribed, never share, and ask promptly if fever/illness is not improving.',
    myth: '“Finish all antibiotics always, share leftovers with family, and keep some ‘just in case’ — resistance is someone else’s problem.”',
    mythSourceNote: 'Leftover-sharing guarantees wrong drug/dose/duration and accelerates resistance.',
    reality:
      'Shorter, indication-specific courses (when evidence supports) reduce harm and resistance without worse outcomes for many infections. Deviating unilaterally mid-course is still unsafe — prescriber review is the stewardship step.',
    realityDetail:
      'Adverse effects (allergy, C. difficile diarrhoea, interactions) plus community resistance make every unnecessary course a net harm. Vaccination, hygiene, and diagnostic testing prevent infections antibiotics cannot.',
    everydayMeaning:
      'Bring your antibiotic name/start date to every visit. Report rash, severe diarrhoea, or no improvement — those change management.',
    safeHomeCare: [
      'Take prescribed dose/timing with food instructions as directed; set reminders.',
      'Return/store leftovers per pharmacy take-back guidance; never share.',
      'Ask prescriber/pharmacist before stopping early due to side effects.',
    ],
    avoid: [
      'Leftover, shared, or internet-bought antibiotics; “just in case” self-starting.',
      'Saving antibiotics after recovery or finishing a relative’s course.',
      'Skipping doses regularly or doubling up without advice.',
    ],
    redFlags: [
      'Severe allergic reaction: swelling, wheeze, widespread rash/blistering, faintness.',
      'Severe/watery/bloody diarrhoea during or after antibiotics, fever/cramps.',
      'No improvement or worsening after 48–72 hours on prescribed therapy.',
      'Signs of kidney/liver injury: very low urine, jaundice, confusion.',
    ],
    seeDoctorSoon: [
      'Any troublesome side effect — clinician can switch therapy safely.',
      'Recurrent infections needing repeated antibiotics (underlying cause review).',
    ],
    student: {
      oldcarts: {
        onset: 'Indication and start date; prescriber and culture results?',
        location: 'Target infection site vs systemic adverse effects?',
        duration: 'Day of course; expected duration reviewed?',
        character: 'Allergy vs intolerance phenotyping (immediate vs delayed)?',
        aggravatingRelieving: 'Dose adherence, interactions (warfarin, QT, pregnancy)?',
        timing: 'Onset of diarrhoea/rash relative to doses?',
        severity: 'Severity grading; dehydration/systemic features?',
      },
      differentials: [
        'Appropriate bacterial infection on targeted therapy',
        'Viral illness misattributed — stewardship review',
        'Drug adverse events: allergy, C. difficile, AKI, QT prolongation',
        'Resistant organism / wrong source — reassess diagnosis',
      ],
      clinicalRedFlagReasoning: [
        'Anaphylaxis signs — stop drug, emergency allergy pathway, document phenotype.',
        'Severe diarrhoea post-antibiotics — C. difficile testing, infection control.',
      ],
      historyPearls: [
        'Phenotype penicillin allergy carefully — most reported allergies tolerate de-labeling pathways.',
        'Review indication, culture, de-escalation, IV-to-oral switch, and total duration at every review.',
      ],
    },
    pubmedQuery: 'antibiotic resistance stewardship duration evidence',
    drugQuery: 'amoxicillin',
  },
  {
    id: 'menstrual-pain',
    title: 'Period pain — when “normal” needs checking',
    shortTitle: 'Period pain',
    category: 'Body signals & pain',
    systemCategory: 'General & Fatigue',
    bodyRegion: 'Digestive',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Period pain is common and often eases with heat and painkillers. Pain that disrupts your life deserves a check.',
    icon: 'Flower2',
    patientSummary:
      'Crampy lower-abdominal pain for 1–3 days around periods is common and often eases with heat, gentle movement, and pain relief taken early as directed. Pain that is new, steadily worsening year by year, occurs outside periods, causes fainting/vomiting, or prevents school/work despite treatment is not something to simply endure — endometriosis, fibroids, pelvic infection, and other causes need assessment.',
    myth: '“Severe period pain is always normal — just push through and never take anything.”',
    mythSourceNote: 'Normalization delays endometriosis diagnosis by years in many patients.',
    reality:
      'Primary dysmenorrhea (no pelvic pathology) responds to NSAIDs/hormonal therapy under guidance. Secondary dysmenorrhea clues — bloating/diarrhoea timing, dyspareunia, infertility, heavy bleeding, pain outside menses — redirect evaluation.',
    realityDetail:
      'A 2–3 cycle pain/bleeding/medicine diary transforms the visit: severity 1–10 daily, days missed, flow, clots, associated symptoms, and what helped. Bring contraception/pregnancy context and anemia symptoms.',
    everydayMeaning:
      'Track cycles in a diary rather than relying on memory. Missing activities repeatedly or needing escalating painkillers are visit-worthy data.',
    safeHomeCare: [
      'Heat pack on lower abdomen/back; gentle stretching/walking as tolerated.',
      'NSAID/paracetamol per label started early in pain window if safe for you.',
      'Rest, fluids, nutrient-dense meals; limit alcohol/nicotine which can worsen cramps for some.',
    ],
    avoid: [
      'Delaying months of disabling pain without assessment.',
      'Exceeding NSAID label limits or combining duplicate products.',
      'Ignoring very heavy bleeding (soaking pads hourly, large clots, pallor/fatigue).',
    ],
    redFlags: [
      'Sudden severe one-sided pelvic pain, fever, vomiting, fainting (ectopic/rupture/infection).',
      'Positive pregnancy test with bleeding/pain — urgent assessment.',
      'Very heavy bleeding, severe dizziness/pallor, or pain unrelieved by usual measures.',
      'New foul discharge, fever, or pain after recent procedure/insertion.',
    ],
    seeDoctorSoon: [
      'Pain worsening over cycles, pain between periods, or pain with sex/bowel/bladder.',
      'Periods >7 days, flooding, or iron-deficiency symptoms.',
    ],
    student: {
      oldcarts: {
        onset: 'Menarche pattern vs secondary worsening; cycle regularity?',
        location: 'Midline cramps radiation to back/thighs; one-sided?',
        duration: 'Hours–days per cycle; bleeding days/flow quantified?',
        character: 'Crampy vs sharp; clots, flooding (pads/hour)?',
        aggravatingRelieving: 'Heat, NSAIDs timing/dose, hormonal therapy; activity?',
        timing: 'Onset hours before flow; ovulatory pain distinct?',
        severity: '1–10, missed school/work days, vomiting/fainting?',
      },
      differentials: [
        'Primary dysmenorrhea',
        'Endometriosis; adenomyosis; fibroids',
        'Pelvic inflammatory disease; ovarian cyst complications',
        'Ectopic pregnancy if amenorrhea + pain/bleeding',
      ],
      clinicalRedFlagReasoning: [
        'Acute one-sided pain + syncope/amenorrhea — ectopic pathway same day.',
        'Secondary progressive dysmenorrhea — gynecology referral/imaging pathway, not repeated reassurance.',
      ],
      historyPearls: [
        'Quantify bleeding (pads/tampons, clots size, flooding) — “heavy” is uninterpretable alone.',
        'Screen dyspareunia, dyschezia, infertility, and cyclical systemic symptoms for endometriosis.',
      ],
    },
    pubmedQuery: 'dysmenorrhea menstrual pain endometriosis evaluation guidelines',
    drugQuery: 'ibuprofen',
  },
  {
    id: 'urinary-symptoms',
    title: 'Burning urination and UTI myths',
    shortTitle: 'UTI symptoms',
    category: 'Infections & medicines',
    systemCategory: 'Infectious & ENT',
    bodyRegion: 'Digestive',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Burning when you pass urine, or needing to go often. Often a simple infection — get tested instead of guessing.',
    icon: 'Droplet',
    patientSummary:
      'Burning when urinating, urgency, frequency, and cloudy/foul urine often indicate a urinary tract infection, but kidney stones, dehydration, vaginitis, and sexually transmitted infections can mimic it. Drinking water helps comfort but does not cure bacterial UTI — antibiotics chosen by a clinician (guided by urine testing) do. Fever, back/flank pain, vomiting, or blood in urine suggests kidney involvement and needs prompt care.',
    myth: '“Drink tons of water or cranberry juice and it will flush the infection out — white cells in urine always mean antibiotics.”',
    mythSourceNote: 'Water/cranberry do not sterilize urine; asymptomatic bacteriuria usually should not be treated except pregnancy/procedures.',
    reality:
      'Diagnosis combines symptoms with urinalysis/culture in most cases. Cranberry may modestly reduce recurrence in some women but does not treat active infection. Over-hydration beyond thirst does not “flush” bacteria reliably.',
    realityDetail:
      'Recurrent UTI (≥2 in 6 months or ≥3/year) warrants review of contributors: sexual activity patterns, contraception (spermicide/diaphragm), constipation, diabetes, stones, incomplete emptying, and post-menopausal changes.',
    everydayMeaning:
      'Note onset, fever/flank pain, blood, discharge/itching, new sexual exposures, medicines, and fluid intake. Bring urine sample timing questions to the visit.',
    safeHomeCare: [
      'Regular fluids to thirst/pale urine unless restricted; void completely and promptly when urge arises.',
      'Wipe front-to-back; urinate after intercourse if that is your routine; avoid holding urine for hours.',
      'Pain relief per label for discomfort while awaiting assessment.',
    ],
    avoid: [
      'Leftover antibiotics or others’ UTI medicines; delaying care  with fever/flank pain.',
      'Cranberry as treatment substitute; scented “UTI washes” irritating urethra/vagina.',
      'Excessive forced water (can dilute urine tests and, rarely, cause hyponatremia).',
    ],
    redFlags: [
      'Fever/chills, flank/back pain, nausea/vomiting (possible pyelonephritis).',
      'Visible blood in urine with clots, severe pain, or inability to urinate.',
      'Confusion, severe weakness, or breathlessness — sepsis signs, especially older adults.',
      'Symptoms in pregnancy, diabetes, immunosuppression, or known kidney abnormality.',
    ],
    seeDoctorSoon: [
      'Symptoms >24–48 hours, recurring episodes, or no improvement on treatment.',
      'Male urinary symptoms (always needs assessment).',
    ],
    student: {
      oldcarts: {
        onset: 'Abrupt dysuria; sexual exposures, new hygiene products, antibiotics?',
        location: 'Suprapubic vs flank pain; urethral vs vaginal symptoms?',
        duration: 'Hours–days; prior UTI frequency?',
        character: 'Burning, urgency, frequency, hematuria, discharge/itch?',
        aggravatingRelieving: 'Fluids, voiding, irritants; analgesic response?',
        timing: 'Post-coital pattern; nocturia?',
        severity: 'Fever, vomiting, systemic upset?',
      },
      differentials: [
        'Acute bacterial cystitis; pyelonephritis',
        'Vaginitis (candida, BV, trichomonas) mimicking UTI',
        'Urethritis/STI; prostatitis in men',
        'Interstitial cystitis/bladder pain syndrome (chronic, sterile)',
        'Nephrolithiasis',
      ],
      clinicalRedFlagReasoning: [
        'Fever + flank tenderness + vomiting — pyelonephritis pathway (cultures, imaging if obstructed/septic).',
        'Asymptomatic bacteriuria: treat only in pregnancy/pre-procedure contexts per guidelines.',
      ],
      historyPearls: [
        'Distinguish internal dysuria (bladder) from external (vulvar) — syndromic clues differ.',
        'Recurrence review: spermicide use, constipation, hydration, estrogen status, stones.',
      ],
    },
    pubmedQuery: 'urinary tract infection diagnosis treatment guidelines cranberry',
    drugQuery: 'nitrofurantoin',
  },
  {
    id: 'allergy-vs-cold',
    title: 'Allergies vs colds — reading the pattern',
    shortTitle: 'Allergy vs cold',
    category: 'Body signals & pain',
    systemCategory: 'Cardio & Chest',
    bodyRegion: 'Chest & Breathing',
    verdict: 'context',
    verdictLabel: 'It depends',
    cardSummary: 'Itchy eyes and sneezing usually mean allergies; fever and body aches usually mean a cold. The pattern tells them apart.',
    icon: 'Leaf',
    patientSummary:
      'Allergies tend to cause itchy, watery eyes and nose, sneezing fits, and clear mucus that follows pollen, dust, pets, or seasons — without fever. Colds cause sore throat, thicker mucus, body aches, and sometimes low fever over several days, regardless of exposure. Many people have both. Antihistamines and nasal steroid sprays help allergies when used correctly over time; antibiotics do not treat either.',
    myth: '“Green mucus always means bacterial infection needing antibiotics, and allergies never cause cough/fever-like tiredness.”',
    mythSourceNote: 'Mucus color reflects immune cells, not a bacterial diagnosis.',
    reality:
      'Pattern, exposure timing, itch predominance, fever, and duration discriminate: viral colds improve in 7–10 days; allergy persists with exposure and lacks fever. Asthma overlap (wheeze, chest tightness) changes management.',
    realityDetail:
      'Nasal steroid technique (outward aim, daily use) determines benefit. Allergen avoidance (pollen windows closed, dust-mite measures, pet bedroom exclusion) complements medicines for persistent cases.',
    everydayMeaning:
      'Keep an exposure-symptom diary for 2 weeks: pollen/dust/pets, itch vs sore throat, fever readings, medicines taken. Patterns are diagnostic.',
    safeHomeCare: [
      'Saline rinse/spray for both allergy and cold congestion.',
      'For allergy pattern: oral antihistamine per label; intranasal steroid daily as directed (aim outward).',
      'For cold pattern: rest, fluids, pain relief per label; avoid duplicate combination products.',
    ],
    avoid: [
      'Antibiotics for mucus color alone; prolonged decongestant sprays (>3–5 days rebound congestion).',
      'Sedating antihistamines before driving/work requiring alertness without assessing drowsiness.',
      'Stopping nasal steroids after 2 days and judging them ineffective — benefit builds over days.',
    ],
    redFlags: [
      'Wheezing, chest tightness, difficulty breathing, or lips/tongue swelling.',
      'Fever >3 days/high fever, severe facial pain/swelling, or symptoms worsening after improvement.',
      'One-sided nasal blockage with bloody discharge, or vision changes/eye pain.',
      'Severe headache/neck stiffness with fever (not allergy).',
    ],
    seeDoctorSoon: [
      'Symptoms >10 days without improvement, or recurring monthly “colds.”',
      'Asthma symptoms, sleep disruption from congestion, or medicine side effects.',
    ],
    student: {
      oldcarts: {
        onset: 'Exposure-linked vs infectious prodrome; seasonality?',
        location: 'Nasal/ocular itch vs pharyngeal/lower airway?',
        duration: 'Allergy: exposure-hours to weeks; cold: 7–10 day arc?',
        character: 'Sneeze fits, watery rhinorrhea, postnasal cough vs sore throat, myalgia?',
        aggravatingRelieving: 'Pollen/dust/pets, lying flat; antihistamine/saline response?',
        timing: 'Morning dust-mite pattern vs viral progression?',
        severity: 'Sleep/work impairment; fever curve?',
      },
      differentials: [
        'Allergic rhinitis (± conjunctivitis); non-allergic rhinitis',
        'Viral URTI; acute bacterial sinusitis (persistent/severe/double-worsening)',
        'Asthma overlap; viral-induced wheeze',
        'Anaphylaxis if systemic allergic features',
      ],
      clinicalRedFlagReasoning: [
        'Wheeze/hypoxia — asthma pathway, not rhinitis treatment alone.',
        'Persistent >10d, severe onset, or biphasic worsening — bacterial sinusitis criteria.',
      ],
      historyPearls: [
        'Itch (nose/eyes/palate) is the allergy discriminator patients under-report.',
        'Ask decongestant spray duration — rhinitis medicamentosa is iatrogenic.',
      ],
    },
    pubmedQuery: 'allergic rhinitis vs common cold diagnosis management guidelines',
    drugQuery: 'fluticasone nasal',
  },
];

export const VERDICT_STYLES: Record<string, { badge: string; label: string }> = {
  debunked: { badge: 'border-danger/30 bg-danger-soft text-danger', label: 'Myth' },
  context: { badge: 'border-warn/30 bg-warn-soft text-warn', label: 'It depends' },
  backed: { badge: 'border-good/30 bg-good-soft text-good', label: 'True' },
};

export function moduleById(id: string) {
  return MODULES.find((m) => m.id === id);
}
