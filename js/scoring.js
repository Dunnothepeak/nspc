// ══════════════════════════════════════════════════════════════════════════════
//  SCORING
// ══════════════════════════════════════════════════════════════════════════════
const Scoring = {
  calculate(){
    // ── Order score (20 pts per block where block_hint matches block_type)
    let order = 0;
    BLOCK_TYPES.forEach(b=>{
      const n = STATE.placedCards[b];
      if(n && n.block_hint===b) order += 20;
    });

    // ── Angle tally
    const tally = {};
    let totalTags = 0;
    Object.values(STATE.placedCards).forEach(n=>{
      if(n.angle_tag){ tally[n.angle_tag]=(tally[n.angle_tag]||0)+1; totalTags++; }
    });
    let dominant='general', topCnt=0;
    Object.entries(tally).forEach(([t,c])=>{ if(c>topCnt){topCnt=c;dominant=t;} });
    let angle = totalTags>0 ? Math.round((topCnt/totalTags)*40) : 0;

    // ── Coverage (4 pts per filled block)
    const filled = Object.keys(STATE.placedCards).length;
    let coverage = filled * 4;

    // ── Stat multiplier
    const mult = 1 + (STATE.stats.writing-1)*0.1;

    // ── Skill bonuses
    let bonus = 0;
    const sk = STATE.skills;
    if(sk.includes('inverted_pyramid')) order = Math.round(order * SKILLS_DATA.inverted_pyramid.value);
    if(sk.includes('5w_focus') && dominant===STATE.idealAngle) angle += SKILLS_DATA['5w_focus'].value;
    if(sk.includes('punch_lead')){
      const lead = STATE.placedCards['lead'];
      if(lead && lead.block_hint==='lead') bonus += 10;
    }
    if(sk.includes('quote_handler')){
      Object.values(STATE.placedCards).forEach(n=>{ if(n.from_qa) bonus += SKILLS_DATA.quote_handler.value; });
    }
    if(sk.includes('deadline_rush') && STATE.notes.length < 10) bonus += SKILLS_DATA.deadline_rush.value;
    if(sk.includes('source_balance') && Object.keys(tally).length >= 2) bonus += SKILLS_DATA.source_balance.value;
    if(sk.includes('summary_lead')) coverage = Math.round(coverage * SKILLS_DATA.summary_lead.value);
    if(sk.includes('transition_flow')){
      let streak=0;
      BLOCK_TYPES.forEach(b=>{
        const n=STATE.placedCards[b];
        if(n&&n.block_hint===b){ streak++; if(streak>1) bonus+=SKILLS_DATA.transition_flow.value; }
        else streak=0;
      });
    }

    const raw   = order + angle + coverage;
    const final = Math.min(160, Math.round(raw * mult) + bonus);
    return { order, angle, coverage, bonus, raw, final, dominant, filled, mult };
  },

  feedback(pct, stageKey){
    const stage = STAGES.find(s=>s.key===stageKey)?.name || '';
    if(pct>=0.93) return `Outstanding. Your article was clean, your angle was airtight, and your lead was newsworthy from the first word. This is ${stage}-level writing.`;
    if(pct>=0.82) return `Strong work. A few block placements were off, but your angle was consistent and your lead was solid. With sharper structure, you are a contender.`;
    if(pct>=0.70) return `Qualified. Your fundamentals are sound, but watch your block order — the inverted pyramid must be felt in every paragraph, not just the lead.`;
    if(pct>=0.55) return `Close. Your lead was not leading with the most important information. Start with who did what and when — the rest follows.`;
    return `The article needs significant restructuring. Revisit which note belongs in which block. The lead should answer Who, What, When, and Where in two sentences.`;
  },
};
