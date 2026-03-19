// ══════════════════════════════════════════════════════════════════════════════
//  UI UTILITIES
// ══════════════════════════════════════════════════════════════════════════════
const UI = {
  showScreen(id, label=''){
    const overlay = document.getElementById('transition-overlay');
    const text    = document.getElementById('transition-text');
    text.textContent = label || '—';
    overlay.classList.add('active');
    return new Promise(res => setTimeout(()=>{
      document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
      document.getElementById('screen-'+id).classList.add('active');
      overlay.classList.remove('active');
      res();
    }, 300));
  },

  toast(msg, dur=1800){
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(UI._toastTimer);
    UI._toastTimer = setTimeout(()=>el.classList.remove('show'), dur);
  },

  skillNotif(msg){
    const el = document.getElementById('skill-notif');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(UI._skillTimer);
    UI._skillTimer = setTimeout(()=>el.classList.remove('show'), 3200);
  },

  buildPips(containerId, total=10){
    const el = document.getElementById(containerId);
    if(!el) return;
    el.innerHTML = '';
    for(let i=0;i<total;i++){
      const s = document.createElement('span');
      s.className='pip'; s.textContent='●';
      s.id = containerId+'-'+i;
      el.appendChild(s);
    }
  },

  updatePips(containerId){
    const used   = STATE.notes.length;
    const placed = Object.keys(STATE.placedCards).length;
    for(let i=0;i<10;i++){
      const pip = document.getElementById(containerId+'-'+i);
      if(!pip) continue;
      pip.className = 'pip';
      if(i < placed) pip.classList.add('placed');
      else if(i < used) pip.classList.add('used');
    }
  },

  updateStatsBar(){
    const bar = document.getElementById('stats-bar');
    if(!bar) return;
    const names = ['writing','speed','observation','composure','intuition'];
    let html = names.map(n=>`
      <div class="stat-chip ${n==='writing'?'hi':''}">
        <span class="slabel">${n.slice(0,3).toUpperCase()}</span>
        <span class="sval">${STATE.stats[n]}/5</span>
      </div>
      <div class="stat-divider"></div>`).join('');

    if(STATE.skills.length){
      html += `<div class="skills-chip">`;
      STATE.skills.forEach(sid=>{
        const sk = SKILLS_DATA[sid];
        if(sk) html += `<span class="skill-tag">${sk.name}</span>`;
      });
      html += `</div>`;
    }
    bar.innerHTML = html;
  },

  buildTitleStages(){
    const el = document.getElementById('title-stages');
    if(!el) return;
    el.innerHTML = STAGES.map((s,i)=>{
      let cls = 'stage-pill';
      if(STATE.completedStages.includes(s.key)) cls+=' done';
      else if(i===STATE.stageIndex) cls+=' current';
      return `<div class="${cls}">${s.short}</div>`;
    }).join('');

    const btnContinue = document.getElementById('btn-continue');
    if(btnContinue) btnContinue.style.display = hasSave() && STATE.stageIndex>0 ? 'block' : 'none';
  },

  updateNoteCount(pc=false){
    const n = STATE.notes.length;
    if(pc){
      const el1 = document.getElementById('pc-note-tally');
      const el2 = document.getElementById('note-pool-tally');
      if(el1) el1.textContent = n+' / 10 notes';
      if(el2) el2.textContent = n+'/10';
    } else {
      const el = document.getElementById('qa-note-tally');
      if(el) el.textContent = n+' / 10 notes';
    }
  },

  updateAngleDisplay(containerId){
    const tally = {};
    let total = 0;
    Object.values(STATE.placedCards).forEach(n=>{
      if(n.angle_tag){ tally[n.angle_tag]=(tally[n.angle_tag]||0)+1; total++; }
    });
    let dominant='—', top=0;
    Object.entries(tally).forEach(([t,c])=>{ if(c>top){top=c;dominant=t;} });
    const el = document.getElementById(containerId);
    if(!el) return;
    el.textContent = 'ANGLE: '+(dominant==='—'?'—':dominant.replace('_',' ').toUpperCase());
    el.classList.toggle('active', total>0);
  },

  updateLiveScore(){
    const r = Scoring.calculate();
    const el = document.getElementById('live-score');
    if(el) el.textContent = r.final+' / 160';
  },

  showSkillsPanel(){
    const el = document.getElementById('skills-panel');
    if(!el) return;
    if(!STATE.skills.length){ el.innerHTML=''; return; }
    el.innerHTML = STATE.skills.map(sid=>{
      const sk = SKILLS_DATA[sid];
      return sk ? `<div class="skill-row">${sk.name} <span>${sk.desc}</span></div>` : '';
    }).join('');
  },
};
