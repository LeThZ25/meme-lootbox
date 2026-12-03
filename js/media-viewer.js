import { MEME_MEDIA } from './meme-media.js';

export class MediaViewer {
  constructor(audio) {
    this.audio=audio;
    this.box=document.getElementById('sourcePlayer');
    this.play=document.getElementById('playSourceBtn');
    this.close=document.getElementById('closeSourceBtn');
    this.play.addEventListener('click',()=>this.open());
    this.close.addEventListener('click',()=>{this.stop();this.play.focus();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.stop();});
  }
  show(meme) {
    this.stop();this.current=MEME_MEDIA[meme.id];
    document.getElementById('memeContext').hidden=!this.current;
    this.play.hidden=!this.current;
    document.getElementById('memeExplanation').textContent=this.current?.explanation||'';
    const source=document.getElementById('memeSource');
    source.href=this.current?.sourceUrl||meme.url;
    source.textContent=this.current?'Nguồn video · YouTube ↗':'Tìm hiểu thêm ↗';
    document.getElementById('mediaStatus').textContent=this.current?'Ảnh preview từ video · Bấm xem để nghe âm thanh của clip.':'';
  }
  open() {
    if(!this.current)return;
    this.stop();
    // Only create the third-party player after an explicit play action.
    const frame=document.createElement('iframe');
    frame.title='Video minh họa: '+document.getElementById('memeTitle').textContent;
    frame.src=`https://www.youtube-nocookie.com/embed/${this.current.videoId}?autoplay=1&playsinline=1&rel=0&mute=${this.audio.muted?1:0}`;
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.allowFullscreen=true;
    document.getElementById("memeCard").style.transform="";
    this.box.replaceChildren(frame);this.box.hidden=false;this.close.hidden=false;
    this.play.textContent='↻ Phát lại clip';
    this.audio.master?.gain.setValueAtTime(0,this.audio.ctx.currentTime);
    document.getElementById('mediaStatus').textContent='Âm thanh clip điều chỉnh trong trình phát. Nếu video bị chặn, dùng liên kết nguồn bên dưới.';
    this.close.focus({preventScroll:true});
  }
  stop() {
    this.box.replaceChildren();this.box.hidden=true;this.close.hidden=true;
    this.play.textContent='▶ Xem clip & âm thanh';
    this.audio.master?.gain.setValueAtTime(this.audio.muted?0:this.audio.volume,this.audio.ctx.currentTime);
  }
}
