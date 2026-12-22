/* ---------- sticker ---------- */
function stickerSVG(u,got,cls){
 const n=18,pts=[];for(let k=0;k<n*2;k++){const a=Math.PI*k/n,r=k%2?52:57;pts.push((60+r*Math.cos(a)).toFixed(1)+','+(58+r*Math.sin(a)).toFixed(1))}
 const id='g'+u.id+(cls||''),c=got?u.color:'#b8bcc8',s=unitStars(u),ns=nSteps(u);
 return `<svg viewBox="0 0 120 124" class="${cls||''}" aria-label="Sticker Unit ${u.no}"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".85"/></radialGradient><clipPath id="c${id}"><polygon points="${pts.join(' ')}"/></clipPath></defs>
 <polygon points="${pts.join(' ')}" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
 <polygon points="${pts.join(' ')}" fill="url(#${id})"/>
 <circle cx="60" cy="56" r="36" fill="#fff" opacity=".9"/>
 <circle cx="60" cy="56" r="36" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="4 5" opacity=".6"/>
 <text x="60" y="${got?71:72}" font-size="${got?40:38}" text-anchor="middle" ${got?'':'fill="#9aa0ad" font-weight="800" font-family="Baloo 2,sans-serif"'}>${got?u.sticker:'?'}</text>
 ${got?`<g clip-path="url(#c${id})"><rect class="shine" x="40" y="-20" width="16" height="170" fill="#fff" opacity=".35"/></g>`:''}
 <path d="M14 96 L106 96 L100 108 L106 120 L14 120 L20 108Z" fill="${got?'#1d2a4d':'#8a90a0'}"/>
 <text x="60" y="113" font-size="12" text-anchor="middle" fill="#fff" font-weight="800" font-family="Baloo 2,sans-serif">${got?(u.kind==='enr'||u.lt?u.lb:SUBJ[subOf(u)].label).toUpperCase()+' '+u.no:s+'/'+ns+' ⭐'}</text>
 ${got?'<text x="100" y="22" font-size="16">✨</text><text x="10" y="40" font-size="11">⭐</text>':''}</svg>`;
}
function stickers(){
 const got=DATA.filter(done).length;
 modal(`<h3>Sổ sticker ${SUBJ[sub].name}</h3><p style="margin:0">Đã sưu tầm <b>${got}/${DATA.length}</b> sticker</p><div class="meter"><i style="width:${Math.round(got/Math.max(1,DATA.length)*100)}%"></i></div>
 <div class="book"><div class="stk">${DATA.map((u,k)=>{const g=done(u);return `<button class="${g?'got':'off'}" data-st="${u.id}" style="--d:${(k%5)*.4}s;--r:${k%2?3:-3}deg">${stickerSVG(u,g)}<span>${esc(u.title)}</span></button>`}).join('')}</div></div>
 <p class="note">Học xong tất cả các chặng của một bài để bóc sticker mới. Bấm vào sticker để xem to.</p><button class="big" id="mOk">Đóng</button>`);
 $('#mOk').onclick=closeModal;
 $('#modalBox').querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const u=DATA.find(x=>x.id===b.dataset.st),g=done(u);
  modal(`${stickerSVG(u,g,'bigstk')}<h3>${g?esc(u.title):'Chưa mở khoá'}</h3><p>${g?(u.words?u.words.map(w=>w.pic+' '+esc(w.en||w.w)).join(' · '):esc(u.vi||'')):'Con cần thêm '+(nSteps(u)-unitStars(u))+' ngôi sao ở '+(u.lb||SUBJ[subOf(u)].label)+' '+u.no+' nữa nhé!'}</p><div class="row"><button class="ghost" id="mBack">← Sổ sticker</button>${g?'<button class="big" id="mSay">🔊 Nghe</button>':''}</div>`);
  $('#mBack').onclick=stickers;if(g){$('#mSay').onclick=()=>subOf(u)==='en'?speak(u.title+'! '+(u.words||[]).map(w=>w.en).join(', ')):speak(u.title,'vi');beep(true)}});
}

