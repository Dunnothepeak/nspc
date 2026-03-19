// ══════════════════════════════════════════════════════════════════════════════
//  STAGE DEFINITIONS
// ══════════════════════════════════════════════════════════════════════════════
const STAGES = [
  { key:'application', name:'Application',    short:'APP',  competitorCount:0  },
  { key:'sub_spc',     name:'Sub-Office SPC', short:'SPC',  competitorCount:14 },
  { key:'dspc',        name:'DSPC',           short:'DSPC', competitorCount:18 },
  { key:'rspc',        name:'RSPC',           short:'RSPC', competitorCount:22 },
  { key:'nspc',        name:'NSPC',           short:'NSPC', competitorCount:30 },
];

// ══════════════════════════════════════════════════════════════════════════════
//  COMPETITOR NAME POOLS (per stage)
// ══════════════════════════════════════════════════════════════════════════════
const COMPETITOR_POOLS = {
  // Application stage — random Filipino names
  application: [
    'Ana Reyes','Marco Santos','Lea Villanueva','Carlo dela Cruz','Maria Fajardo',
    'Jose Mercado','Bea Navarro','Paolo Aguilar','Christine Lim','Ryan Abad',
    'Isabel Torres','Jan Mendoza','Kyla Bautista','Dante Ocampo',
  ],

  // Sub-Office SPC — barangays of Talisay, Batangas
  sub_spc: [
    'Brgy. Aya','Brgy. Balas','Brgy. Banga','Brgy. Buco','Brgy. Caloocan',
    'Brgy. Leynes','Brgy. Miranda','Brgy. Quiling','Brgy. Sampaloc',
    'Brgy. San Guillermo','Brgy. Santa Maria','Brgy. Tranca','Brgy. Tumaway',
    'Poblacion Brgy. 1','Poblacion Brgy. 2','Poblacion Brgy. 3',
    'Poblacion Brgy. 4','Poblacion Brgy. 5',
  ],

  // DSPC — municipalities of Batangas
  dspc: [
    'Agoncillo','Alitagtag','Balayan','Balete','Bauan','Calatagan',
    'Cuenca','Ibaan','Laurel','Lemery','Lian','Lobo','Mabini',
    'Malvar','Mataasnakahoy','Nasugbu','Padre Garcia','Rosario',
    'San Jose','San Juan','San Luis','San Nicolas','San Pascual',
    'Sta. Teresita','Taal','Taysan','Tingloy','Tuy',
  ],

  // RSPC — other provinces of CALABARZON
  rspc: [
    'Cavite Delegation','Laguna Delegation','Quezon Delegation',
    'Rizal Delegation','Batangas City Press','Lipa City Press',
    'Tanauan City Press','Santo Tomas Press','Cavite City Press',
    'Calamba City Press','San Pablo Press','Sta. Rosa Press',
    'Bacoor City Press','Imus City Press','Dasmariñas Press',
    'Lucena City Press','Tayabas City Press','Antipolo Press',
    'Biñan Press','Cabuyao Press','San Jose del Monte Press',
    'Meycauayan Press',
  ],

  // NSPC — regions of the Philippines
  nspc: [
    'NCR Delegation','CAR Delegation','Region I Delegation','Region II Delegation',
    'Region III Delegation','Region IV-B Delegation','Region V Delegation',
    'Region VI Delegation','Region VII Delegation','Region VIII Delegation',
    'Region IX Delegation','Region X Delegation','Region XI Delegation',
    'Region XII Delegation','Region XIII Delegation','BARMM Delegation',
    'Region I-A (Ilocos Norte)','Region I-B (Ilocos Sur)',
    'Region II-A (Cagayan)','Region II-B (Isabela)',
    'Region III-A (Bulacan)','Region III-B (Pampanga)',
    'Region IV-A East','Region VI-A (Iloilo)','Region VI-B (Bacolod)',
    'Region VII-A (Cebu)','Region XI-A (Davao City)','Region XII-A (GenSan)',
    'CARAGA Delegation','BARMM-Maguindanao',
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
//  PRESS CONFERENCE DATA
// ══════════════════════════════════════════════════════════════════════════════
const PRESSCON_DATA = {
  sub_spc: {
    idealAngle: 'political',
    speakers: [
      { id:'mayor',     name:'Mayor dela Cruz', avatar:'M', color:'#8b1a1a' },
      { id:'councilor', name:'Cncl. Reyes',     avatar:'C', color:'#b8962e' },
      { id:'vendor',    name:'Nena (Vendor)',   avatar:'N', color:'#2d6a4f' },
    ],
    lines: [
      { speaker:'mayor',     text:'Good morning. Today marks a historic day for our city. I am proud to sign into law the Anti-Corruption Ordinance of 2025.',                                       angle:'political',     hint:'lead'           },
      { speaker:'mayor',     text:'This ordinance mandates full public disclosure of assets for all city officials and their immediate families within 30 days.',                                     angle:'political',     hint:'supporting_lead' },
      { speaker:'councilor', text:'The council has been pushing for this for three terms. It is long overdue. We have full council support behind this measure.',                                     angle:'political',     hint:'body'           },
      { speaker:'mayor',     text:'Violations will be subject to automatic suspension pending investigation — no exceptions, not even for the mayor\'s office.',                                     angle:'political',     hint:'body'           },
      { speaker:'vendor',    text:'I have been operating my stall here for 12 years. Maybe now city contracts will go to people who actually deserve them.',                                         angle:'human_interest',hint:'body'           },
      { speaker:'mayor',     text:'The ordinance takes effect 30 days after publication in the official city gazette. Enforcement begins immediately thereafter.',                                   angle:'political',     hint:'additional_info' },
    ],
    qaPool: [
      { question:'What penalties await officials who fail to comply?',                     angle:'political',     hint:'body',           answer:'Non-compliance triggers a 30-day suspension without pay, followed by full administrative investigation. Repeat offenders face dismissal and criminal charges.' },
      { question:'How does this affect small business owners bidding for city contracts?', angle:'human_interest',hint:'body',           answer:'All bids will be publicly posted and evaluated by an independent panel. Small businesses with no political connections now have a fairer shot at city projects.' },
      { question:'What is the projected economic impact on the city budget?',              angle:'economic',      hint:'additional_info',answer:'The finance committee estimates eliminating ghost projects and overpriced contracts could recover up to ₱40 million annually for the city coffers.' },
    ],
    headlineText:'Mayor dela Cruz signs anti-corruption ordinance — first in 20 years',
  },

  dspc: {
    idealAngle: 'economic',
    speakers: [
      { id:'sec',     name:'Sec. Lim',       avatar:'S', color:'#b8962e' },
      { id:'farmer',  name:'Pedro (Farmer)', avatar:'P', color:'#2d6a4f' },
      { id:'analyst', name:'Analyst Cruz',   avatar:'A', color:'#8b1a1a' },
    ],
    lines: [
      { speaker:'sec',     text:'The Department announces the Rural Credit Expansion Program — ₱2 billion allocated across 12 provinces to support smallholder farmers.',             angle:'economic',      hint:'lead'           },
      { speaker:'sec',     text:'Interest rates are capped at 3% annually — far below the commercial bank rate averaging 18% today.',                                                 angle:'economic',      hint:'supporting_lead' },
      { speaker:'farmer',  text:'My family lost our land to debt after typhoon Odette. This program could change everything for farmers like us.',                                    angle:'human_interest',hint:'body'           },
      { speaker:'analyst', text:'Market projections suggest a 1.2 percentage point boost to agricultural GDP within two years, assuming efficient implementation.',                   angle:'economic',      hint:'body'           },
      { speaker:'sec',     text:'Applications open next month at all regional offices. Priority goes to farmers who lost assets in the last three typhoon seasons.',                  angle:'economic',      hint:'additional_info' },
    ],
    qaPool: [
      { question:'How will the government prevent fraud and fund misuse?',       angle:'political',     hint:'additional_info',answer:'A dedicated COA audit team will conduct quarterly reviews. All disbursements over ₱500,000 require dual approval and are publicly logged.' },
      { question:'What does this mean for rural household income?',              angle:'human_interest',hint:'body',           answer:'Economists estimate an average 35% increase in net farm income for participating households within their first planting season under the program.' },
      { question:'What is the total program budget and its funding breakdown?',  angle:'economic',      hint:'supporting_lead',answer:'The initial allocation is ₱2 billion, with a scheduled review for a ₱500 million supplemental fund pending Senate approval next quarter.' },
    ],
    headlineText:'₱2-billion rural credit fund launched for farmers hit by typhoons',
  },

  rspc: {
    idealAngle: 'human_interest',
    speakers: [
      { id:'director',   name:'Dir. Santos',   avatar:'D', color:'#8b1a1a' },
      { id:'student',    name:'Ana (Scholar)', avatar:'A', color:'#2d6a4f' },
      { id:'principal',  name:'Prin. Tan',     avatar:'T', color:'#b8962e' },
    ],
    lines: [
      { speaker:'director',  text:'DepEd today launches the First Generation Scholars Program — full tuition coverage for 50,000 students whose parents never attended college.',           angle:'human_interest',hint:'lead'           },
      { speaker:'student',   text:'My mother never finished Grade 6. She cried when I told her I might be able to study for free. This is not just my dream — it is hers.',              angle:'human_interest',hint:'supporting_lead' },
      { speaker:'director',  text:'Each scholar receives a monthly living allowance of ₱3,500 plus free textbooks and school supplies annually.',                                          angle:'economic',      hint:'body'           },
      { speaker:'principal', text:'We have 40 qualifying students in our school alone. A dedicated guidance lane opens Monday specifically for program applicants.',                       angle:'human_interest',hint:'body'           },
      { speaker:'director',  text:'Applications open on the 15th at all public school registrars and online through the DepEd portal.',                                                   angle:'general',       hint:'additional_info' },
    ],
    qaPool: [
      { question:'How were the 50,000 slots distributed across regions?',       angle:'political',     hint:'additional_info',answer:'Allocation follows PSA poverty incidence data. Regions VIII, IX, and BARMM receive the largest share — roughly 60% of total slots.' },
      { question:'Can you describe the impact on a specific student?',          angle:'human_interest',hint:'body',           answer:'Ana ranked 3rd in her class but was about to defer enrollment to support her siblings. This scholarship changes that trajectory entirely.' },
      { question:'What is the total annual cost and funding source?',           angle:'economic',      hint:'body',           answer:'Total annual cost is ₱4.2 billion from the national education budget and a ₱1.1 billion World Bank grant covering five years.' },
    ],
    headlineText:'DepEd opens 50,000 scholarships for first-generation college students',
  },

  nspc: {
    idealAngle: 'political',
    speakers: [
      { id:'president', name:'President Abad', avatar:'P', color:'#8b1a1a' },
      { id:'senator',   name:'Sen. Villanueva',avatar:'V', color:'#b8962e' },
      { id:'activist',  name:'Lea (Activist)', avatar:'L', color:'#2d6a4f' },
    ],
    lines: [
      { speaker:'president',text:'I am signing the Freedom of Information Act today — a promise to every Filipino who has ever been told their government\'s records are not their business.',angle:'political',    hint:'lead'           },
      { speaker:'president',text:'All government agencies and LGUs must respond to information requests within 15 working days.',                                                            angle:'political',    hint:'supporting_lead' },
      { speaker:'senator',  text:'This has been 30 years in the making. Six presidents have come and gone. Today, it finally becomes the law of the land.',                                angle:'political',    hint:'body'           },
      { speaker:'activist', text:'My organization has been filing requests that disappear into black holes for a decade. This law gives teeth to what we have always demanded.',            angle:'human_interest',hint:'body'          },
      { speaker:'president',text:'Malicious refusal to disclose will be treated as a criminal offense. There will be no safe harbor for obstruction.',                                     angle:'political',    hint:'body'           },
      { speaker:'president',text:'Implementing rules will be issued within 90 days. A dedicated FOI portal goes live simultaneously.',                                                     angle:'political',    hint:'additional_info' },
    ],
    qaPool: [
      { question:'What information remains exempt from disclosure?',              angle:'political',    hint:'additional_info',answer:'National security data, personal privacy records, and attorney-client privileged information remain exempt. A full list of exemptions is annexed to the law.' },
      { question:'How does this affect ordinary citizens filing for records?',    angle:'human_interest',hint:'body',          answer:'Citizens can file without a lawyer or explaining their reason. The process is designed to be as simple as sending an email through the FOI portal.' },
      { question:'What is the fiscal impact on government agencies?',             angle:'economic',     hint:'additional_info',answer:'The budget office estimates ₱800 million annually for infrastructure, portal maintenance, training, and compliance officers across all agencies.' },
    ],
    headlineText:'President signs Freedom of Information Act after 30-year wait',
  },
};

// ══════════════════════════════════════════════════════════════════════════════
//  TRAINING DATA
// ══════════════════════════════════════════════════════════════════════════════
const TRAINING_DATA = [
  {
    adviserText: 'The structure is off. The most important news should appear first. Your lead buries the main event.',
    hint: 'The adviser means: put the most newsworthy note (who did what) in the Lead block, not lower.',
    choices: [
      { text: 'Move a quote from an official up to the headline block.',            correct: false },
      { text: 'Place the note that answers WHO and WHAT directly in the Lead.',     correct: true  },
      { text: 'Add more notes to the body section to fill space.',                  correct: false },
    ],
    statGain: 'writing', skillChance: 'inverted_pyramid',
  },
  {
    adviserText: 'Your angle is inconsistent. The headline says one thing, but the body argues another. Pick a lane.',
    hint: 'Make sure the majority of your placed notes share the same angle_tag.',
    choices: [
      { text: 'Remove the Q&A note — it is from a different angle.',                   correct: false },
      { text: 'Ensure most placed notes share the same angle tag.',                     correct: true  },
      { text: 'Add a human interest note to balance the political angle.',              correct: false },
    ],
    statGain: 'intuition', skillChance: '5w_focus',
  },
  {
    adviserText: 'You are leaving blocks empty. A complete news article fills all five sections.',
    hint: 'Fill every article block before submitting — the coverage score requires all 5 to be filled.',
    choices: [
      { text: 'The headline and lead are what matters most — the rest is optional.',    correct: false },
      { text: 'Use all 10 note slots during the press conference.',                     correct: false },
      { text: 'Drag a note into every block: Headline, Lead, Supporting Lead, Body, and Additional Info.', correct: true },
    ],
    statGain: 'writing', skillChance: null,
  },
  {
    adviserText: 'You answered the Q&A but did not use the information. A good journalist uses every source.',
    hint: 'Note the Q&A answer and place it in the body or additional info block for a score bonus.',
    choices: [
      { text: 'The Q&A answer should only go in the headline.',                         correct: false },
      { text: 'Skip Q&A questions — they are a distraction.',                           correct: false },
      { text: 'Note the Q&A answer and place it somewhere in your article.',            correct: true  },
    ],
    statGain: 'observation', skillChance: 'quote_handler',
  },
];

// ══════════════════════════════════════════════════════════════════════════════
//  SKILLS
// ══════════════════════════════════════════════════════════════════════════════
const SKILLS_DATA = {
  inverted_pyramid: { name:'Inverted Pyramid', desc:'Order ×1.25',           effect:'order_mult',      value:1.25 },
  '5w_focus':       { name:'5W Focus',         desc:'Angle +10 if dominant', effect:'angle_bonus',     value:10   },
  punch_lead:       { name:'Punch Lead',        desc:'Lead bonus ×1.5',      effect:'lead_bonus',      value:1.5  },
  quote_handler:    { name:'Quote Handler',     desc:'Q&A notes +6 each',    effect:'qa_bonus',        value:6    },
  deadline_rush:    { name:'Deadline Rush',     desc:'+12 spare notes',      effect:'spare_bonus',     value:12   },
  source_balance:   { name:'Source Balance',    desc:'+14 mixed angles',     effect:'balance_bonus',   value:14   },
  summary_lead:     { name:'Summary Lead',      desc:'Coverage ×1.3',        effect:'cov_mult',        value:1.3  },
  transition_flow:  { name:'Transition Flow',   desc:'+7/chain block',       effect:'chain_bonus',     value:7    },
};

const BLOCK_TYPES = ['headline','lead','supporting_lead','body','additional_info'];
