// ══════════════════════════════════════════════════════════════════════════════
//  COMPETITORS
// ══════════════════════════════════════════════════════════════════════════════
const Competitors = {
  // Generate NPC competitors for a stage and insert the player, return sorted leaderboard
  generate(stageKey, playerScore){
    const stageIdx = STAGES.findIndex(s=>s.key===stageKey);
    const count    = STAGES[stageIdx].competitorCount;
    const pool     = COMPETITOR_POOLS[stageKey] || COMPETITOR_POOLS.application;

    // Score range scales with stage difficulty
    const baseMin = 55 + stageIdx * 8;
    const baseMax = 145 + stageIdx * 3;

    const entries = [];

    // Pick random names from pool (shuffle first)
    const shuffled = [...pool].sort(()=>Math.random()-.5);
    const names    = shuffled.slice(0, count);

    names.forEach((name, i)=>{
      const score = Math.round(baseMin + Math.random() * (baseMax - baseMin));
      entries.push({
        name:   name,
        school: name,   // for stage pools, name IS the school/brgy
        score:  score,
        isPlayer: false,
      });
    });

    // Add player
    entries.push({
      name:     STATE.playerName,
      school:   STATE.school,
      score:    playerScore,
      isPlayer: true,
    });

    // Sort descending
    entries.sort((a,b)=>b.score-a.score);

    // Assign ranks
    let currentRank=1;
    entries.forEach((e,i)=>{
      if(i>0 && entries[i-1].score > e.score) currentRank = i+1;
      e.rank = currentRank;
    });

    return entries;
  },

  renderLeaderboard(entries, containerId){
    const el = document.getElementById(containerId);
    if(!el) return;

    const top10 = entries.slice(0,10);
    // Always show player if not in top 10
    const playerEntry = entries.find(e=>e.isPlayer);
    const playerInTop = top10.find(e=>e.isPlayer);

    let html = `<div class="lb-header">LEADERBOARD — TOP ${Math.min(10,entries.length)}</div>`;
    top10.forEach(e=>{
      const rankClass = e.rank===1?'r1':e.rank===2?'r2':e.rank===3?'r3':'';
      const qualified = e.rank<=3;
      html += `
        <div class="lb-row ${e.isPlayer?'player':''}">
          <span class="lb-rank ${rankClass}">${e.rank}</span>
          <div style="flex:1;min-width:0">
            <div class="lb-name">${e.name}${e.isPlayer?' ★':''}</div>
            ${e.school!==e.name?`<div class="lb-school">${e.school}</div>`:''}
          </div>
          <span class="lb-score">${e.score}</span>
          <span class="lb-badge ${qualified?'q':'e'}">${qualified?'QUAL':'ELIM'}</span>
        </div>`;
    });

    if(!playerInTop && playerEntry){
      html += `<div class="lb-row" style="border-top:1px dashed var(--ink3);margin-top:2px">
        <span class="lb-rank">${playerEntry.rank}</span>
        <div style="flex:1"><div class="lb-name">${playerEntry.name} ★</div></div>
        <span class="lb-score">${playerEntry.score}</span>
        <span class="lb-badge ${playerEntry.rank<=3?'q':'e'}">${playerEntry.rank<=3?'QUAL':'ELIM'}</span>
      </div>`;
    }

    el.innerHTML = html;
  },
};
