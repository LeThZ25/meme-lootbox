import { MEME_MEDIA } from '../js/meme-media.js';
import assert from 'node:assert/strict';
import { MEMES,RARITY_CONFIG } from '../js/memes-data.js';
import { MYTHIC_PROFILES } from '../js/mythic-profiles.js';
import { resolveRoll } from '../js/roll-engine.js';
assert.equal(new Set(MEMES.map(m=>m.id)).size,MEMES.length);
assert.equal(new Set(MEMES.map(m=>m.num)).size,MEMES.length);
for(const m of MEMES){
 const media=MEME_MEDIA[m.id];
 assert.ok(media?.explanation && media.poster && media.credit && media.sourceUrl,`Missing media/context: ${m.id}`);
 assert.ok(media.clip?.start>=0 && media.clip.end>media.clip.start && media.clip.end-media.clip.start<=15,`Unbounded clip: ${m.id}`);
 assert.ok(media.localVideo || /^[a-zA-Z0-9_-]{11}$/.test(media.videoId),`Invalid player: ${m.id}`);
}
const mythics=MEMES.filter(m=>m.rarity==='mythic');
for(const m of mythics){assert.ok(MEME_MEDIA[m.id]?.explanation && /^[a-zA-Z0-9_-]{11}$/.test(MEME_MEDIA[m.id].videoId),`Missing verified media: ${m.id}`);const p=MYTHIC_PROFILES[m.id];assert.ok(p?.motif&&p?.notes.length>=4,`Missing Mythic profile: ${m.id}`);}
assert.equal(new Set(mythics.map(m=>MYTHIC_PROFILES[m.id].motif)).size,mythics.length);
assert.equal(new Set(mythics.map(m=>JSON.stringify(MYTHIC_PROFILES[m.id].notes))).size,mythics.length);
const base={memes:MEMES,config:RARITY_CONFIG,owned:new Set(),pity:0};
const sequence=(...values)=>()=>{assert.ok(values.length);return values.shift();};
let r=resolveRoll({...base,random:sequence(0,0,0)});assert.equal(r.miss,true);assert.equal(r.meme.rarity,'legendary');
r=resolveRoll({...base,random:sequence(0,.9,0)});assert.equal(r.miss,false);assert.equal(r.meme.rarity,'mythic');
r=resolveRoll({...base,pity:9,forcedId:'doge',random:()=>0});assert.equal(r.meme.rarity,'mythic');assert.equal(r.pity,true);
r=resolveRoll({...base,forcedId:'rick',random:()=>0});assert.equal(r.meme.id,'rick');assert.equal(r.miss,false);
console.log(`PASS: ${MEMES.length} unique memes; ${mythics.length} distinct Mythic motifs/scores; downgrade, win, forced link and protected pity.`);
