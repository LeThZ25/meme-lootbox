let apiPromise;
export function loadYouTubeAPI() {
  if(window.YT?.Player)return Promise.resolve(window.YT);
  if(apiPromise)return apiPromise;
  apiPromise=new Promise((resolve,reject)=>{
    const previous=window.onYouTubeIframeAPIReady;
    const timeout=setTimeout(()=>{apiPromise=null;reject(new Error('YouTube API timeout'));},12000);
    window.onYouTubeIframeAPIReady=()=>{clearTimeout(timeout);previous?.();resolve(window.YT);};
    const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;
    script.onerror=()=>{clearTimeout(timeout);apiPromise=null;script.remove();reject(new Error('YouTube API unavailable'));};
    document.head.append(script);
  });
  return apiPromise;
}
