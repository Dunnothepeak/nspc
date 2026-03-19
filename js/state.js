// ══════════════════════════════════════════════════════════════════════════════
//  GAME STATE
// ══════════════════════════════════════════════════════════════════════════════
const STATE = {
  playerName:  'Reporter',
  school:      'The School Press',
  stageIndex:  0,   // 0=application,1=sub_spc,2=dspc,3=rspc,4=nspc
  completedStages: [],
  stats: { writing:1, speed:1, observation:1, composure:1, intuition:1 },
  skills: [],       // array of skill ids
  notes: [],        // NoteData objects for current competition round
  placedCards: {},  // blockType -> NoteData
  trainingRound: 0,
  currentStageKey: 'sub_spc',
  lastResult: null,
  lastLeaderboard: [],
  idealAngle: 'political',
};

function saveState(){
  try { localStorage.setItem('nspc_save', JSON.stringify(STATE)); } catch(e){}
}
function loadState(){
  try {
    const s = localStorage.getItem('nspc_save');
    if(s){ Object.assign(STATE, JSON.parse(s)); return true; }
  } catch(e){}
  return false;
}
function resetState(){
  STATE.playerName='Reporter'; STATE.school='The School Press';
  STATE.stageIndex=0; STATE.completedStages=[];
  STATE.stats={writing:1,speed:1,observation:1,composure:1,intuition:1};
  STATE.skills=[]; STATE.notes=[]; STATE.placedCards={};
  STATE.trainingRound=0; STATE.currentStageKey='sub_spc';
  STATE.lastResult=null; STATE.lastLeaderboard=[];
  saveState();
}
function hasSave(){ return !!localStorage.getItem('nspc_save'); }
