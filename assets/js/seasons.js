// NightFox Studio — mevsimlik arkaplan efektleri (kar, yaprak, güneş, böcekler).
// Tarihe göre otomatik seçilir. Test için assets/js/config.js içindeki seasons.force alanını kullan.
(function(){
  const cfg = (window.NIGHTFOX_CONFIG || {}).seasons || {};
  if(cfg.enabled === false) return;
  let effectsEnabled = document.documentElement.dataset.effects !== 'off';
  let snowEnabled = document.documentElement.dataset.snow !== 'off';
  let lowPowerMode = document.documentElement.dataset.performance === 'low';

  function getSeason(){
    const valid = ['kis','ilkbahar','yaz','sonbahar'];
    if(cfg.force && valid.includes(cfg.force)) return cfg.force;
    const m = new Date().getMonth() + 1;
    if(m===12 || m<=2) return 'kis';
    if(m>=3 && m<=5) return 'ilkbahar';
    if(m>=6 && m<=8) return 'yaz';
    return 'sonbahar';
  }
  const season = getSeason();
  document.documentElement.classList.add('season-'+season);

  const canvas = document.getElementById('season-fx');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const mobile = window.matchMedia('(max-width:760px)').matches;
  let W=innerWidth, H=innerHeight, DPR=Math.min(devicePixelRatio||1,2);

  function resize(){
    W=innerWidth; H=innerHeight;
    canvas.width=Math.floor(W*DPR); canvas.height=Math.floor(H*DPR);
    canvas.style.width=W+'px'; canvas.style.height=H+'px';
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  resize();
  addEventListener('resize', resize, {passive:true});

  // Shared pointer tracking (read-only; never blocks clicks since the canvas is pointer-events:none).
  const pointer = {x:-999, y:-999, down:false};
  addEventListener('pointermove', e=>{pointer.x=e.clientX; pointer.y=e.clientY;}, {passive:true});

  const rand = (a,b)=>a+Math.random()*(b-a);
  let t=0;

  // ---------------------------------------------------------------- WINTER
  function winterScene(){
    // Three depth layers create a natural sense of distance.
    const n = mobile ? 78 : 168;
    const flakes = Array.from({length:n},()=> {
      const depth = rand(0,1);
      return {
        x: rand(0,W),
        y: rand(-H,H),
        depth,
        r: 0.55 + depth*2.75,
        vy: 20 + depth*72,
        sway: 7 + depth*25,
        phase: rand(0,Math.PI*2),
        rotation: rand(0,Math.PI*2),
        spin: rand(-1.1,1.1),
        alpha: 0.22 + depth*0.68,
        streak: depth > 0.84 && Math.random() > 0.55
      };
    });

    const bursts = [];
    let activeBall = null;
    let flyingBall = null;
    let wind = -5;
    let windTarget = 5;
    let gustTimer = rand(2.5,5.5);
    const cardSnow = new Map();

    // Add a separate snow cap to every card. The cap slowly grows and
    // can be dragged with a mouse, pen or touch to collect snow.
    document.querySelectorAll('.card').forEach(card => {
      const cap = document.createElement('span');
      cap.className = 'nf-snow-cap';
      cap.setAttribute('aria-hidden', 'true');
      card.appendChild(cap);
      card.classList.add('nf-snow-card');
      const maxDepth = rand(15,22);
      const info = {
        cap,
        depth: rand(7,12),
        maxDepth,
        growth: rand(0.10,0.19)
      };
      cardSnow.set(card, info);
      cap.style.setProperty('--nf-snow-depth', info.depth.toFixed(1)+'px');
      cap.title = 'Kar tabakasını sürükleyerek kartopu yap';
    });

    const cardAtPoint = (x,y) => {
      const el = document.elementFromPoint(x,y);
      if (!el) return null;
      const card = el.closest ? el.closest('.nf-snow-card') : null;
      if (!card || !cardSnow.has(card)) return null;
      const rect = card.getBoundingClientRect();
      return y >= rect.top-3 && y <= rect.top+34 ? card : null;
    };

    function collectSnow(card, distance){
      const info = cardSnow.get(card);
      if (!info || info.depth <= 0.3) return 0;
      const amount = Math.min(info.depth, Math.max(0.08, distance*0.075));
      info.depth = Math.max(0, info.depth-amount);
      info.cap.style.setProperty('--nf-snow-depth', info.depth.toFixed(1)+'px');
      return amount;
    }

    function onDown(e){
      const cap = e.target && e.target.closest ? e.target.closest('.nf-snow-cap') : null;
      if (!cap || !cap.closest('.nf-snow-card')) return;
      const card = cap.closest('.nf-snow-card');
      if (!cardSnow.has(card)) return;

      activeBall = {
        x:e.clientX, y:e.clientY, r:6.5,
        lastX:e.clientX, lastY:e.clientY,
        vx:0, vy:0, pointerId:e.pointerId
      };
      const initial = collectSnow(card, 14);
      activeBall.r += initial*0.6;
      document.body.classList.add('nf-snow-collecting');
      try { cap.setPointerCapture(e.pointerId); } catch (_) {}
      e.preventDefault();
    }

    function onMove(e){
      if (!activeBall || activeBall.pointerId !== e.pointerId) return;
      e.preventDefault();

      const dx = e.clientX-activeBall.lastX;
      const dy = e.clientY-activeBall.lastY;
      const distance = Math.hypot(dx,dy);
      activeBall.vx = dx*0.72;
      activeBall.vy = dy*0.72;
      activeBall.x = e.clientX;
      activeBall.y = e.clientY;

      const card = cardAtPoint(e.clientX,e.clientY);
      if (card && distance > 0.2){
        const collected = collectSnow(card,distance);
        activeBall.r = Math.min(31,activeBall.r + collected*0.58 + distance*0.012);
      } else {
        activeBall.r = Math.min(31,activeBall.r + distance*0.006);
      }
      activeBall.lastX = e.clientX;
      activeBall.lastY = e.clientY;
    }

    function onUp(e){
      if (!activeBall || (e && activeBall.pointerId !== e.pointerId)) return;
      const ball = activeBall;
      activeBall = null;
      document.body.classList.remove('nf-snow-collecting');

      if (ball.r > 8){
        let vx = ball.vx*3.2;
        let vy = ball.vy*3.2 - 135;
        if (Math.abs(vx)+Math.abs(vy) < 80) {
          vx = rand(-95,95);
          vy = -190;
        }
        flyingBall = {
          x:ball.x, y:ball.y, r:ball.r,
          vx:Math.max(-360,Math.min(360,vx)),
          vy:Math.max(-420,Math.min(220,vy)),
          life:0.95
        };
      }
    }

    document.addEventListener('pointerdown', onDown, {passive:false});
    document.addEventListener('pointermove', onMove, {passive:false});
    document.addEventListener('pointerup', onUp, {passive:true});
    document.addEventListener('pointercancel', onUp, {passive:true});

    function updateCardSnow(dt){
      cardSnow.forEach((info,card)=>{
        if (info.depth < info.maxDepth){
          info.depth = Math.min(info.maxDepth, info.depth+info.growth*dt);
          info.cap.style.setProperty('--nf-snow-depth', info.depth.toFixed(1)+'px');
        }
        info.cap.style.opacity = String(0.25 + Math.min(1,info.depth/info.maxDepth)*0.75);
      });
    }

    function drawFlake(f){
      ctx.save();
      ctx.translate(f.x,f.y);
      ctx.rotate(f.rotation);
      ctx.globalAlpha = f.alpha;

      if (f.streak){
        ctx.strokeStyle = 'rgba(255,255,255,.78)';
        ctx.lineWidth = Math.max(.65,f.r*.34);
        ctx.beginPath();
        ctx.moveTo(0,-f.r*1.7);
        ctx.lineTo(0,f.r*1.7);
        ctx.stroke();
      } else if (f.depth > 0.78 && f.r > 2.35){
        ctx.strokeStyle = 'rgba(255,255,255,.94)';
        ctx.lineWidth = Math.max(.55,f.r*.23);
        ctx.lineCap = 'round';
        for(let arm=0;arm<6;arm++){
          ctx.save();
          ctx.rotate(arm*Math.PI/3);
          ctx.beginPath();
          ctx.moveTo(0,-f.r*1.35);
          ctx.lineTo(0,f.r*1.35);
          ctx.moveTo(0,-f.r*.55);
          ctx.lineTo(-f.r*.32,-f.r*.22);
          ctx.moveTo(0,-f.r*.55);
          ctx.lineTo(f.r*.32,-f.r*.22);
          ctx.stroke();
          ctx.restore();
        }
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0,0,f.r,0,Math.PI*2);
        ctx.fill();
        if (f.depth > 0.65){
          ctx.fillStyle = 'rgba(255,255,255,.28)';
          ctx.beginPath();
          ctx.arc(-f.r*.55,-f.r*.55,f.r*1.8,0,Math.PI*2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawSnowball(ball, shadow=true){
      ctx.save();
      if (shadow){
        ctx.globalAlpha = .22;
        ctx.fillStyle = '#53677f';
        ctx.beginPath();
        ctx.ellipse(ball.x+ball.r*.22,ball.y+ball.r*.88,ball.r*.92,ball.r*.34,0,0,Math.PI*2);
        ctx.fill();
      }
      const g = ctx.createRadialGradient(
        ball.x-ball.r*.36,ball.y-ball.r*.42,ball.r*.08,
        ball.x,ball.y,ball.r*1.12
      );
      g.addColorStop(0,'#ffffff');
      g.addColorStop(.48,'#f4f8fd');
      g.addColorStop(.82,'#dce8f5');
      g.addColorStop(1,'#9eb5ce');
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(ball.x,ball.y,ball.r,0,Math.PI*2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,.72)';
      ctx.lineWidth = Math.max(1,ball.r*.055);
      ctx.beginPath();
      ctx.arc(ball.x-ball.r*.08,ball.y-ball.r*.08,ball.r*.82,Math.PI*1.05,Math.PI*1.78);
      ctx.stroke();

      // A few subtle icy grains give the ball a packed-snow surface.
      ctx.fillStyle = 'rgba(145,169,194,.28)';
      for(let i=0;i<5;i++){
        const a = i*2.399;
        const rr = ball.r*(.22+(i%3)*.13);
        ctx.beginPath();
        ctx.arc(ball.x+Math.cos(a)*rr,ball.y+Math.sin(a)*rr,Math.max(.6,ball.r*.035),0,Math.PI*2);
        ctx.fill();
      }
      ctx.restore();
    }

    return {
      update(dt){
        gustTimer -= dt;
        if(gustTimer <= 0){
          windTarget = rand(-26,24);
          gustTimer = rand(3,7);
        }
        wind += (windTarget-wind)*Math.min(1,dt*0.32);

        flakes.forEach(f=>{
          const drift = Math.sin(t*(0.48+f.depth*.36)+f.phase)*f.sway;
          f.y += f.vy*dt;
          f.x += (wind+drift)*dt;
          f.rotation += f.spin*dt;
          if(f.y>H+14){ f.y=-14; f.x=rand(-20,W+20); }
          if(f.x<-18) f.x=W+18;
          if(f.x>W+18) f.x=-18;
        });

        bursts.forEach(p=>{
          p.x += p.vx*dt;
          p.y += p.vy*dt;
          p.vy += 260*dt;
          p.vx *= Math.pow(.985,dt*60);
          p.life -= dt*1.25;
        });
        for(let i=bursts.length-1;i>=0;i--) if(bursts[i].life<=0) bursts.splice(i,1);

        if(flyingBall){
          flyingBall.x += flyingBall.vx*dt;
          flyingBall.y += flyingBall.vy*dt;
          flyingBall.vy += 420*dt;
          flyingBall.vx *= Math.pow(.985,dt*60);
          flyingBall.life -= dt;
          if(flyingBall.life <= 0){
            const count = Math.round(flyingBall.r*1.6);
            for(let i=0;i<count;i++){
              const angle = rand(0,Math.PI*2);
              const speed = rand(24,155);
              bursts.push({
                x:flyingBall.x,y:flyingBall.y,
                vx:Math.cos(angle)*speed,
                vy:Math.sin(angle)*speed-rand(15,65),
                r:rand(1,3.6),life:rand(.45,1)
              });
            }
            flyingBall = null;
          }
        }

        updateCardSnow(dt);
      },

      draw(){
        // Back-to-front rendering adds depth and keeps distant flakes delicate.
        flakes.slice().sort((a,b)=>a.depth-b.depth).forEach(drawFlake);

        bursts.forEach(p=>{
          ctx.globalAlpha = Math.max(0,p.life);
          ctx.fillStyle = '#f7fbff';
          ctx.beginPath();
          ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        if(flyingBall) drawSnowball(flyingBall);
        if(activeBall) drawSnowball(activeBall,false);
      }
    };
  }

  // ---------------------------------------------------------------- SONBAHAR (leaves)
  function autumnScene(){
    const n = mobile ? 20 : 38;
    const palette = ['#c9622b','#d98a3d','#a4461f','#e0a23a','#8a3a1f','#b8552a'];
    const leaves = Array.from({length:n},()=>({
      x:rand(0,W), y:rand(-H,H), size:rand(6,12), rot:rand(0,Math.PI*2),
      rotSpeed:rand(-1.4,1.4), vy:rand(22,46), swayAmp:rand(20,55), swayFreq:rand(.3,.8),
      phase:rand(0,Math.PI*2), color: palette[Math.floor(rand(0,palette.length))]
    }));
    return {
      update(dt){
        leaves.forEach(l=>{
          l.y += l.vy*dt; l.x += Math.sin(t*l.swayFreq+l.phase)*l.swayAmp*dt*0.6;
          l.rot += l.rotSpeed*dt;
          if(l.y>H+16){ l.y=-16; l.x=rand(0,W); }
          if(l.x<-20) l.x=W+20; if(l.x>W+20) l.x=-20;
        });
      },
      draw(){
        leaves.forEach(l=>{
          ctx.save(); ctx.translate(l.x,l.y); ctx.rotate(l.rot);
          ctx.fillStyle=l.color; ctx.globalAlpha=.85;
          ctx.beginPath();
          ctx.moveTo(0,-l.size); ctx.quadraticCurveTo(l.size*.9,0,0,l.size); ctx.quadraticCurveTo(-l.size*.9,0,0,-l.size);
          ctx.fill();
          ctx.restore();
        });
        ctx.globalAlpha=1;
      }
    };
  }

  // ---------------------------------------------------------------- YAZ (sun + dust motes)
  function summerScene(){
    const sun=document.createElement('div'); sun.className='season-sun'; sun.setAttribute('aria-hidden','true');
    document.body.appendChild(sun);
    const n = mobile ? 14 : 26;
    const motes = Array.from({length:n},()=>({
      x:rand(0,W), y:rand(0,H), vy:rand(6,16), amp:rand(10,30), freq:rand(.2,.6),
      phase:rand(0,Math.PI*2), r:rand(1,2.4), fphase:rand(0,Math.PI*2)
    }));
    return {
      update(dt){
        motes.forEach(m=>{
          m.y -= m.vy*dt; m.x += Math.sin(t*m.freq+m.phase)*m.amp*dt*0.5;
          if(m.y<-8){ m.y=H+8; m.x=rand(0,W); }
        });
      },
      draw(){
        motes.forEach(m=>{
          const a = 0.25+0.35*Math.abs(Math.sin(t*0.8+m.fphase));
          ctx.globalAlpha=a; ctx.fillStyle='#ffe8b0';
          ctx.beginPath(); ctx.arc(m.x,m.y,m.r,0,7); ctx.fill();
        });
        ctx.globalAlpha=1;
      }
    };
  }

  // ---------------------------------------------------------------- İLKBAHAR (bugs + butterfly + caterpillar)
  function springScene(){
    const bugCount = mobile ? 3 : 6;
    const bugColors = ['#e0536b','#e8b23a','#7bc47f'];
    const bugs = Array.from({length:bugCount},()=>({
      x:rand(0,W), y:rand(60,H-60), angle:rand(0,Math.PI*2), speed:rand(26,46),
      turnPhase:rand(0,10), color: bugColors[Math.floor(rand(0,bugColors.length))]
    }));

    const butterfly = {
      x:-40, y:rand(80,H*0.5), tx:0, ty:0, state:'entering', timer:rand(1,3),
      wing:0, color: Math.random()>.5 ? '#f2a33c' : '#9b7be0'
    };
    function pickLandingSpot(){ butterfly.tx = rand(W*0.15,W*0.85); butterfly.ty = rand(H*0.18,H*0.62); }
    function enterFromEdge(){
      const edge = Math.floor(rand(0,4));
      if(edge===0){ butterfly.x=-30; butterfly.y=rand(0,H); }
      else if(edge===1){ butterfly.x=W+30; butterfly.y=rand(0,H); }
      else if(edge===2){ butterfly.x=rand(0,W); butterfly.y=-30; }
      else { butterfly.x=rand(0,W); butterfly.y=H+30; }
      pickLandingSpot(); butterfly.state='entering';
    }
    enterFromEdge();

    const cat = {
      x:rand(60,W-60), y:0, dir:1, speed:rand(12,18), phase:0,
      segs:8, spacing:9
    };
    function catY(){ return H-16; }

    return {
      update(dt){
        // bugs: simple wander, bounce off edges
        bugs.forEach(b=>{
          b.turnPhase += dt;
          b.angle += Math.sin(b.turnPhase*0.9)*0.9*dt;
          b.x += Math.cos(b.angle)*b.speed*dt; b.y += Math.sin(b.angle)*b.speed*dt*0.7;
          if(b.x<10||b.x>W-10) b.angle = Math.PI - b.angle;
          if(b.y<30||b.y>H-30) b.angle = -b.angle;
          b.x=Math.max(6,Math.min(W-6,b.x)); b.y=Math.max(24,Math.min(H-24,b.y));
        });

        // butterfly state machine
        butterfly.wing += dt;
        const dxp = butterfly.x-pointer.x, dyp = butterfly.y-pointer.y;
        const scared = butterfly.state==='landed' && Math.hypot(dxp,dyp) < 95;
        if(scared){
          const a = Math.atan2(dyp,dxp);
          butterfly.tx = butterfly.x + Math.cos(a)*260;
          butterfly.ty = butterfly.y + Math.sin(a)*260;
          butterfly.state='fleeing'; butterfly.timer=1.4;
        }
        if(butterfly.state==='entering' || butterfly.state==='fleeing'){
          const dx=butterfly.tx-butterfly.x, dy=butterfly.ty-butterfly.y, d=Math.hypot(dx,dy);
          const sp = butterfly.state==='fleeing' ? 230 : 95;
          if(d>4){ butterfly.x += (dx/d)*sp*dt; butterfly.y += (dy/d)*sp*dt + Math.sin(t*6)*6*dt; }
          else {
            if(butterfly.state==='entering'){ butterfly.state='landed'; butterfly.timer=rand(4,9); }
            else { // reached flee target: leave the screen, come back later
              butterfly.state='gone'; butterfly.timer=rand(5,11);
            }
          }
        } else if(butterfly.state==='landed'){
          butterfly.timer -= dt;
          if(butterfly.timer<=0){ pickLandingSpot(); butterfly.state='entering'; }
        } else if(butterfly.state==='gone'){
          butterfly.timer -= dt;
          if(butterfly.timer<=0) enterFromEdge();
        }

        // caterpillar: amble along the bottom edge, flee a little if the pointer looms close
        cat.y = catY();
        const nearPointer = Math.hypot(cat.x-pointer.x, cat.y-pointer.y) < 70 && pointer.y > H-120;
        if(nearPointer) cat.dir = cat.x < pointer.x ? -1 : 1;
        cat.x += cat.dir*cat.speed*dt;
        if(cat.x<30){ cat.x=30; cat.dir=1; } if(cat.x>W-30){ cat.x=W-30; cat.dir=-1; }
        cat.phase += dt*4;
      },
      draw(){
        // bugs
        bugs.forEach((b,i)=>{
          const flap = Math.abs(Math.sin(t*22+i));
          ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.angle);
          ctx.globalAlpha=.55; ctx.fillStyle=b.color;
          ctx.beginPath(); ctx.ellipse(-3,0,5*flap+1,2.4,0,0,7); ctx.fill();
          ctx.beginPath(); ctx.ellipse(3,0,5*flap+1,2.4,0,0,7); ctx.fill();
          ctx.globalAlpha=1; ctx.fillStyle=b.color;
          ctx.beginPath(); ctx.arc(0,0,2.6,0,7); ctx.fill();
          ctx.restore();
        });

        // butterfly (hidden while off-screen/"gone")
        if(butterfly.state!=='gone'){
          const flap = Math.cos(t*11);
          ctx.save(); ctx.translate(butterfly.x,butterfly.y);
          ctx.fillStyle=butterfly.color; ctx.globalAlpha=.9;
          ctx.save(); ctx.scale(flap,1);
          ctx.beginPath(); ctx.ellipse(-6,-4,7,5,0,0,7); ctx.fill();
          ctx.beginPath(); ctx.ellipse(-6,5,6,4.4,0,0,7); ctx.fill();
          ctx.restore();
          ctx.save(); ctx.scale(flap,1);
          ctx.beginPath(); ctx.ellipse(6,-4,7,5,0,0,7); ctx.fill();
          ctx.beginPath(); ctx.ellipse(6,5,6,4.4,0,0,7); ctx.fill();
          ctx.restore();
          ctx.globalAlpha=1; ctx.fillStyle='#2a2030';
          ctx.beginPath(); ctx.ellipse(0,0,1.6,7,0,0,7); ctx.fill();
          ctx.restore();
        }

        // caterpillar
        ctx.fillStyle='#6fae4f';
        for(let i=0;i<cat.segs;i++){
          const sx = cat.x - cat.dir*i*cat.spacing;
          const hump = Math.sin(cat.phase - i*0.8)*3.2;
          ctx.beginPath(); ctx.arc(sx, cat.y-Math.abs(hump), i===0?4.4:3.6, 0, 7); ctx.fill();
          if(i===0){ ctx.fillStyle='#2a2030'; ctx.beginPath(); ctx.arc(sx+cat.dir*2,cat.y-Math.abs(hump)-1,.9,0,7); ctx.fill(); ctx.fillStyle='#6fae4f'; }
        }
      }
    };
  }

  const scenes = {kis:winterScene, sonbahar:autumnScene, yaz:summerScene, ilkbahar:springScene};
  const scene = (scenes[season] || (()=>null))();
  if(!scene) return;

  let last=performance.now(), raf=0;
  function canRun(){ return effectsEnabled && snowEnabled && !document.hidden; }
  function loop(now){
    raf=0;
    if(!canRun()) return;
    if(lowPowerMode && now-last < 1000/28){ raf=requestAnimationFrame(loop); return; }
    const dt = Math.min((now-last)/1000, .05); last = now; t += dt;
    ctx.clearRect(0,0,W,H);
    scene.update(dt);
    scene.draw();
    raf = requestAnimationFrame(loop);
  }
  function start(){ if(!raf && canRun()){ last=performance.now(); raf=requestAnimationFrame(loop); } }
  function stop(){ if(raf){ cancelAnimationFrame(raf); raf=0; } ctx.clearRect(0,0,W,H); }
  if(canRun()) start();
  window.addEventListener('nightfox:performancechange', (event)=>{ lowPowerMode = Boolean(event.detail?.lowPower); });
  window.addEventListener('nightfox:effectschange', (event)=>{
    effectsEnabled = Boolean(event.detail?.enabled);
    if(canRun()) start(); else stop();
  });
  window.addEventListener('nightfox:snowchange', (event)=>{
    snowEnabled = Boolean(event.detail?.enabled);
    if(canRun()) start(); else stop();
  });
  document.addEventListener('visibilitychange', ()=>{ if(document.hidden) stop(); else start(); });
})();
