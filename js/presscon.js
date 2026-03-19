// ══════════════════════════════════════════════════════════════════════════════
//  PRESS CONFERENCE
// ══════════════════════════════════════════════════════════════════════════════
const PC = {
  lines: [],
  idx:   0,
  typing: false,
  typeTimer: null,
  stageKey: 'sub_spc',

  start(stageKey){
    this.stageKey = stageKey;
    const data = PRESSCON_DATA[stageKey];
    this.lines = data.lines;
    this.idx   = 0;

    const stageIdx = STAGES.findIndex(s=>s.key===stageKey);
    document.getElementById('pc-badge').textContent  = STAGES[stageIdx].short;
    document.getElementById('pc-title').textContent  = 'Press Conference — '+STAGES[stageIdx].name;

    // Build speaker portraits
    const speakerEl = document.getElementById('vn-speakers');
    speakerEl.innerHTML = '';
    data.speakers.forEach(sp=>{
      const slot = document.createElement('div');
      slot.className = 'speaker-slot inactive';
      slot.id = 'slot-'+sp.id;
      slot.innerHTML = `
        <div class="speaker-avatar-wrap" id="avatar-${sp.id}" style="background:${sp.color}22">${sp.avatar}</div>
        <div class="speaker-name-label">${sp.name}</div>`;
      speakerEl.appendChild(slot);
    });

    UI.updateNoteCount(true);
    UI.showScreen('presscon','Press Conference Starting...').then(()=>{
      setTimeout(()=>this.renderLine(0), 350);
    });
  },

  renderLine(idx){
    if(idx>=this.lines.length){ this.end(); return; }
    const line = this.lines[idx];
    const data = PRESSCON_DATA[this.stageKey];

    // Portraits
    data.speakers.forEach(sp=>{
      const slot   = document.getElementById('slot-'+sp.id);
      const avatar = document.getElementById('avatar-'+sp.id);
      if(!slot) return;
      const active = sp.id===line.speaker;
      slot.className   = 'speaker-slot '+(active?'active':'inactive');
      if(avatar) avatar.style.borderColor = active ? sp.color : 'var(--ink3)';
    });

    const sp = data.speakers.find(s=>s.id===line.speaker);
    document.getElementById('vn-speaker-name').textContent = sp ? sp.name.toUpperCase() : '—';

    const noteBtn = document.getElementById('btn-note');
    noteBtn.disabled = false;

    this.typeText(line.text);
  },

  typeText(text){
    const content = document.getElementById('vn-content');
    const cursor  = document.getElementById('vn-cursor');
    clearInterval(this.typeTimer);
    this.typing = true;
    let i = 0;
    content.textContent = '';
    cursor.style.display = 'inline';

    const delay = Math.max(8, 28 - (STATE.stats.speed-1)*4);
    this.typeTimer = setInterval(()=>{
      content.textContent = text.slice(0,++i);
      if(i>=text.length){
        clearInterval(this.typeTimer);
        this.typing = false;
        cursor.style.display='none';
      }
    }, delay);
  },

  advance(){
    if(this.typing){
      clearInterval(this.typeTimer);
      this.typing = false;
      document.getElementById('vn-content').textContent = this.lines[this.idx].text;
      document.getElementById('vn-cursor').style.display='none';
      return;
    }
    this.idx++;
    if(this.idx < this.lines.length) this.renderLine(this.idx);
    else this.end();
  },

  noteCurrentLine(){
    if(STATE.notes.length>=10){ UI.toast('Note slots full! (10/10)'); return; }
    const line = this.lines[this.idx];
    if(!line) return;
    if(STATE.notes.find(n=>n.text===line.text)){ UI.toast('Already noted!'); return; }
    STATE.notes.push({
      id:'n'+Date.now()+Math.random(),
      text:line.text, angle_tag:line.angle, block_hint:line.hint, from_qa:false,
    });
    UI.updateNoteCount(true);
    UI.toast('Noted ✓  ('+STATE.notes.length+'/10)');
    document.getElementById('btn-note').disabled = STATE.notes.length>=10;
  },

  end(){
    QA.start(this.stageKey);
  },
};

// ══════════════════════════════════════════════════════════════════════════════
//  Q&A PHASE
// ══════════════════════════════════════════════════════════════════════════════
const QA = {
  stageKey: 'sub_spc',
  answeredIdx: -1,
  currentAnswer: null,

  start(stageKey){
    this.stageKey    = stageKey;
    this.answeredIdx = -1;
    this.currentAnswer = null;

    const stageIdx = STAGES.findIndex(s=>s.key===stageKey);
    document.getElementById('qa-badge').textContent = STAGES[stageIdx].short;
    UI.updateNoteCount(false);

    document.getElementById('qa-answer-panel').style.display = 'none';
    document.getElementById('qa-placeholder').style.display  = 'flex';
    document.getElementById('btn-qa-proceed').style.display  = 'none';

    // Number of questions = observation stat (1–3)
    const numQ = Math.min(3, Math.max(1, STATE.stats.observation));
    const pool = PRESSCON_DATA[stageKey].qaPool.slice(0, numQ);

    const container = document.getElementById('qa-questions');
    container.innerHTML = pool.map((q,i)=>`
      <div class="qa-question" id="qq-${i}" onclick="QA.select(${i})">
        <div class="qa-q-text">${q.question}</div>
        <div class="qa-q-hint">${q.angle.replace('_',' ')}</div>
      </div>`).join('');

    document.getElementById('btn-qa-note').disabled = STATE.notes.length>=10;

    UI.showScreen('qa','Q&A Phase...');
  },

  select(idx){
    if(this.answeredIdx>=0) return;
    this.answeredIdx   = idx;
    const pool         = PRESSCON_DATA[this.stageKey].qaPool;
    const numQ         = Math.min(3, Math.max(1, STATE.stats.observation));
    this.currentAnswer = pool[idx];

    document.querySelectorAll('.qa-question').forEach((el,i)=>{
      if(i===idx) el.classList.add('selected');
    });

    document.getElementById('qa-answer-text').textContent = this.currentAnswer.answer;
    document.getElementById('qa-answer-panel').style.display = 'flex';
    document.getElementById('qa-placeholder').style.display  = 'none';
    document.getElementById('btn-qa-note').disabled = STATE.notes.length>=10;
  },

  noteAnswer(){
    if(!this.currentAnswer) return;
    if(STATE.notes.length>=10){ UI.toast('Note slots full!'); return; }
    STATE.notes.push({
      id:'qa'+Date.now(),
      text:this.currentAnswer.answer, angle_tag:this.currentAnswer.angle,
      block_hint:this.currentAnswer.hint, from_qa:true,
    });
    UI.updateNoteCount(false);
    UI.toast('Q&A noted ✓  ('+STATE.notes.length+'/10)');
    document.getElementById('btn-qa-note').disabled = true;
    document.getElementById('btn-qa-proceed').style.display='block';
  },

  skip(){
    document.getElementById('btn-qa-proceed').style.display='block';
  },

  proceed(){
    Writing.start(this.stageKey);
  },
};
