// ══════════════════════════════════════════════════════════════════════════════
//  GAME CONTROLLER
// ══════════════════════════════════════════════════════════════════════════════
const G = {
  startNewGame(){
    resetState();
    UI.buildTitleStages();
    UI.showScreen('application','Preparing Application...');
  },

  continueGame(){
    if(!loadState()) return;
    UI.buildTitleStages();
    this.enterStage(STATE.stageIndex);
  },

  submitApplication(){
    const name   = document.getElementById('app-name').value.trim();
    const school = document.getElementById('app-school').value.trim();
    if(!name){ UI.toast('Enter your byline!'); return; }
    STATE.playerName = name;
    STATE.school     = school || 'The School Press';
    STATE.stageIndex = 1;
    saveState();
    this.enterStage(1);
  },

  enterStage(idx){
    const stage    = STAGES[idx];
    const stageKey = stage.key;
    STATE.currentStageKey = stageKey;
    STATE.idealAngle      = PRESSCON_DATA[stageKey]?.idealAngle || 'political';
    STATE.notes      = [];
    STATE.placedCards = {};

    UI.buildTitleStages();

    // Each stage gets one training session the first time it's entered
    const stageAlreadyStarted = STATE.trainingRound >= idx;
    if(!stageAlreadyStarted){
      Training.start(idx);
    } else {
      PC.start(stageKey);
    }
  },

  // Called by presscon.js end → qa → writing → submit
  submitArticle(){
    const r = Scoring.calculate();
    STATE.lastResult = r;

    // Generate leaderboard
    const leaderboard = Competitors.generate(STATE.currentStageKey, r.final);
    STATE.lastLeaderboard = leaderboard;
    const player = leaderboard.find(e=>e.isPlayer);
    const qualified = player && player.rank <= 3;

    this.showResults(r, leaderboard, qualified);
  },

  showResults(r, leaderboard, qualified){
    const stageIdx = STAGES.findIndex(s=>s.key===STATE.currentStageKey);
    document.getElementById('res-badge').textContent       = STAGES[stageIdx].short;
    document.getElementById('res-stage-title').textContent = STAGES[stageIdx].name;
    document.getElementById('rsc-total').textContent       = r.final;
    document.getElementById('rsc-angle').textContent       = 'Angle: '+r.dominant.replace('_',' ');
    document.getElementById('results-feedback').textContent = Scoring.feedback(r.final/160, STATE.currentStageKey);

    setTimeout(()=>{
      document.getElementById('bar-order').style.width    = Math.min(100,Math.round(r.order/100*100))+'%';
      document.getElementById('bar-angle').style.width    = Math.min(100,Math.round(r.angle/40*100))+'%';
      document.getElementById('bar-coverage').style.width = Math.min(100,Math.round(r.coverage/20*100))+'%';
    }, 150);
    document.getElementById('val-order').textContent    = r.order+'/100';
    document.getElementById('val-angle').textContent    = r.angle+'/40';
    document.getElementById('val-coverage').textContent = r.coverage+'/20';

    if(r.bonus>0){
      document.getElementById('sbar-bonus-row').style.display='flex';
      document.getElementById('bar-bonus').style.width = Math.min(100,r.bonus)+'%';
      document.getElementById('val-bonus').textContent = '+'+r.bonus;
    } else {
      document.getElementById('sbar-bonus-row').style.display='none';
    }

    Competitors.renderLeaderboard(leaderboard,'leaderboard');

    const actionsEl = document.getElementById('results-actions');
    actionsEl.innerHTML = '';
    const proceedBtn = document.createElement('button');
    proceedBtn.className = 'btn-press full';
    proceedBtn.textContent = 'VIEW AWARDING CEREMONY →';
    proceedBtn.onclick = ()=>Awards.show(leaderboard, STATE.currentStageKey, qualified);
    actionsEl.appendChild(proceedBtn);

    UI.showScreen('results','Calculating Results...');
  },

  advanceStage(){
    const newIdx = STATE.stageIndex + 1;
    if(newIdx >= STAGES.length) return;
    STATE.completedStages.push(STATE.currentStageKey);
    STATE.stageIndex = newIdx;
    saveState();
    this.enterStage(newIdx);
  },

  retryCurrentStage(){
    // Reset training round to force re-training for this stage
    STATE.trainingRound = STATE.stageIndex - 1;
    saveState();
    Training.start(STATE.stageIndex);
  },

  goToTitle(){
    saveState();
    UI.buildTitleStages();
    UI.showScreen('title','');
  },

  proceedAfterTraining(){ Training.proceed(); },
};

// ── Wire up DOM handlers that reference G ──
// These are called from inline onclick in HTML
G.noteCurrentLine  = ()=>PC.noteCurrentLine();
G.advanceDialogue  = ()=>PC.advance();
G.noteQAAnswer     = ()=>QA.noteAnswer();
G.skipQANote       = ()=>QA.skip();
G.proceedToWriting = ()=>QA.proceed();

// ── Init on load ──
window.addEventListener('DOMContentLoaded', ()=>{
  if(hasSave()) loadState();
  UI.buildTitleStages();
});
