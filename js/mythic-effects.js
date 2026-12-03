import { MYTHIC_PROFILES } from './mythic-profiles.js';

// Dedicated Mythic stage; every motif has its own choreography.
export function drawMythic(ctx, W, H, t, meme) {
  const p = MYTHIC_PROFILES[meme.id];
  if (!p) throw new Error(`Missing Mythic art/SFX: ${meme.id}`);
  ctx.fillStyle = '#080511'; ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W/2,H/2,5,W/2,H/2,W*.7);
  glow.addColorStop(0,p.color+'70'); glow.addColorStop(1,'#080511');
  ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle=p.color;ctx.fillStyle=p.color;ctx.lineWidth=2;
  const symbol=(s,x,y,size=45,angle=0,sx=1)=>{ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(sx,1);ctx.font=`${size}px sans-serif`;ctx.textAlign='center';ctx.fillText(s,0,14);ctx.restore();};
  const line=(x,y,a,b)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();};
  for(let i=0;i<18;i++) {
    const u=i/18, a=u*Math.PI*2+t, x=u*W;
    switch(p.motif) {
      case 'disco':ctx.globalAlpha=.3;line(x,0,W-x,H);ctx.globalAlpha=1;symbol('♪',x,50+Math.sin(t*3+i)*25,20);break;
      case 'procession':if(i<6)symbol('🕴️',60+i*70,H*.65+Math.sin(t*5+i)*12,40);break;
      case 'monument':line(x,H,x+Math.sin(t)*18,60);break;
      case 'brass':ctx.beginPath();ctx.arc(W/2,H/2,(i*18+t*90)%280,0,Math.PI*2);ctx.stroke();break;
      case 'aura':line(W/2+Math.cos(a)*70,H/2+Math.sin(a)*70,W/2+Math.cos(a)*210,H/2+Math.sin(a)*210);break;
      case 'swamp':symbol('🫧',x,H-((t*35+i*21)%H),18+i%4*5);break;
      case 'stars':symbol('★',(x+t*35)%W,45+(i*53)%180,16+i%3*8,a);break;
      case 'echo':symbol('♪',W/2+Math.cos(a)*150,H/2+Math.sin(a)*70,23);break;
      case 'dance':ctx.globalAlpha=.3;ctx.fillRect(x,H-30-Math.abs(Math.sin(t*5+i))*100,18,160);ctx.globalAlpha=1;break;
      case 'rain':line(x,(i*31+t*150)%H,x-10,(i*31+t*150)%H+30);break;
      case 'vortex':symbol('✦',W/2+Math.cos(a+i)*i*12,H/2+Math.sin(a+i)*i*6,20);break;
      case 'orbit':symbol('✦',(x+t*100)%W,(i*47)%H,18);line((x+t*100)%W,(i*47)%H,(x+t*100)%W-30,(i*47)%H+12);break;
      case 'drift':line(x,H,x+150,H/2);break;
      case 'race':ctx.fillRect((x-t*220+W*100)%W,H*.7+i%3*18,55,3);break;
      case 'wide':line(x,45,x,H-40);break;
      case 'samba':symbol('💜',x,120+Math.sin(t*3+i)*60,20,Math.sin(t+i));break;
      case 'sax':symbol(i%2?'♫':'♬',x,H-((i*27+t*65)%H),25,Math.sin(t+i)*.4);break;
      case 'crabs':if(i<8)symbol('🦀',35+i*60,205+Math.sin(t*7+i)*12,28);break;
      case 'bounce':if(i<5)symbol('🍇',50+i*95,80+Math.abs(Math.sin(t*4+i))*90,25);break;
      case 'burrow':if(i<9)symbol(i===8?'🍄':'🦡',50+i%5*90,70+Math.floor(i/5)*110+Math.sin(t*6+i)*9,30);break;
      case 'zoom':line(W/2+Math.cos(a-t)*90,H/2+Math.sin(a-t)*50,W/2+Math.cos(a-t)*300,H/2+Math.sin(a-t)*180);break;
      case 'charge':symbol('⚔️',(x+t*170)%W,70+i%3*60,24,-.5);break;
      case 'power':line(x,H,x+Math.sin(t*3+i)*35,30+i%3*20);break;
      case 'slash':line((x+t*260)%W,0,(x+t*260)%W-170,H);break;
      case 'clock':line(W/2+Math.cos(a-t)*85,H/2+Math.sin(a-t)*85,W/2+Math.cos(a-t)*100,H/2+Math.sin(a-t)*100);break;
      case 'arrows':symbol('➶',W/2+Math.cos(a)*160,H/2+Math.sin(a)*80,32,a);break;
      case 'victory':symbol('★',x,(i*37+t*45)%H,20);break;
    }
  }
  let scale=1,angle=0,y=H*.5;
  if(['disco','dance','samba','crabs','bounce','burrow'].includes(p.motif)){y+=Math.sin(t*6)*16;angle=Math.sin(t*4)*.16;}
  if(p.motif==='wide')scale=1.8+Math.sin(t)*.3;
  if(p.motif==='zoom')scale=1+Math.sin(t*2)*.35;
  if(p.motif==='clock'){line(W/2,H/2,W/2+Math.cos(-t)*68,H/2+Math.sin(-t)*68);}
  if(['drift','race'].includes(p.motif))angle=Math.sin(t*3)*.25;
  symbol(p.symbol,W/2,y,83,angle,scale);
  ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 14px sans-serif';ctx.fillText(meme.title,W/2,H-18,W-24);
  ctx.fillStyle=p.color;ctx.font='bold 11px sans-serif';ctx.fillText('MYTHIC EXCLUSIVE / '+p.motif.toUpperCase(),W/2,23);
}

export function playMythic(audio, id) {
  const p=MYTHIC_PROFILES[id];
  if(!p) throw new Error(`Missing Mythic SFX: ${id}`);
  // Explicit, individually scored synthesized sound signature, not a shared preset.
  p.notes.forEach((f,i)=>{
    audio.tone(f,p.wave,.24,.12,i*p.tempo);
    audio.tone(f/2,'sine',.35,.08,i*p.tempo);
  });
}
