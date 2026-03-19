// ══════════════════════════════════════════════════════════════════════════════
//  AWARDS CEREMONY
// ══════════════════════════════════════════════════════════════════════════════
const Awards = {
  show(leaderboard, stageKey, playerQualified){
    const stageIdx = STAGES.findIndex(s=>s.key===stageKey);
    const stageName = STAGES[stageIdx].name;

    // Reset curtains
    const cl = document.getElementById('curtain-left');
    const cr = document.getElementById('curtain-right');
    const content = document.getElementById('awards-content');
    cl.classList.remove('open');
    cr.classList.remove('open');
    content.style.display = 'none';

    document.getElementById('awards-eyebrow').textContent = 'AWARDING CEREMONY';
    document.getElementById('awards-title').textContent   = stageName;

    UI.showScreen('awards', 'Awarding Ceremony...').then(()=>{
      // Open curtains after short pause
      setTimeout(()=>{
        cl.classList.add('open');
        cr.classList.add('open');
        setTimeout(()=>{
          content.style.display = 'flex';
          this.buildPodium(leaderboard, stageIdx);
          this.buildBanner(leaderboard, playerQualified, stageIdx);
          this.buildActions(playerQualified, stageIdx);
          if(playerQualified) this.launchConfetti();
        }, 1000);
      }, 400);
    });
  },

  buildPodium(leaderboard, stageIdx){
    const top3 = leaderboard.slice(0,3);
    // Podium order: 2nd, 1st, 3rd
    const order = [
      top3[1] || null,
      top3[0] || null,
      top3[2] || null,
    ];
    const classes = ['p2','p1','p3'];
    const ranks   = ['2nd','1st','3rd'];

    const area = document.getElementById('podium-area');
    area.innerHTML = '';

    order.forEach((entry, i)=>{
      if(!entry) return;
      const slot = document.createElement('div');
      slot.className = `podium-slot ${classes[i]} ${entry.isPlayer?'player':''}`;
      slot.style.animationDelay = (i*0.18+0.3)+'s';

      const initials = entry.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
      const bgColor  = entry.isPlayer ? 'rgba(184,150,46,.2)' : 'var(--ink3)';

      slot.innerHTML = `
        <div class="podium-contestant">
          <div class="podium-avatar" style="background:${bgColor}">${initials}</div>
          <div class="podium-name">${entry.name}</div>
          <div class="podium-school">${entry.school!==entry.name?entry.school:''}</div>
          <div class="podium-score">${entry.score} pts</div>
        </div>
        <div class="podium-block">
          <div class="podium-rank">${ranks[i]}</div>
        </div>`;
      area.appendChild(slot);
    });
  },

  buildBanner(leaderboard, playerQualified, stageIdx){
    const banner  = document.getElementById('awards-banner');
    const player  = leaderboard.find(e=>e.isPlayer);
    const isNSPC  = stageIdx===4;

    if(!player){ banner.textContent=''; return; }

    if(player.rank===1){
      banner.className = 'awards-banner winner';
      banner.innerHTML = isNSPC
        ? '🏆 &nbsp;National Champion &nbsp;🏆'
        : `Champion of the ${STAGES[stageIdx].name}. Advancing to ${STAGES[stageIdx+1]?.name || 'the finals'}.`;
    } else if(player.rank<=3 && playerQualified){
      banner.className = 'awards-banner';
      banner.innerHTML = `${player.name} — ${['','1st','2nd','3rd'][player.rank]} Place &mdash; Advancing to ${STAGES[stageIdx+1]?.name || 'the next stage'}.`;
    } else {
      banner.className = 'awards-banner';
      banner.innerHTML = `${player.name} — Rank ${player.rank} of ${leaderboard.length}. Training awaits.`;
    }
  },

  buildActions(playerQualified, stageIdx){
    const el     = document.getElementById('awards-actions');
    const isNSPC = stageIdx===4;
    el.innerHTML  = '';

    if(isNSPC && playerQualified){
      // Ultimate win
      const banner = document.getElementById('awards-banner');
      banner.innerHTML = '';
      const win = document.createElement('div');
      win.innerHTML = `
        <div class="nspc-win-badge">NATIONAL CHAMPION</div>
        <div class="nspc-win-sub" style="margin-top:6px">News Writing · ${STATE.playerName}</div>`;
      banner.appendChild(win);
      banner.className = 'awards-banner winner';
    }

    if(playerQualified && !isNSPC){
      const btn = document.createElement('button');
      btn.className = 'btn-press gold-btn';
      btn.textContent = 'NEXT STAGE →';
      btn.onclick = ()=>G.advanceStage();
      el.appendChild(btn);
    } else if(!playerQualified){
      const btn = document.createElement('button');
      btn.className = 'btn-press';
      btn.textContent = 'RETRY — TRAIN AGAIN';
      btn.onclick = ()=>G.retryCurrentStage();
      el.appendChild(btn);
    }

    const menuBtn = document.createElement('button');
    menuBtn.className = 'btn-ghost';
    menuBtn.textContent = 'MAIN MENU';
    menuBtn.onclick = ()=>G.goToTitle();
    el.appendChild(menuBtn);
  },

  launchConfetti(){
    const layer  = document.getElementById('confetti-layer');
    layer.innerHTML = '';
    const colors = ['#b8962e','#f5f0e8','#8b1a1a','#2d6a4f','#ddd','#b8962e'];
    for(let i=0;i<60;i++){
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.cssText = `
        left:${Math.random()*100}%;
        top:${-10-Math.random()*20}px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        width:${4+Math.random()*6}px;
        height:${7+Math.random()*9}px;
        animation-duration:${2.5+Math.random()*2}s;
        animation-delay:${Math.random()*1.5}s;
        transform:rotate(${Math.random()*360}deg);
        border-radius:${Math.random()>.5?'50%':'0'};
      `;
      layer.appendChild(p);
    }
  },
};
