(() => {
  'use strict';
  const base = new URL('./media/', document.currentScript.src);
  const expected = 20845219;
  let pending;
  function getVideo() {
    if (!pending) pending = (async () => {
      const buffers = [];
      for (let i = 0; i < 12; i += 4) {
        buffers.push(...await Promise.all(Array.from({length: 4}, (_, j) => {
          const url = new URL('overview.part-' + String(i + j).padStart(2, '0'), base);
          return fetch(url).then(r => {
            if (!r.ok) throw Error('Video download failed: ' + r.status);
            return r.arrayBuffer();
          });
        })));
      }
      const blob = new Blob(buffers, {type: 'video/mp4'});
      if (blob.size !== expected) throw Error('Incomplete video');
      return URL.createObjectURL(blob);
    })().catch(e => { pending = undefined; throw e; });
    return pending;
  }
  function bind(video) {
    if (video.dataset.videoBound) return;
    video.dataset.videoBound = 'true';
    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    status.style.cssText = 'padding:10px 14px;margin:0;background:#eef4fa;color:#173b60;font:inherit;';
    video.insertAdjacentElement('afterend', status);
    async function prepare() {
      status.textContent = 'Loading video…';
      try {
        const url = await getVideo();
        if (!video.isConnected) return;
        video.src = url;
        status.textContent = 'Ready to watch. Tap Play. ';
        const link = document.createElement('a');
        link.href = url;
        link.download = 'GRPS-Title-I-Overview.mp4';
        link.textContent = 'Download video';
        link.style.color = '#174d80';
        status.append(link);
      } catch (e) {
        if (!video.isConnected) return;
        status.textContent = 'Could not load the video. ';
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = 'Try again';
        retry.addEventListener('click', prepare);
        status.append(retry);
      }
    }
    prepare();
  }
  function scan() { document.querySelectorAll('video[data-grps-video]:not([data-video-bound])').forEach(bind); }
  scan();
  new MutationObserver(scan).observe(document.body, {childList: true, subtree: true});
})();
