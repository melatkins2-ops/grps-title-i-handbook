class JSZip{
 constructor(){this.files=[];this.readFiles=new Map()}
 file(name,contents){if(arguments.length===1)return this.readFiles.get(name)||null;this.files.push([name,contents]);return this}
 static async loadAsync(blob){const bytes=new Uint8Array(await blob.arrayBuffer()),dv=new DataView(bytes.buffer),z=new JSZip(),dec=new TextDecoder();let e=-1;for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}if(e<0)throw Error('Not a ZIP file');let pos=dv.getUint32(e+16,true),count=dv.getUint16(e+10,true);for(let j=0;j<count;j++){if(dv.getUint32(pos,true)!==0x02014b50)throw Error('Invalid directory');const method=dv.getUint16(pos+10,true),size=dv.getUint32(pos+20,true),rawSize=dv.getUint32(pos+24,true),nl=dv.getUint16(pos+28,true),xl=dv.getUint16(pos+30,true),cl=dv.getUint16(pos+32,true),loc=dv.getUint32(pos+42,true),name=dec.decode(bytes.slice(pos+46,pos+46+nl));if(dv.getUint32(loc,true)!==0x04034b50)throw Error('Invalid entry');const start=loc+30+dv.getUint16(loc+26,true)+dv.getUint16(loc+28,true);z.readFiles.set(name,{async:async(type)=>{if(rawSize>10*1024*1024)throw Error('Entry too large');let b=bytes.slice(start,start+size);if(method===8)b=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());else if(method!==0)throw Error('Unsupported compression');if(b.length!==rawSize)throw Error('Invalid length');return type==='string'?dec.decode(b):b}});pos+=46+nl+xl+cl}return z}
 
 async generateAsync(opts){
 const enc=new TextEncoder(),parts=[],central=[];let off=0,cs=0;
 const put=(dv,pos,val,size)=>size===2?dv.setUint16(pos,val,true):dv.setUint32(pos,val>>>0,true);
 const crc=b=>{let c=0xffffffff;for(const n of b){c^=n;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return(c^0xffffffff)>>>0};
 for(const [name,body] of this.files){const n=enc.encode(name),b=enc.encode(body),c=crc(b),h=new Uint8Array(30),dv=new DataView(h.buffer);put(dv,0,0x04034b50,4);put(dv,4,20,2);put(dv,6,0x800,2);put(dv,14,c,4);put(dv,18,b.length,4);put(dv,22,b.length,4);put(dv,26,n.length,2);parts.push(h,n,b);
 const cd=new Uint8Array(46),v=new DataView(cd.buffer);put(v,0,0x02014b50,4);put(v,4,20,2);put(v,6,20,2);put(v,8,0x800,2);put(v,16,c,4);put(v,20,b.length,4);put(v,24,b.length,4);put(v,28,n.length,2);put(v,42,off,4);central.push(cd,n);cs+=cd.length+n.length;off+=h.length+n.length+b.length;
 }
 const end=new Uint8Array(22),v=new DataView(end.buffer);put(v,0,0x06054b50,4);put(v,8,this.files.length,2);put(v,10,this.files.length,2);put(v,12,cs,4);put(v,16,off,4);
 return new Blob([...parts,...central,end],{type:opts.mimeType});
 }
}

window.JSZip=JSZip;
