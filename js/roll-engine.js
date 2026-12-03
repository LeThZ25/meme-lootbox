export const EARLY_MYTHIC_RATE=.01;
export const EARLY_LEGENDARY_RATE=.04;
export const MYTHIC_MISS_RATE=.5;

export function resolveRoll({memes,config,owned,pity,forcedId,random=Math.random}) {
  const choose=rarity=>{
    const pool=memes.filter(m=>m.rarity===rarity);
    const fresh=pool.filter(m=>!owned.has(m.id));
    const options=fresh.length?fresh:pool;
    return options[Math.floor(random()*options.length)];
  };
  // Pity cannot be downgraded, including when a share link is present.
  if(pity>=9)return {meme:choose('mythic'),signal:'mythic',miss:false,pity:true};
  const forced=memes.find(m=>m.id===forcedId);
  if(forced)return {meme:forced,signal:forced.rarity,miss:false};
  let roll=random()*100,rarity='common';
  for(const [key,c] of Object.entries(config)){roll-=c.weight;if(roll<0){rarity=key;break;}}
  const miss=rarity==='mythic'&&random()<MYTHIC_MISS_RATE;
  return {meme:choose(miss?'legendary':rarity),signal:rarity,miss};
}
