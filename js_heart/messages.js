// Sample horizontal spans from the animated mesh so complete lines fit as it turns.
const heartMessages = (() => {
  const layer = document.querySelector('#messages');
  const ctx = layer.getContext('2d');
  const vertex = new THREE.Vector3();
  const projection = new THREE.Matrix4();
  const phrase = '想你了，小曼酱';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bands = 48;
  const left = new Float32Array(bands), right = new Float32Array(bands);
  function draw(time, mesh, camera, surface) {
    const w = surface.width, h = surface.height;
    if (layer.width !== w || layer.height !== h) {
      layer.width = w;
      layer.height = h;
    }
    ctx.clearRect(0,0,w,h);
    projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(mesh.matrixWorld);
    const points = mesh.geometry.attributes.position;
    let top = h, bottom = 0;
    for (let i=0;i<points.count;i+=5) {
      vertex.fromBufferAttribute(points,i).applyMatrix4(projection);
      const y = (1-vertex.y)*h/2;
      top = Math.min(top,y);
      bottom = Math.max(bottom,y);
    }
    top = Math.max(0,top);
    bottom = Math.min(h,bottom);
    const height = bottom-top;
    if (height < 60) return;
    left.fill(w); right.fill(0);
    for (let i=0;i<points.count;i+=2) {
      vertex.fromBufferAttribute(points,i).applyMatrix4(projection);
      const x = (1+vertex.x)*w/2;
      const band = Math.floor(((1-vertex.y)*h/2-top)*bands/height);
      if (band<0 || band>=bands) continue;
      left[band]=Math.min(left[band],x);
      right[band]=Math.max(right[band],x);
    }
    const size = Math.max(13, Math.min(19,Math.round(Math.min(w,h)/26)));
    const rows = Math.min(w,h) < 600 ? 4 : 6;
    ctx.save();
    ctx.font = '700 '+size+'px "Songti SC", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffbe7d';
    ctx.shadowColor = '#5e142e';
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 1;
    const width = ctx.measureText(phrase).width;
    for (let row=0;row<rows;row++) {
      const phase = reduced ? .5 : (time/4800+row*.618)%1;
      const y = top + height*(.135 + .72*(row+.72-phase*.55)/rows);
      const band = Math.floor((y-top)*bands/height);
      const margin = Math.ceil(size*.6*bands/height);
      let l=0, r=w;
      for(let i=Math.max(0,band-margin);i<=Math.min(bands-1,band+margin);i++){
        l=Math.max(l,left[i]); r=Math.min(r,right[i]);
      }
      const room = r-l-14;
      if (room < width+12) continue;
      ctx.globalAlpha = Math.min(1,phase*5,(1-phase)*5)*Math.min(1,(room-width-12)/12);
      const offset = Math.sin(row*4.1+.6)*(room-width)*.28;
      ctx.fillText(phrase,(l+r)/2+offset,y);
    }
    ctx.restore();
    // Clip even at extreme viewing angles, using the alpha of this exact WebGL frame.
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(surface,0,0);
    ctx.globalCompositeOperation = 'source-over';
  }
  return { enabled:false, draw };
})();
