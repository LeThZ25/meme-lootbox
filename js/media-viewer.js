import { loadYouTubeAPI } from './youtube-player.js';
import { MEME_MEDIA } from './meme-media.js';

export class MediaViewer {
  constructor(audio) {
    this.audio=audio;this.generation=0;this.player=null;
    this.auto=document.getElementById('autoplayToggle');
    try{this.auto.checked=JSON.parse(localStorage.getItem('meme_autoplay')??'true')===true;}catch{this.auto.checked=true;}
    this.auto.addEventListener('change',()=>{try{localStorage.setItem('meme_autoplay',JSON.stringify(this.auto.checked));}catch{} if(!this.auto.checked)this.stop();});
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
    source.textContent=this.current?.localVideo?'Hoạt hình gốc · Memevault ↗':this.current?'Nguồn video · '+this.current.credit+' ↗':'Tìm hiểu thêm ↗';
    document.getElementById('mediaStatus').textContent=this.current?'Ảnh preview từ video · Bấm xem để nghe âm thanh của clip.':'';
  }
  autoplay() {
    if(this.auto.checked && document.documentElement.dataset.motion!=='off' && !document.hidden)this.open({automatic:true});
  }
  async open({automatic=false}={}) {
    if(!this.current)return;
    this.stop();
    const generation=this.generation;
    const status=document.getElementById("mediaStatus");
    if(this.current.localVideo){
      const video=document.createElement('video');video.src=this.current.localVideo;video.poster=this.current.poster;
      video.controls=true;video.playsInline=true;video.width=480;video.height=270;video.loop=true;
      video.muted=this.audio.muted;video.volume=this.audio.volume;
      this.box.replaceChildren(video);this.box.hidden=false;this.close.hidden=false;
      this.audio.master?.gain.setValueAtTime(0,this.audio.ctx.currentTime);
      status.textContent='Hoạt hình gốc của Memevault · Có thể tạm dừng bằng nút trong video.';
      video.play().catch(()=>{if(generation===this.generation){video.muted=true;video.play().catch(()=>{status.textContent='Bấm Play trong video để bắt đầu.';});}});
      if(!automatic)this.close.focus({preventScroll:true});
      return;
    }
    const frame=document.createElement('iframe');
    frame.title='Video minh họa: '+document.getElementById('memeTitle').textContent;
    frame.src=`https://www.youtube-nocookie.com/embed/${this.current.videoId}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}&mute=${automatic||this.audio.muted?1:0}`;
    frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy='strict-origin-when-cross-origin';
    frame.allowFullscreen=true;
    document.getElementById("memeCard").style.transform="";
    this.box.replaceChildren(frame);this.box.hidden=false;this.close.hidden=false;
    this.play.textContent='↻ Phát lại clip';
    this.audio.master?.gain.setValueAtTime(0,this.audio.ctx.currentTime);
    document.getElementById('mediaStatus').textContent='Âm thanh clip điều chỉnh trong trình phát. Nếu video bị chặn, dùng liên kết nguồn bên dưới.';
    if(!automatic)this.close.focus({preventScroll:true});
    try {
      const YT=await loadYouTubeAPI();
      if(generation!==this.generation)return;
      this.player=new YT.Player(frame,{events:{
        onReady:event=>{
          if(generation!==this.generation)return;
          event.target.setVolume(Math.round(this.audio.volume*100));
          if(this.audio.muted)event.target.mute();else event.target.unMute();
          event.target.playVideo();
        },
        onAutoplayBlocked:event=>{
          if(generation!==this.generation)return;
          event.target.mute();event.target.playVideo();
          status.textContent='Trình duyệt chặn tự phát có tiếng. Video phát tắt tiếng; bấm loa trong video để nghe.';
        },
        onError:()=>{if(generation===this.generation)status.textContent='Video không phát được tại đây. Bấm Xem trên YouTube để mở nguồn.';}
      }});
    } catch {
      if(generation===this.generation)status.textContent='Nếu video chưa tự chạy, bấm Play trong video. Bạn cũng có thể mở nguồn trên YouTube.';
    }
  }
  stop() {
    this.generation++;
    this.player?.destroy();this.player=null;
    this.box.querySelector('video')?.pause();
    this.box.replaceChildren();this.box.hidden=true;this.close.hidden=true;
    this.play.textContent='▶ Xem clip & âm thanh';
    this.audio.master?.gain.setValueAtTime(this.audio.muted?0:this.audio.volume,this.audio.ctx.currentTime);
  }
}
