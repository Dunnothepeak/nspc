// ══════════════════════════════════════════════════════════════════════════════
//  TRAINING
// ══════════════════════════════════════════════════════════════════════════════
const Training = {
  targetStageIdx: 1,
  submitted: false,

  start(targetStageIdx){
    this.targetStageIdx = targetStageIdx;
    this.submitted = false;

    const stageKey = STAGES[targetStageIdx].key;
    const pcData   = PRESSCON_DATA[stageKey];
    const td       = TRAINING_DATA[Math.min(STATE.trainingRound, TRAINING_DATA.length-1)];

    STATE.currentStageKey = stageKey;
    STATE.idealAngle      = pcData.idealAngle;

    document.getElementById('train-badge').textContent = STAGES[targetStageIdx].short;
    document.getElementById('train-title').textContent = 'Training — '+STAGES[targetStageIdx].name;
    document.getElementById('adviser-text').textContent = 'Arrange this press conference article as best you can. I will give feedback after.';
    document.getElementById('hint-section').style.display = 'none';
    document.getElementById('hint-choices').innerHTML     = '';
    document.getElementById('training-result').style.display = 'none';
    document.getElementById('btn-proceed-training').style.display = 'none';

    // Build notes from press con lines
    STATE.notes = pcData.lines.map((l,i)=>({
      id:'n'+i, text:l.text, angle_tag:l.angle, block_hint:l.hint, from_qa:false,
    }));

    UI.updateStatsBar();
    Writing.startTraining();
    UI.showScreen('training','Training Session...');
  },

  onSubmit(){
    if(this.submitted) return;
    this.submitted = true;

    const td = TRAINING_DATA[Math.min(STATE.trainingRound, TRAINING_DATA.length-1)];
    document.getElementById('adviser-text').textContent = td.adviserText;
    document.getElementById('hint-section').style.display = 'flex';

    const choicesEl = document.getElementById('hint-choices');
    choicesEl.innerHTML = td.choices.map((c,i)=>`
      <div class="hint-choice" id="hc-${i}" onclick="Training.selectChoice(${i})">
        <div class="hint-choice-text">${c.text}</div>
      </div>`).join('');
  },

  selectChoice(idx){
    const resultEl = document.getElementById('training-result');
    if(resultEl.style.display!=='none') return;

    const td     = TRAINING_DATA[Math.min(STATE.trainingRound, TRAINING_DATA.length-1)];
    const choice = td.choices[idx];

    document.querySelectorAll('.hint-choice').forEach((el,i)=>{
      if(i===idx) el.classList.add('selected');
    });

    resultEl.style.display = 'block';
    resultEl.className     = 'training-result '+(choice.correct?'correct':'wrong');

    document.getElementById('tr-title').textContent = choice.correct ? '✓ CORRECT' : '✗ NOT QUITE';
    document.getElementById('tr-text').textContent  = td.hint;

    const rewardEl = document.getElementById('tr-reward');
    if(choice.correct){
      // Stat gain
      const stat = td.statGain;
      if(STATE.stats[stat]<5) STATE.stats[stat]++;
      rewardEl.textContent  = stat.toUpperCase()+' +1';
      rewardEl.style.display = 'block';

      // Skill chance
      if(td.skillChance && Math.random()<0.55){
        const sid = td.skillChance.toLowerCase().replace(/ /g,'_');
        if(!STATE.skills.includes(sid) && SKILLS_DATA[sid]){
          STATE.skills.push(sid);
          setTimeout(()=>UI.skillNotif('SKILL UNLOCKED: '+SKILLS_DATA[sid].name), 600);
        }
      }
      saveState();
      UI.updateStatsBar();
    } else {
      rewardEl.style.display = 'none';
    }

    document.getElementById('btn-proceed-training').style.display = 'block';
  },

  proceed(){
    // Mark this stage's training as done
    if(STATE.trainingRound < this.targetStageIdx){
      STATE.trainingRound = this.targetStageIdx;
    }
    saveState();
    PC.start(STAGES[this.targetStageIdx].key);
  },
};
