const {run,O}=require('./lib');run(async mk=>{let p=await mk({viewport:{width:1280,height:900}});
console.log('kcal',await p.textContent('#mk'),'badges',await p.locator('#items .rt').allTextContents(),await p.textContent('#ql'));
await p.click('#save');await p.fill('#txt','沙甸魚一罐，臭豆腐一碟');await p.waitForTimeout(300);console.log(await p.textContent('#items'));await p.click('#unk [data-g=""]');await p.click('#save');
await p.click('#log [data-a=edit] >> nth=0');await p.fill('#q0','2');await p.click('#save');await p.click('#log [data-a=del] >> nth=0');await p.click('#toast button');console.log('entries',await p.locator('#log .en').count());
await p.click('#cup5');await p.selectOption('#lv','2000');await p.click('#ord [data-o="1"]');await p.click('#lang');await p.reload();await p.waitForTimeout(400);
console.log(await p.textContent('h1'),await p.textContent('#dk'),await p.getAttribute('#ord [data-o="1"]','aria-pressed'));await p.screenshot({path:O+'/b.png',fullPage:true})})
