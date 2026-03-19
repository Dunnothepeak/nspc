// ══════════════════════════════════════════════════════════════════════════════
//  WRITING PHASE
// ══════════════════════════════════════════════════════════════════════════════
const Writing = {
  stageKey: 'sub_spc',
  dragNote:  null,
  ghost:     null,
  suffix:    '',  // '' for competition, '-t' for training

  start(stageKey){
    this.stageKey = stageKey;
    this.suffix   = '';
    STATE.placedCards = {};
    STATE.idealAngle  = PRESSCON_DATA[stageKey]?.idealAngle || 'political';

    const stageIdx = STAGES.findIndex(s=>s.key===stageKey);
    document.getElementById('wr-badge').textContent = STAGES[stageIdx].short;
    document.getElementById('nm-name').textContent  = STATE.school.toUpperCase();
    document.getElementById('nm-dateline').textContent =
      new Date().toLocaleDateString('en-PH',{year:'numeric',month:'long',day:'numeric'});

    BLOCK_TYPES.forEach(b=>this.clearBlock(b,''));
    this.buildPool('note-pool','');
    UI.buildPips('wr-pips');
    UI.updatePips('wr-pips');
    UI.updateAngleDisplay('wr-angle');
    UI.updateLiveScore();
    UI.showSkillsPanel();

    UI.showScreen('writing','Writing Phase...');
  },

  // ── called from training ──
  startTraining(){
    this.suffix = '-t';
    STATE.placedCards = {};
    const area = document.getElementById('training-writing-area');
    area.innerHTML = this.buildTrainingHTML();
    this.buildPool('note-pool-t','-t');
    UI.buildPips('train-pips');
    UI.updatePips('train-pips');
    UI.updateAngleDisplay('train-angle');
  },

  buildTrainingHTML(){
    const blocks = BLOCK_TYPES.map(b=>`
      <div class="article-block ${b==='headline'||b==='lead'?'lb':''}" id="block-t-${b}" data-block="${b}">
        <div class="block-hdr">
          <span class="bname">${b.replace(/_/g,' ').toUpperCase()}</span>
          <span class="breq">${b==='headline'?'Who · What':b==='lead'?'Who · What · When · Where':''}</span>
        </div>
        <div class="block-drop" id="drop-t-${b}" data-block="${b}">
          <span class="drop-hint">— drop a note here —</span>
        </div>
      </div>`).join('');

    return `
      <div style="display:flex;height:100%;overflow:hidden;">
        <div class="pool-panel">
          <div class="pool-header">NOTES <span id="pool-count-t"></span></div>
          <div class="pool-scroll"><div class="pool-inner" id="note-pool-t"></div></div>
        </div>
        <div class="article-panel">
          <div class="newspaper-masthead">
            <div class="nm-thick"></div><div class="nm-gap"></div><div class="nm-thin"></div>
            <div class="nm-name">${STATE.school.toUpperCase()}</div>
            <div class="nm-thin"></div>
          </div>
          <div class="article-blocks">${blocks}</div>
          <div class="submit-row">
            <span class="live-score" id="live-score-t">— / 160</span>
            <button class="btn-press" onclick="Training.onSubmit()">SUBMIT</button>
          </div>
        </div>
      </div>`;
  },

  buildPool(poolId, suffix){
    const pool = document.getElementById(poolId);
    if(!pool) return;
    pool.innerHTML = '';
    const cntEl = document.getElementById('pool-count'+suffix);
    if(cntEl) cntEl.textContent = '('+STATE.notes.length+')';

    STATE.notes.forEach(note=>{
      const card = this.createCard(note, suffix);
      pool.appendChild(card);
    });
    this.initDrag(suffix);
    if(suffix==='') document.getElementById('pool-count').textContent='('+STATE.notes.length+')';
  },

  createCard(note, suffix=''){
    const div = document.createElement('div');
    div.className   = 'note-card';
    div.dataset.id  = note.id;
    div.dataset.angle = note.angle_tag;
    if(suffix==='-t') div.dataset.training='1';
    div.innerHTML = `
      <div class="nc-text">${note.text}</div>
      <div class="nc-meta">
        <span class="nc-angle">[${note.angle_tag.replace('_',' ')}]</span>
        ${note.from_qa?'<span class="nc-qa">Q&A</span>':''}
      </div>`;
    return div;
  },

  initDrag(suffix){
    const sel = suffix==='-t' ? '[data-training="1"]' : '#note-pool .note-card';
    document.querySelectorAll(sel).forEach(card=>{
      card.addEventListener('touchstart', e=>this.onStart(e,suffix), {passive:false});
      card.addEventListener('mousedown',  e=>this.onStart(e,suffix));
    });
    BLOCK_TYPES.forEach(b=>{
      const drop = document.getElementById('drop'+suffix+'-'+b);
      if(drop){
        drop.addEventListener('touchend', e=>{ e.preventDefault(); this.onDropZone(b,suffix); },{passive:false});
        drop.addEventListener('mouseup',  ()=>this.onDropZone(b,suffix));
      }
    });
  },

  onStart(e, suffix){
    e.preventDefault();
    const card   = e.currentTarget;
    const noteId = card.dataset.id;
    const note   = STATE.notes.find(n=>n.id===noteId);
    if(!note) return;

    // Remove from any block it might be in
    const existing = Object.entries(STATE.placedCards).find(([,n])=>n.id===noteId);
    if(existing){ this.clearBlock(existing[0], suffix); }

    this.dragNote = note;

    // Ghost
    if(this.ghost) this.ghost.remove();
    this.ghost = card.cloneNode(true);
    this.ghost.classList.add('ghost');
    this.ghost.style.width = '186px';
    document.body.appendChild(this.ghost);
    card.classList.add('dragging');

    const pos = this.pos(e);
    this.moveGhost(pos.x, pos.y);

    const moveH = ev=>{ const p=this.pos(ev); this.moveGhost(p.x,p.y); this.highlightZones(p.x,p.y,suffix); };
    const upH   = ev=>{ this.onEnd(ev,suffix,card); document.removeEventListener('touchmove',moveH); document.removeEventListener('touchend',upH); document.removeEventListener('mousemove',moveH); document.removeEventListener('mouseup',upH); };
    document.addEventListener('touchmove', moveH, {passive:false});
    document.addEventListener('touchend',  upH);
    document.addEventListener('mousemove', moveH);
    document.addEventListener('mouseup',   upH);
  },

  pos(e){
    if(e.touches?.length)        return {x:e.touches[0].clientX,       y:e.touches[0].clientY};
    if(e.changedTouches?.length) return {x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY};
    return {x:e.clientX, y:e.clientY};
  },

  moveGhost(x,y){ if(this.ghost){ this.ghost.style.left=(x-15)+'px'; this.ghost.style.top=(y-18)+'px'; } },

  highlightZones(x,y,suffix){
    BLOCK_TYPES.forEach(b=>{
      const drop  = document.getElementById('drop'+suffix+'-'+b);
      const block = document.getElementById('block'+suffix+'-'+b);
      if(!drop) return;
      const r = drop.getBoundingClientRect();
      const over = x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
      if(block) block.classList.toggle('over', over);
    });
  },

  onEnd(e, suffix, origCard){
    if(this.ghost){ this.ghost.remove(); this.ghost=null; }
    origCard.classList.remove('dragging');
    BLOCK_TYPES.forEach(b=>{
      const block = document.getElementById('block'+suffix+'-'+b);
      if(block) block.classList.remove('over');
    });
    if(!this.dragNote) return;

    const pos = this.pos(e);
    let dropped = false;
    BLOCK_TYPES.forEach(b=>{
      const drop = document.getElementById('drop'+suffix+'-'+b);
      if(!drop||dropped) return;
      const r = drop.getBoundingClientRect();
      if(pos.x>=r.left&&pos.x<=r.right&&pos.y>=r.top&&pos.y<=r.bottom){
        this.placeNote(this.dragNote, b, suffix);
        dropped = true;
      }
    });
    this.dragNote = null;
    this.refreshUI(suffix);
  },

  onDropZone(blockType, suffix){
    if(!this.dragNote) return;
    this.placeNote(this.dragNote, blockType, suffix);
    this.dragNote = null;
    this.refreshUI(suffix);
  },

  placeNote(note, blockType, suffix){
    // Eject existing
    if(STATE.placedCards[blockType]){
      const old = STATE.placedCards[blockType];
      delete STATE.placedCards[blockType];
      this.returnToPool(old, suffix);
    }
    STATE.placedCards[blockType] = note;

    // Remove from pool
    const inPool = document.querySelector(`#note-pool${suffix} [data-id="${note.id}"]`);
    if(inPool) inPool.remove();

    const drop = document.getElementById('drop'+suffix+'-'+blockType);
    if(!drop) return;
    drop.innerHTML = `
      <div class="block-filled" data-angle="${note.angle_tag}" data-id="${note.id}">
        <span class="block-remove" onclick="Writing.removeFromBlock('${blockType}','${suffix}')">✕</span>
        <div class="block-filled-text">${note.text}</div>
      </div>`;
  },

  returnToPool(note, suffix){
    const pool = document.getElementById('note-pool'+suffix);
    if(!pool) return;
    const card = this.createCard(note, suffix);
    pool.appendChild(card);
    card.addEventListener('touchstart', e=>this.onStart(e,suffix), {passive:false});
    card.addEventListener('mousedown',  e=>this.onStart(e,suffix));
  },

  removeFromBlock(blockType, suffix){
    const note = STATE.placedCards[blockType];
    if(!note) return;
    this.clearBlock(blockType, suffix);
    this.returnToPool(note, suffix);
    this.refreshUI(suffix);
  },

  clearBlock(blockType, suffix){
    delete STATE.placedCards[blockType];
    const drop = document.getElementById('drop'+suffix+'-'+blockType);
    if(drop) drop.innerHTML='<span class="drop-hint">— drop a note here —</span>';
    const block = document.getElementById('block'+suffix+'-'+blockType);
    if(block) block.classList.remove('over');
  },

  refreshUI(suffix){
    const pipsId  = suffix==='-t' ? 'train-pips'  : 'wr-pips';
    const angleId = suffix==='-t' ? 'train-angle' : 'wr-angle';
    const scoreId = suffix==='-t' ? 'live-score-t': 'live-score';
    UI.updatePips(pipsId);
    UI.updateAngleDisplay(angleId);
    const r = Scoring.calculate();
    const el = document.getElementById(scoreId);
    if(el) el.textContent = r.final+' / 160';
  },
};
