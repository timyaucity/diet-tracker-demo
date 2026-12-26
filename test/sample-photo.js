// Makes a plain JPEG for the photo test, so no personal photo is stored in the repository.
exports.make=async(p)=>Buffer.from(await p.evaluate(()=>{const c=document.createElement('canvas');c.width=1600;c.height=1200;const x=c.getContext('2d');x.fillStyle='#c93';x.fillRect(0,0,1600,1200);return c.toDataURL('image/jpeg').split(',')[1]}),'base64');
