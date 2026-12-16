(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={home:`<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>`,book:`<path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/>`,brush:`<path d="m14.5 4.5 5 5"/><path d="m4 20 3.4-.8L19.5 7 17 4.5 4.8 16.6z"/><path d="m13.5 6 4.5 4.5"/><path d="M4 20h6"/>`,quiz:`<circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 1 1 4.2 2.2c-1 .7-1.6 1.2-1.6 2.6"/><circle cx="12" cy="17.2" r=".7" fill="currentColor" stroke="none"/>`,flame:`<path d="M12 22c4 0 7-2.7 7-6.6 0-3-1.8-5-3.7-6.8-.6-.6-1.3-1.4-1.8-2.6-2 1.3-3.1 3.2-3.1 5.2-1-.7-1.5-1.6-1.8-2.8C6.4 10 5 12.3 5 15.4 5 19.3 8 22 12 22z"/><path d="M12 22c-1.8 0-3-1.4-3-3.2 0-1.7 1.1-2.7 2.9-4.6 1.7 1.9 3.1 3 3.1 4.7 0 1.7-1.2 3.1-3 3.1z"/>`,volume:`<path d="M4 9.5v5h3.5l4.5 3.8V5.7L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.2 6.3a7.8 7.8 0 0 1 0 11.4"/>`,arrowRight:`<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>`,arrowLeft:`<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>`,check:`<path d="m5 12.5 4.5 4.5L19 7.5"/>`,play:`<path d="M8 5.5v13l10.5-6.5z"/>`,refresh:`<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16"/><path d="M20 20v-4h-4"/>`,eye:`<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,clock:`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>`,trophy:`<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1.5A3.5 3.5 0 0 0 8.5 11"/><path d="M16 6h3v1.5A3.5 3.5 0 0 1 15.5 11"/><path d="M12 13v4"/><path d="M8.5 20h7"/><path d="M10 17h4v3h-4z"/>`,bulb:`<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>`,sparkles:`<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>`,users:`<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5a3.5 3.5 0 0 1 0 7"/><path d="M17 14.5a6.5 6.5 0 0 1 4.5 5.5"/>`,utensils:`<path d="M7 3v8"/><path d="M4 3v4a3 3 0 0 0 6 0V3"/><path d="M7 11v10"/><path d="M17 3c-2 2-3 5-3 8h3v10"/><path d="M17 3v8"/>`,chat:`<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8"/><path d="M8 12.5h5"/>`,hash:`<path d="M9 3 7 21"/><path d="M17 3l-2 18"/><path d="M4 9h17"/><path d="M3 15h17"/>`,close:`<path d="M6 6l12 12"/><path d="M18 6 6 18"/>`,star:`<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>`,target:`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>`,arrowUpRight:`<path d="M7 17 17 7"/><path d="M8 7h9v9"/>`,menu:`<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>`,shield:`<path d="M12 3 5 6v5c0 4.4 2.8 8 7 10 4.2-2 7-5.6 7-10V6z"/><path d="m9 12 2 2 4-4"/>`,lock:`<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.5"/>`,user:`<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>`,map:`<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14"/><path d="M15 6v14"/>`,paw:`<circle cx="6" cy="9" r="2"/><circle cx="10.5" cy="5.5" r="2"/><circle cx="15.5" cy="5.5" r="2"/><circle cx="20" cy="9" r="2"/><path d="M12.8 11.5c-2.4 0-4 1.5-5.4 3.3-1.2 1.5-2.6 3-2.6 4.7 0 1.6 1.2 2.5 2.7 2.5 1.4 0 2.6-.7 4.9-.7s3.7.7 5 .7c1.5 0 2.7-.9 2.7-2.5 0-1.7-1.4-3.2-2.6-4.7-1.4-1.8-2.6-3.3-5-3.3z"/>`,calendar:`<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v4"/><path d="M16 3v4"/><path d="M3.5 10h17"/><path d="M8 14h2"/><path d="M14 14h2"/><path d="M8 17.2h2"/>`,mic:`<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/>`,hand:`<path d="M8 12V6a1.5 1.5 0 0 1 3 0v5"/><path d="M11 11V5a1.5 1.5 0 0 1 3 0v6"/><path d="M14 11V7a1.5 1.5 0 0 1 3 0v7"/><path d="M17 11.5V10a1.5 1.5 0 0 1 3 0v5.5c0 3.6-2.4 6-6 6h-1.5c-2.2 0-3.7-.7-5.2-2.3L4 15.5a1.6 1.6 0 0 1 2.3-2.2L8 15"/>`};function t(t,n=20,r=``){return`<svg class="icon ${r}" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e[t]??``}</svg>`}var n=`hanzi-kita:progress:v1`,r=()=>({completedLessons:[],masteredHanzi:[],quizBest:0,quizAttempts:0,quizXp:0,activityDates:[],speakingDone:[],pitStopsDone:[]});function i(){try{let e=localStorage.getItem(n);if(!e)return r();let t=JSON.parse(e);return{...r(),...t,completedLessons:Array.isArray(t.completedLessons)?t.completedLessons:[],masteredHanzi:Array.isArray(t.masteredHanzi)?t.masteredHanzi:[],quizBest:Number.isFinite(t.quizBest)?t.quizBest:0,quizAttempts:Number.isFinite(t.quizAttempts)?t.quizAttempts:0,quizXp:Number.isFinite(t.quizXp)?t.quizXp:0,activityDates:Array.isArray(t.activityDates)?t.activityDates:[],speakingDone:Array.isArray(t.speakingDone)?t.speakingDone:[],pitStopsDone:Array.isArray(t.pitStopsDone)?t.pitStopsDone:[]}}catch{return r()}}var a=i(),o=new Set;function s(){try{localStorage.setItem(n,JSON.stringify(a))}catch{}for(let e of o)e(a)}function c(){for(let e of o)e(a)}function l(e){return o.add(e),()=>o.delete(e)}function u(){return a}function d(e=new Date){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function f(){let e=d();a.activityDates.includes(e)||(a.activityDates=[...a.activityDates,e].slice(-400))}function p(e=new Date){let t=new Set(a.activityDates);if(t.size===0)return 0;let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());if(!t.has(d(n))&&(n.setDate(n.getDate()-1),!t.has(d(n))))return 0;let r=0;for(;t.has(d(n));)r+=1,n.setDate(n.getDate()-1);return r}function m(){return a.completedLessons.length}function h(){return a.masteredHanzi.length}function g(){return a.completedLessons.length*20+a.masteredHanzi.length*10+a.quizXp}function _(e){return a.completedLessons.includes(e)}function v(e){return a.completedLessons.includes(e)?(a.completedLessons=a.completedLessons.filter(t=>t!==e),s(),!1):(a.completedLessons=[...a.completedLessons,e],f(),s(),!0)}function y(e){return a.speakingDone.includes(e)}function b(e){return a.speakingDone.includes(e)?(a.speakingDone=a.speakingDone.filter(t=>t!==e),s(),!1):(a.speakingDone=[...a.speakingDone,e],f(),s(),!0)}function x(e){return a.pitStopsDone.includes(e)}function S(e){return a.pitStopsDone.includes(e)?(a.pitStopsDone=a.pitStopsDone.filter(t=>t!==e),s(),!1):(a.pitStopsDone=[...a.pitStopsDone,e],f(),s(),!0)}function C(e){return a.masteredHanzi.includes(e)}function ee(e){return!a.masteredHanzi.includes(e)&&(a.masteredHanzi=[...a.masteredHanzi,e],f(),s(),!0)}function w(e){let t=e>a.quizBest;return a.quizAttempts+=1,t&&(a.quizBest=e),a.quizXp+=Math.max(0,e)*2,e>0&&f(),s(),{isNewBest:t&&e>0}}function T(){a=r();try{localStorage.removeItem(n)}catch{}c()}typeof window<`u`&&window.addEventListener(`storage`,e=>{e.key===n&&(a=i(),c())});function E(e=``){return String(e).replace(/[&<>"']/g,e=>{switch(e){case`&`:return`&amp;`;case`<`:return`&lt;`;case`>`:return`&gt;`;case`"`:return`&quot;`;default:return`&#39;`}})}var D=[];function O(){`speechSynthesis`in window&&(D=window.speechSynthesis.getVoices()||[])}typeof window<`u`&&`speechSynthesis`in window&&(O(),window.speechSynthesis.addEventListener?.(`voiceschanged`,O));function k(e){if(typeof window>`u`||!(`speechSynthesis`in window)||window.SpeechSynthesisUtterance===void 0)return!1;try{let t=String(e).replace(/[？?！!。，,、；;：:]/g,` `).replace(/\s+/g,` `).trim(),n=new SpeechSynthesisUtterance(t);n.lang=`ja-JP`,n.rate=.78,n.pitch=1,D.length===0&&O();let r=D.find(e=>/^ja[-_]JP/i.test(e.lang))||D.find(e=>/^ja/i.test(e.lang))||D.find(e=>/japanese|日本語/i.test(e.name));return r&&(n.voice=r),window.speechSynthesis.cancel(),window.speechSynthesis.speak(n),!0}catch{return!1}}function A(e,{label:n=``,extraClass:r=``}={}){let i=!!n;return`<button type="button" class="speak-btn ${i?`speak-btn-label`:``} ${r}" data-speak="${E(e)}" aria-label="Dengarkan pelafalan ${E(e)}" title="Dengarkan pelafalan">${t(`volume`,18)}${i?`<span>${E(n)}</span>`:``}</button>`}function j(e,n=`default`){let r=document.getElementById(`toast-region`);if(!r)return;let i=document.createElement(`div`);i.className=`toast toast-${n}`,i.setAttribute(`role`,`status`),i.innerHTML=`${t(n===`success`?`check`:n===`error`?`close`:`sparkles`,18)}<span>${E(e)}</span>`,r.appendChild(i),requestAnimationFrame(()=>i.classList.add(`is-visible`)),window.setTimeout(()=>{i.classList.remove(`is-visible`),window.setTimeout(()=>i.remove(),260)},3200)}function te({title:e,message:n,confirmText:r=`Ya, lanjutkan`,cancelText:i=`Batal`,danger:a=!1}){return new Promise(o=>{document.getElementById(`dialog-root`)||document.body;let s=document.createElement(`div`);s.className=`dialog-backdrop`,s.innerHTML=`
      <div class="dialog-card" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-desc">
        <div class="dialog-icon ${a?`is-danger`:``}">${t(a?`refresh`:`bulb`,22)}</div>
        <h2 id="dialog-title">${E(e)}</h2>
        <p id="dialog-desc">${E(n)}</p>
        <div class="dialog-actions">
          <button type="button" class="btn btn-outline" data-dialog-action="cancel">${E(i)}</button>
          <button type="button" class="btn ${a?`btn-danger`:`btn-primary`}" data-dialog-action="confirm">${E(r)}</button>
        </div>
      </div>`;let c=document.activeElement,l=e=>{document.removeEventListener(`keydown`,u),s.remove(),c instanceof HTMLElement&&c.focus?.(),o(e)},u=e=>{e.key===`Escape`&&l(!1)};s.addEventListener(`click`,e=>{e.target===s&&l(!1);let t=e.target.closest(`[data-dialog-action]`);t&&l(t.dataset.dialogAction===`confirm`)}),document.addEventListener(`keydown`,u),document.body.appendChild(s),s.querySelector(`[data-dialog-action="confirm"]`)?.focus()})}var M=[{id:`hiragana`,number:`01`,title:`Hiragana`,subtitle:`Aksara dasar Jepang`,description:`Kenali 46 huruf hiragana, aksara pertama yang dipakai untuk menulis kata asli Jepang. Ini fondasi sebelum masuk ke percakapan.`,duration:10,icon:`book`,accent:`red`,hanziSet:`hiragana`,speaking:{hanzi:`こんにちは。`,pinyin:`Konnichiwa.`,meaning:`Halo (siang hari).`,tip:`Ucapkan “kon-ni-chi-wa”. Bunyi “wa” ditulis dengan huruf は (ha) tetapi dibaca “wa”.`},goals:[`Mengenali 46 huruf hiragana`,`Membaca kata sederhana dalam hiragana`,`Menulis hiragana goresan demi goresan`],soundBoard:{intro:`Hiragana punya 46 huruf dasar. Huruf disusun dalam tabel: 5 vokal (a, i, u, e, o) dan 9 baris konsonan (k, s, t, n, h, m, y, r, w) ditambah n.`,groups:[{title:`Vokal`,items:[`a あ`,`i い`,`u う`,`e え`,`o お`]},{title:`K`,items:[`ka か`,`ki き`,`ku く`,`ke け`,`ko こ`]},{title:`S`,items:[`sa さ`,`shi し`,`su す`,`se せ`,`so そ`]},{title:`T`,items:[`ta た`,`chi ち`,`tsu つ`,`te て`,`to と`]},{title:`N`,items:[`na な`,`ni に`,`nu ぬ`,`ne ね`,`no の`]},{title:`H`,items:[`ha は`,`hi ひ`,`fu ふ`,`he へ`,`ho ほ`]},{title:`M`,items:[`ma ま`,`mi み`,`mu む`,`me め`,`mo も`]},{title:`Y`,items:[`ya や`,`(i)`,`yu ゆ`,`(e)`,`yo よ`]},{title:`R`,items:[`ra ら`,`ri り`,`ru る`,`re れ`,`ro ろ`]},{title:`W / N`,items:[`wa わ`,`(i)`,`(u)`,`(e)`,`wo を`,`n ん`]}],tricky:[[`し · ち · つ`,`Bunyi “shi”, “chi”, “tsu” tidak mengikuti pola ka-ki-ku. Hafalkan khusus.`],[`は dibaca “wa”`,`Huruf は dibaca “ha” biasanya, tetapi sebagai partikel topik dibaca “wa”.`],[`を dibaca “o”`,`Huruf を hampir hanya dipakai sebagai partikel objek dan dibaca “o”.`]]},vocab:[[`あさ`,`asa`,`pagi`,`あさ、散歩します。`,`Asa, sanpo shimasu.`,`Pagi hari, saya jalan-jalan.`],[`あめ`,`ame`,`hujan`,`今日はあめです。`,`Kyō wa ame desu.`,`Hari ini hujan.`],[`いぬ`,`inu`,`anjing`,`いぬが好きです。`,`Inu ga suki desu.`,`Saya suka anjing.`],[`うみ`,`umi`,`laut`,`うみはきれいです。`,`Umi wa kirei desu.`,`Lautnya indah.`],[`えき`,`eki`,`stasiun`,`駅はどこですか？`,`Eki wa doko desu ka?`,`Di mana stasiun?`],[`おに`,`oni`,`setan (ogre)`,`おには外！`,`Oni wa soto!`,`Setan keluar!`],[`かさ`,`kasa`,`payung`,`かさをさします。`,`Kasa o sashimasu.`,`Saya membuka payung.`],[`ねこ`,`neko`,`kucing`,`ねこがいます。`,`Neko ga imasu.`,`Ada kucing.`]],grammar:{title:`Urutan menulis hiragana`,pattern:`Goresan dari atas ke bawah, dari kiri ke kanan`,explanation:`Hiragana ditulis dengan goresan yang mengalir. Mulai dari goresan horizontal atas, lalu goresan vertikal, dan akhiri dengan kaitan kecil (harai) bila ada.`,examples:[[`あ`,`a`,`huruf a`],[`か`,`ka`,`huruf ka`],[`さ`,`sa`,`huruf sa`]]}},{id:`katakana`,number:`02`,title:`Katakana`,subtitle:`Aksara untuk kata serapan`,description:`Kenali 46 huruf katakana, aksara yang dipakai untuk kata serapan asing, nama orang, dan penekanan.`,duration:9,icon:`chat`,accent:`gold`,hanziSet:`katakana`,speaking:{hanzi:`コーヒーをください。`,pinyin:`Kōhī o kudasai.`,meaning:`Minta kopi, tolong.`,tip:`コーヒー (kōhī) memakai garis panjang “ー” untuk memanjangkan vokal. Katakana dipakai untuk kata serapan.`},goals:[`Mengenali 46 huruf katakana`,`Membaca kata serapan dalam katakana`,`Membedakan hiragana dan katakana`],vocab:[[`コーヒー`,`kōhī`,`kopi`,`コーヒーを飲みます。`,`Kōhī o nomimasu.`,`Saya minum kopi.`],[`パン`,`pan`,`roti`,`パンを食べます。`,`Pan o tabemasu.`,`Saya makan roti.`],[`テレビ`,`terebi`,`televisi`,`テレビを見ます。`,`Terebi o mimasu.`,`Saya menonton televisi.`],[`タクシー`,`takushī`,`taksi`,`タクシーを呼びます。`,`Takushī o yobimasu.`,`Saya memanggil taksi.`],[`アイス`,`aisu`,`es krim`,`アイスが好きです。`,`Aisu ga suki desu.`,`Saya suka es krim.`],[`カメラ`,`kamera`,`kamera`,`カメラで写真を撮ります。`,`Kamera de shashin o torimasu.`,`Saya memotret dengan kamera.`],[`コンピューター`,`konpyūtā`,`komputer`,`コンピューターを使います。`,`Konpyūtā o tsukaimasu.`,`Saya memakai komputer.`],[`ノート`,`nōto`,`buku catatan`,`ノートに書きます。`,`Nōto ni kakimasu.`,`Saya menulis di buku catatan.`]],grammar:{title:`Kapan memakai katakana`,pattern:`Kata serapan, nama asing, penekanan, bunyi onomatope`,explanation:`Katakana dipakai untuk kata yang diserap dari bahasa asing (コーヒー dari coffee), nama orang/tempat asing, serta bunyi (ワンワン untuk suara anjing).`,examples:[[`コーヒー`,`kōhī`,`kopi (dari coffee)`],[`パン`,`pan`,`roti (dari pão)`],[`テレビ`,`terebi`,`televisi (dari television)`]]}},{id:`sapaan`,number:`03`,title:`Sapaan Pertama`,subtitle:`Kenalan dan bersikap sopan`,description:`Sapa orang baru, ucapkan terima kasih, minta maaf, dan berpamitan dengan percaya diri.`,duration:9,icon:`chat`,accent:`plum`,hanziSet:`sapaan`,speaking:{hanzi:`はじめまして。`,pinyin:`Hajimemashite.`,meaning:`Senang berkenalan (pertama kali).`,tip:`Ucapkan “ha-ji-me-ma-shi-te”. Dipakai saat pertama kali bertemu.`},goals:[`Menyapa dengan こんにちは dan こんばんは`,`Mengucapkan terima kasih dan maaf`,`Memperkenalkan diri dengan わたしは…です`],vocab:[[`こんにちは`,`konnichiwa`,`halo (siang)`,`こんにちは、元気ですか？`,`Konnichiwa, genki desu ka?`,`Halo, apa kabar?`],[`こんばんは`,`konbanwa`,`selamat malam`,`こんばんは、田中さん。`,`Konbanwa, Tanaka-san.`,`Selamat malam, Pak Tanaka.`],[`おはよう`,`ohayō`,`selamat pagi`,`おはようございます。`,`Ohayō gozaimasu.`,`Selamat pagi (sopan).`],[`ありがとう`,`arigatō`,`terima kasih`,`ありがとうございます。`,`Arigatō gozaimasu.`,`Terima kasih (sopan).`],[`すみません`,`sumimasen`,`maaf / permisi`,`すみません、遅れました。`,`Sumimasen, okuremashita.`,`Maaf, saya terlambat.`],[`さようなら`,`sayōnara`,`sampai jumpa`,`さようなら、また明日。`,`Sayōnara, mata ashita.`,`Sampai jumpa, sampai besok.`],[`わたし`,`watashi`,`saya`,`わたしはAnaです。`,`Watashi wa Ana desu.`,`Saya (nama) Ana.`],[`です`,`desu`,`adalah (sopan)`,`これは本です。`,`Kore wa hon desu.`,`Ini buku.`]],grammar:{title:`Memperkenalkan diri`,pattern:`わたしは + nama + です`,explanation:`です dipakai di akhir kalimat untuk membuat kalimat sopan. Untuk bertanya, tambahkan か di akhir. は (wa) adalah partikel topik.`,examples:[[`わたしはAnaです。`,`Watashi wa Ana desu.`,`Saya Ana.`],[`あなたは学生ですか？`,`Anata wa gakusei desu ka?`,`Apakah kamu murid?`],[`はい、学生です。`,`Hai, gakusei desu.`,`Ya, saya murid.`]]}},{id:`keluarga`,number:`04`,title:`Keluarga & Teman`,subtitle:`Memperkenalkan orang terdekat`,description:`Perkenalkan keluarga dan temanmu, serta bedakan dia (laki-laki) dan dia (perempuan) dalam percakapan.`,duration:9,icon:`users`,accent:`jade`,hanziSet:`keluarga`,speaking:{hanzi:`これはわたしの母です。`,pinyin:`Kore wa watashi no haha desu.`,meaning:`Ini ibu saya.`,tip:`母 (haha) dipakai untuk menyebut ibu sendiri. お母さん (okāsan) dipakai untuk menyebut ibu orang lain atau memanggil.`},goals:[`Menyebut anggota keluarga inti`,`Menggunakan の untuk kepemilikan`,`Memakai さん sebagai sapaan sopan`],vocab:[[`かぞく`,`kazoku`,`keluarga`,`わたしの家族は四人です。`,`Watashi no kazoku wa yonin desu.`,`Keluarga saya ada empat orang.`],[`ちち`,`chichi`,`ayah (sendiri)`,`父は会社員です。`,`Chichi wa kaishain desu.`,`Ayah saya pegawai kantor.`],[`はは`,`haha`,`ibu (sendiri)`,`母は先生です。`,`Haha wa sensei desu.`,`Ibu saya guru.`],[`あに`,`ani`,`kakak laki-laki`,`兄は大学生です。`,`Ani wa daigakusei desu.`,`Kakak laki-laki saya mahasiswa.`],[`あね`,`ane`,`kakak perempuan`,`姉は看護師です。`,`Ane wa kangoshi desu.`,`Kakak perempuan saya perawat.`],[`ともだち`,`tomodachi`,`teman`,`友達と遊びます。`,`Tomodachi to asobimasu.`,`Saya bermain dengan teman.`],[`せんせい`,`sensei`,`guru`,`先生、おはようございます。`,`Sensei, ohayō gozaimasu.`,`Guru, selamat pagi.`],[`さん`,`san`,`Bapak/Ibu (sapaan)`,`田中さん、こんにちは。`,`Tanaka-san, konnichiwa.`,`Pak Tanaka, halo.`]],grammar:{title:`Kepemilikan dengan の (no)`,pattern:`Pemilik + の + yang dimiliki`,explanation:`Partikel の berarti “milik”. Untuk anggota keluarga, bahasa Jepang membedakan bentuk rendah hati (ちち, はは) untuk diri sendiri dan bentuk sopan (お父さん, お母さん) untuk orang lain.`,examples:[[`わたしの母`,`watashi no haha`,`ibu saya`],[`田中さんの本`,`Tanaka-san no hon`,`buku Pak Tanaka`],[`これは私の傘です。`,`Kore wa watashi no kasa desu.`,`Ini payung saya.`]]}},{id:`angka`,number:`05`,title:`Angka 1–10`,subtitle:`Hitung benda di sekitarmu`,description:`Hafalkan angka satu sampai sepuluh, lalu pakai dalam kalimat sederhana dengan partikel が dan を.`,duration:8,icon:`hash`,accent:`gold`,hanziSet:`angka`,speaking:{hanzi:`わたしの家族は三人です。`,pinyin:`Watashi no kazoku wa sannin desu.`,meaning:`Keluarga saya ada tiga orang.`,tip:`三人 (sannin) memakai pembacaan khusus “nin” untuk orang. 三 (san) + 人 (nin).`},goals:[`Menyebut angka 1–10 dengan tepat`,`Menggunakan angka dalam kalimat`,`Membedakan ひとつ, ふたつ dan いち, に`],vocab:[[`いち`,`ichi`,`satu`,`りんごを一つ買います。`,`Ringo o hitotsu kaimasu.`,`Saya membeli satu apel.`],[`に`,`ni`,`dua`,`本が二冊あります。`,`Hon ga nisatsu arimasu.`,`Ada dua buku.`],[`さん`,`san`,`tiga`,`三人で行きます。`,`Sannin de ikimasu.`,`Pergi bertiga.`],[`よん / し`,`yon / shi`,`empat`,`四時です。`,`Yoji desu.`,`Jam empat.`],[`ご`,`go`,`lima`,`五分待ってください。`,`Gofun matte kudasai.`,`Tunggu lima menit.`],[`ろく`,`roku`,`enam`,`六月です。`,`Rokugatsu desu.`,`Bulan Juni.`],[`なな / しち`,`nana / shichi`,`tujuh`,`七日です。`,`Nanoka desu.`,`Tanggal tujuh.`],[`はち`,`hachi`,`delapan`,`八時です。`,`Hachiji desu.`,`Jam delapan.`]],grammar:{title:`Menghitung benda`,pattern:`Angka + kata hitung (counter)`,explanation:`Bahasa Jepang memakai kata hitung berbeda untuk benda berbeda: 本 (hon) untuk benda panjang, 枚 (mai) untuk benda pipih, 匹 (hiki) untuk hewan. Untuk benda umum pakai 一つ, 二つ, 三つ.`,examples:[[`一つ`,`hitotsu`,`satu (umum)`],[`二つ`,`futatsu`,`dua (umum)`],[`三冊`,`sansatsu`,`tiga buku`]]}},{id:`makanan`,number:`06`,title:`Makan & Minum`,subtitle:`Pesan makanan dan minuman`,description:`Sebutkan makanan dan minuman favoritmu, lalu praktikkan cara memesan dengan sopan.`,duration:10,icon:`utensils`,accent:`gold`,hanziSet:`makanan`,speaking:{hanzi:`ラーメンをください。`,pinyin:`Rāmen o kudasai.`,meaning:`Minta ramen, tolong.`,tip:`を (o) adalah partikel objek. ください (kudasai) berarti “tolong berikan”.`},goals:[`Menyebut makanan dan minuman umum`,`Menggunakan を untuk objek`,`Memesan dengan pola …をください`],vocab:[[`ごはん`,`gohan`,`nasi / makanan`,`ごはんを食べます。`,`Gohan o tabemasu.`,`Saya makan nasi.`],[`みず`,`mizu`,`air`,`水を飲みます。`,`Mizu o nomimasu.`,`Saya minum air.`],[`おちゃ`,`ocha`,`teh`,`お茶を飲みます。`,`Ocha o nomimasu.`,`Saya minum teh.`],[`ラーメン`,`rāmen`,`ramen`,`ラーメンが好きです。`,`Rāmen ga suki desu.`,`Saya suka ramen.`],[`すし`,`sushi`,`sushi`,`寿司を食べます。`,`Sushi o tabemasu.`,`Saya makan sushi.`],[`やきとり`,`yakitori`,`sate ayam`,`焼き鳥を注文します。`,`Yakitori o chūmon shimasu.`,`Saya memesan sate ayam.`],[`たべます`,`tabemasu`,`makan`,`朝ごはんを食べます。`,`Asagohan o tabemasu.`,`Saya makan sarapan.`],[`のみます`,`nomimasu`,`minum`,`水を飲みます。`,`Mizu o nomimasu.`,`Saya minum air.`]],grammar:{title:`Memesan dengan ください (kudasai)`,pattern:`Objek + を + ください`,explanation:`を menandai objek langsung dari kata kerja. Tambahkan ください setelah kata kerja bentuk -ます untuk membuat permintaan sopan. が dipakai untuk subjek/predikat kesukaan (好き).`,examples:[[`水をください。`,`Mizu o kudasai.`,`Tolong beri air.`],[`ラーメンを食べます。`,`Rāmen o tabemasu.`,`Saya makan ramen.`],[`寿司が好きです。`,`Sushi ga suki desu.`,`Saya suka sushi.`]]}},{id:`waktu`,number:`07`,title:`Waktu & Sehari-hari`,subtitle:`Bicara tentang hari dan jam`,description:`Gunakan kata waktu seperti hari ini, besok, pagi, dan malam dalam kalimat sederhana.`,duration:9,icon:`clock`,accent:`plum`,hanziSet:`waktu`,speaking:{hanzi:`今日は天気がいいです。`,pinyin:`Kyō wa tenki ga ii desu.`,meaning:`Hari ini cuacanya baik.`,tip:`いい (ii) berarti “baik”. 天気 (tenki) berarti “cuaca”.`},goals:[`Menyebut hari ini, kemarin, dan besok`,`Membagi hari menjadi pagi, sore, dan malam`,`Meletakkan kata waktu di awal kalimat`],vocab:[[`きょう`,`kyō`,`hari ini`,`今日は忙しいです。`,`Kyō wa isogashii desu.`,`Hari ini saya sibuk.`],[`あした`,`ashita`,`besok`,`明日、学校に行きます。`,`Ashita, gakkō ni ikimasu.`,`Besok saya pergi ke sekolah.`],[`きのう`,`kinō`,`kemarin`,`昨日は楽しかったです。`,`Kinō wa tanoshikatta desu.`,`Kemarin menyenangkan.`],[`あさ`,`asa`,`pagi`,`朝ごはんを食べます。`,`Asagohan o tabemasu.`,`Saya makan sarapan.`],[`ひる`,`hiru`,`siang`,`昼ごはんを食べます。`,`Hirugohan o tabemasu.`,`Saya makan siang.`],[`よる`,`yoru`,`malam`,`夜は涼しいです。`,`Yoru wa suzushii desu.`,`Malam hari sejuk.`],[`いま`,`ima`,`sekarang`,`今は九時です。`,`Ima wa kuji desu.`,`Sekarang jam sembilan.`],[`なんじ`,`nanji`,`jam berapa`,`今何時ですか？`,`Ima nanji desu ka?`,`Sekarang jam berapa?`]],grammar:{title:`Urutan waktu dalam kalimat`,pattern:`Waktu + は + Subjek + Kata kerja`,explanation:`Keterangan waktu biasanya diletakkan di awal kalimat, sebelum partikel は. Pola ini membuat kalimatmu terdengar alami.`,examples:[[`今日は忙しいです。`,`Kyō wa isogashii desu.`,`Hari ini saya sibuk.`],[`明日行きます。`,`Ashita ikimasu.`,`Besok saya pergi.`],[`今何時ですか？`,`Ima nanji desu ka?`,`Sekarang jam berapa?`]]}},{id:`tanggal`,number:`08`,title:`Hari & Tanggal`,subtitle:`Menyebut hari, tanggal, dan bulan`,description:`Tanyakan hari apa dan tanggal berapa, lalu ceritakan rencana ulang tahunmu.`,duration:9,icon:`calendar`,accent:`red`,hanziSet:`tanggal`,speaking:{hanzi:`今日は何曜日ですか？`,pinyin:`Kyō wa nan yōbi desu ka?`,meaning:`Hari ini hari apa?`,tip:`何曜日 (nan yōbi) dipakai untuk menanyakan hari. 曜日 (yōbi) berarti “hari dalam pekan”.`},goals:[`Menyebut hari dalam seminggu dengan 曜日`,`Menyebut tanggal dengan urutan bulan lalu tanggal`,`Menanyakan hari dan tanggal`],vocab:[[`げつようび`,`getsuyōbi`,`hari Senin`,`月曜日は忙しいです。`,`Getsuyōbi wa isogashii desu.`,`Hari Senin saya sibuk.`],[`かようび`,`kayōbi`,`hari Selasa`,`火曜日は休みです。`,`Kayōbi wa yasumi desu.`,`Hari Selasa libur.`],[`すいようび`,`suiyōbi`,`hari Rabu`,`水曜日に会います。`,`Suiyōbi ni aimasu.`,`Bertemu hari Rabu.`],[`もくようび`,`mokuyōbi`,`hari Kamis`,`木曜日は買い物します。`,`Mokuyōbi wa kaimono shimasu.`,`Hari Kamis saya belanja.`],[`きんようび`,`kin’yōbi`,`hari Jumat`,`金曜日は楽しいです。`,`Kin’yōbi wa tanoshii desu.`,`Hari Jumat menyenangkan.`],[`どようび`,`doyōbi`,`hari Sabtu`,`土曜日は休みです。`,`Doyōbi wa yasumi desu.`,`Hari Sabtu libur.`],[`にちようび`,`nichiyōbi`,`hari Minggu`,`日曜日は家族と過ごします。`,`Nichiyōbi wa kazoku to sugoshimasu.`,`Hari Minggu bersama keluarga.`],[`たんじょうび`,`tanjōbi`,`ulang tahun`,`今日は私の誕生日です。`,`Kyō wa watashi no tanjōbi desu.`,`Hari ini ulang tahun saya.`]],grammar:{title:`Menyebut hari dan tanggal`,pattern:`…月 (gatsu) + …日 (nichi) · 曜日 (yōbi)`,explanation:`Nama hari dibentuk dari nama unsur + 曜日: 月曜日 (Senin), 火曜日 (Selasa), dan seterusnya. Tanggal dibaca bulan dulu, baru tanggal: 九月一号 = 1 September. Untuk bertanya, pakai 何.`,examples:[[`今日は何月何日ですか？`,`Kyō wa nangatsu nannichi desu ka?`,`Hari ini tanggal berapa?`],[`今日は九月一号です。`,`Kyō wa kugatsu tsuitachi desu.`,`Hari ini tanggal 1 September.`],[`今日は何曜日ですか？`,`Kyō wa nan yōbi desu ka?`,`Hari ini hari apa?`]]}}];for(let e of M)e.vocab=e.vocab.map((t,n)=>({id:`${e.id}-${n+1}`,hanzi:t[0],pinyin:t[1],meaning:t[2],example:t[3],examplePinyin:t[4],exampleMeaning:t[5]})),e.grammar.examples=e.grammar.examples.map(e=>({hanzi:e[0],pinyin:e[1],meaning:e[2]}));var N=[{id:`hiragana`,label:`Hiragana`,lessonId:`hiragana`},{id:`katakana`,label:`Katakana`,lessonId:`katakana`},{id:`sapaan`,label:`Sapaan`,lessonId:`sapaan`},{id:`keluarga`,label:`Keluarga`,lessonId:`keluarga`},{id:`angka`,label:`Angka`,lessonId:`angka`},{id:`makanan`,label:`Makanan`,lessonId:`makanan`},{id:`waktu`,label:`Waktu`,lessonId:`waktu`},{id:`tanggal`,label:`Tanggal`,lessonId:`tanggal`}],ne=[[`あ`,`a`,`huruf a`,`hiragana`],[`い`,`i`,`huruf i`,`hiragana`],[`う`,`u`,`huruf u`,`hiragana`],[`え`,`e`,`huruf e`,`hiragana`],[`お`,`o`,`huruf o`,`hiragana`],[`か`,`ka`,`huruf ka`,`hiragana`],[`き`,`ki`,`huruf ki`,`hiragana`],[`く`,`ku`,`huruf ku`,`hiragana`],[`け`,`ke`,`huruf ke`,`hiragana`],[`こ`,`ko`,`huruf ko`,`hiragana`],[`さ`,`sa`,`huruf sa`,`hiragana`],[`し`,`shi`,`huruf shi`,`hiragana`],[`す`,`su`,`huruf su`,`hiragana`],[`せ`,`se`,`huruf se`,`hiragana`],[`そ`,`so`,`huruf so`,`hiragana`],[`た`,`ta`,`huruf ta`,`hiragana`],[`ち`,`chi`,`huruf chi`,`hiragana`],[`つ`,`tsu`,`huruf tsu`,`hiragana`],[`て`,`te`,`huruf te`,`hiragana`],[`と`,`to`,`huruf to`,`hiragana`],[`な`,`na`,`huruf na`,`hiragana`],[`に`,`ni`,`huruf ni`,`hiragana`],[`ぬ`,`nu`,`huruf nu`,`hiragana`],[`ね`,`ne`,`huruf ne`,`hiragana`],[`の`,`no`,`huruf no`,`hiragana`],[`は`,`ha`,`huruf ha`,`hiragana`],[`ひ`,`hi`,`huruf hi`,`hiragana`],[`ふ`,`fu`,`huruf fu`,`hiragana`],[`へ`,`he`,`huruf he`,`hiragana`],[`ほ`,`ho`,`huruf ho`,`hiragana`],[`ま`,`ma`,`huruf ma`,`hiragana`],[`み`,`mi`,`huruf mi`,`hiragana`],[`む`,`mu`,`huruf mu`,`hiragana`],[`め`,`me`,`huruf me`,`hiragana`],[`も`,`mo`,`huruf mo`,`hiragana`],[`や`,`ya`,`huruf ya`,`hiragana`],[`ゆ`,`yu`,`huruf yu`,`hiragana`],[`よ`,`yo`,`huruf yo`,`hiragana`],[`ら`,`ra`,`huruf ra`,`hiragana`],[`り`,`ri`,`huruf ri`,`hiragana`],[`る`,`ru`,`huruf ru`,`hiragana`],[`れ`,`re`,`huruf re`,`hiragana`],[`ろ`,`ro`,`huruf ro`,`hiragana`],[`わ`,`wa`,`huruf wa`,`hiragana`],[`を`,`wo`,`huruf wo`,`hiragana`],[`ん`,`n`,`huruf n`,`hiragana`]],re=[[`ア`,`a`,`huruf a`,`katakana`],[`イ`,`i`,`huruf i`,`katakana`],[`ウ`,`u`,`huruf u`,`katakana`],[`エ`,`e`,`huruf e`,`katakana`],[`オ`,`o`,`huruf o`,`katakana`],[`カ`,`ka`,`huruf ka`,`katakana`],[`キ`,`ki`,`huruf ki`,`katakana`],[`ク`,`ku`,`huruf ku`,`katakana`],[`ケ`,`ke`,`huruf ke`,`katakana`],[`コ`,`ko`,`huruf ko`,`katakana`],[`サ`,`sa`,`huruf sa`,`katakana`],[`シ`,`shi`,`huruf shi`,`katakana`],[`ス`,`su`,`huruf su`,`katakana`],[`セ`,`se`,`huruf se`,`katakana`],[`ソ`,`so`,`huruf so`,`katakana`],[`タ`,`ta`,`huruf ta`,`katakana`],[`チ`,`chi`,`huruf chi`,`katakana`],[`ツ`,`tsu`,`huruf tsu`,`katakana`],[`テ`,`te`,`huruf te`,`katakana`],[`ト`,`to`,`huruf to`,`katakana`],[`ナ`,`na`,`huruf na`,`katakana`],[`ニ`,`ni`,`huruf ni`,`katakana`],[`ヌ`,`nu`,`huruf nu`,`katakana`],[`ネ`,`ne`,`huruf ne`,`katakana`],[`ノ`,`no`,`huruf no`,`katakana`],[`ハ`,`ha`,`huruf ha`,`katakana`],[`ヒ`,`hi`,`huruf hi`,`katakana`],[`フ`,`fu`,`huruf fu`,`katakana`],[`ヘ`,`he`,`huruf he`,`katakana`],[`ホ`,`ho`,`huruf ho`,`katakana`],[`マ`,`ma`,`huruf ma`,`katakana`],[`ミ`,`mi`,`huruf mi`,`katakana`],[`ム`,`mu`,`huruf mu`,`katakana`],[`メ`,`me`,`huruf me`,`katakana`],[`モ`,`mo`,`huruf mo`,`katakana`],[`ヤ`,`ya`,`huruf ya`,`katakana`],[`ユ`,`yu`,`huruf yu`,`katakana`],[`ヨ`,`yo`,`huruf yo`,`katakana`],[`ラ`,`ra`,`huruf ra`,`katakana`],[`リ`,`ri`,`huruf ri`,`katakana`],[`ル`,`ru`,`huruf ru`,`katakana`],[`レ`,`re`,`huruf re`,`katakana`],[`ロ`,`ro`,`huruf ro`,`katakana`],[`ワ`,`wa`,`huruf wa`,`katakana`],[`ヲ`,`wo`,`huruf wo`,`katakana`],[`ン`,`n`,`huruf n`,`katakana`]],ie=[[`日`,`nichi`,`matahari; hari`,`tanggal`],[`月`,`tsuki`,`bulan; bulan (kalender)`,`tanggal`],[`火`,`hi`,`api; Selasa`,`tanggal`],[`水`,`mizu`,`air; Rabu`,`tanggal`],[`木`,`ki`,`pohon; Kamis`,`tanggal`],[`金`,`kin`,`emas; Jumat`,`tanggal`],[`土`,`tsuchi`,`tanah; Sabtu`,`tanggal`],[`人`,`hito`,`orang`,`keluarga`],[`大`,`dai`,`besar`,`keluarga`],[`小`,`shō`,`kecil`,`keluarga`],[`山`,`yama`,`gunung`,`waktu`],[`川`,`kawa`,`sungai`,`waktu`],[`本`,`hon`,`buku`,`sapaan`],[`一`,`ichi`,`satu`,`angka`],[`二`,`ni`,`dua`,`angka`]],P=[...ne.map(([e,t,n,r])=>({char:e,pinyin:t,meaning:n,set:r})),...re.map(([e,t,n,r])=>({char:e,pinyin:t,meaning:n,set:r})),...ie.map(([e,t,n,r])=>({char:e,pinyin:t,meaning:n,set:r}))],ae=[{hanzi:`こんにちは。`,pinyin:`Konnichiwa.`,meaning:`Halo (siang hari).`,tip:`Sapaan paling umum di siang hari.`},{hanzi:`ありがとう。`,pinyin:`Arigatō.`,meaning:`Terima kasih.`,tip:`Tambahkan “ございます” agar lebih sopan.`},{hanzi:`すみません。`,pinyin:`Sumimasen.`,meaning:`Maaf / permisi.`,tip:`Dipakai untuk meminta maaf atau memanggil perhatian.`},{hanzi:`いただきます。`,pinyin:`Itadakimasu.`,meaning:`Selamat makan (sebelum makan).`,tip:`Diucapkan sebelum mulai makan.`},{hanzi:`ごちそうさまでした。`,pinyin:`Gochisōsama deshita.`,meaning:`Terima kasih atas makanannya.`,tip:`Diucapkan setelah selesai makan.`}],oe=M.flatMap(e=>e.vocab.map(t=>({...t,lessonId:e.id})));function F(e){return M.find(t=>t.id===e)}var se=[{id:`aksara-dasar`,number:`1`,title:`Aksara Dasar`,subtitle:`Hiragana dan katakana`,accent:`red`,lessonIds:[`hiragana`,`katakana`],pitStop:{storyId:`kenalan`,speaking:{hanzi:`はじめまして、Anaです。`,pinyin:`Hajimemashite, Ana desu.`,meaning:`Senang berkenalan, saya Ana.`,tip:`はじめまして dipakai saat pertama kali bertemu.`},review:[[`こんにちは`,`konnichiwa`,`halo (siang)`],[`ありがとう`,`arigatō`,`terima kasih`],[`です`,`desu`,`adalah (sopan)`],[`さようなら`,`sayōnara`,`sampai jumpa`]]}},{id:`sapaan-keluarga`,number:`2`,title:`Sapaan & Keluarga`,subtitle:`Perkenalan dan orang terdekat`,accent:`jade`,lessonIds:[`sapaan`,`keluarga`],pitStop:{storyId:`keluarga`,speaking:{hanzi:`これはわたしの母です。`,pinyin:`Kore wa watashi no haha desu.`,meaning:`Ini ibu saya.`,tip:`母 (haha) untuk menyebut ibu sendiri.`},review:[[`わたし`,`watashi`,`saya`],[`ともだち`,`tomodachi`,`teman`],[`かぞく`,`kazoku`,`keluarga`],[`です`,`desu`,`adalah (sopan)`]]}},{id:`angka-makanan`,number:`3`,title:`Angka & Makanan`,subtitle:`Hitung dan pesan makanan`,accent:`gold`,lessonIds:[`angka`,`makanan`],pitStop:{storyId:`makan-siang`,speaking:{hanzi:`ラーメンを一つください。`,pinyin:`Rāmen o hitotsu kudasai.`,meaning:`Minta satu ramen, tolong.`,tip:`を menandai objek. ください membuat permintaan sopan.`},review:[[`いち`,`ichi`,`satu`],[`みず`,`mizu`,`air`],[`たべます`,`tabemasu`,`makan`],[`のみます`,`nomimasu`,`minum`]]}},{id:`waktu-tanggal`,number:`4`,title:`Waktu & Tanggal`,subtitle:`Bicara soal hari, jam, dan tanggal`,accent:`plum`,lessonIds:[`waktu`,`tanggal`],pitStop:{storyId:`ulang-tahun`,speaking:{hanzi:`今日は何曜日ですか？`,pinyin:`Kyō wa nan yōbi desu ka?`,meaning:`Hari ini hari apa?`,tip:`何 (nan) dipakai untuk menanyakan hari.`},review:[[`きょう`,`kyō`,`hari ini`],[`あした`,`ashita`,`besok`],[`なんじ`,`nanji`,`jam berapa`],[`たんじょうび`,`tanjōbi`,`ulang tahun`]]}}],I=[{id:`kenalan`,title:`Kenalan di Kafe`,subtitle:`Bab 1 · Dua orang baru bertemu dan berkenalan.`,level:`Bab 1`,char:`友`,accent:`red`,lines:[[`Ana`,`こんにちは！わたしはAnaです。`,`Konnichiwa! Watashi wa Ana desu.`,`Halo! Nama saya Ana.`],[`小明`,`はじめまして。わたしは小明です。`,`Hajimemashite. Watashi wa Shōmei desu.`,`Senang berkenalan. Nama saya Xiaoming.`],[`Ana`,`日本語を勉強しています。`,`Nihongo o benkyō shite imasu.`,`Saya sedang belajar bahasa Jepang.`],[`小明`,`すごいですね！`,`Sugoi desu ne!`,`Hebat sekali!`],[`Ana`,`ありがとうございます。`,`Arigatō gozaimasu.`,`Terima kasih.`],[`小明`,`また会いましょう。`,`Mata aimashō.`,`Sampai jumpa lagi.`]]},{id:`keluarga`,title:`Keluarga dan Kucing`,subtitle:`Bab 2 · Ana menunjukkan foto keluarganya.`,level:`Bab 2`,char:`家`,accent:`jade`,lines:[[`小明`,`これはあなたの家族ですか？`,`Kore wa anata no kazoku desu ka?`,`Apakah ini keluargamu?`],[`Ana`,`はい、わたしの母です。`,`Hai, watashi no haha desu.`,`Ya, ini ibu saya.`],[`小明`,`猫もいますか？`,`Neko mo imasu ka?`,`Apakah ada kucing juga?`],[`Ana`,`はい、一匹います。`,`Hai, ippiki imasu.`,`Ya, ada seekor.`],[`小明`,`わたしの家にも犬がいます。`,`Watashi no ie ni mo inu ga imasu.`,`Di rumah saya juga ada anjing.`],[`Ana`,`犬が好きです！`,`Inu ga suki desu!`,`Saya suka anjing!`]]},{id:`makan-siang`,title:`Makan Siang`,subtitle:`Bab 3 · Memesan makanan dan minuman sederhana.`,level:`Bab 3`,char:`食`,accent:`gold`,lines:[[`小明`,`何を食べますか？`,`Nani o tabemasu ka?`,`Kamu makan apa?`],[`Ana`,`ラーメンを食べます。`,`Rāmen o tabemasu.`,`Saya makan ramen.`],[`小明`,`飲み物は？`,`Nomimono wa?`,`Minumannya?`],[`Ana`,`水をください。`,`Mizu o kudasai.`,`Tolong beri air.`],[`小明`,`わたしは寿司とお茶です。`,`Watashi wa sushi to ocha desu.`,`Saya sushi dan teh.`],[`Ana`,`いただきます！`,`Itadakimasu!`,`Selamat makan!`]]},{id:`ulang-tahun`,title:`Hari Ulang Tahun`,subtitle:`Bab 4 · Ana bertanya hari dan tanggal.`,level:`Bab 4`,char:`日`,accent:`plum`,lines:[[`小明`,`今日は何月何日ですか？`,`Kyō wa nangatsu nannichi desu ka?`,`Hari ini tanggal berapa?`],[`Ana`,`今日は九月一号です。`,`Kyō wa kugatsu tsuitachi desu.`,`Hari ini tanggal 1 September.`],[`小明`,`何曜日ですか？`,`Nan yōbi desu ka?`,`Hari apa?`],[`Ana`,`月曜日です。今日は誕生日です！`,`Getsuyōbi desu. Kyō wa tanjōbi desu!`,`Hari Senin. Hari ini ulang tahun saya!`],[`小明`,`おめでとう！夜は食事しましょう。`,`Omedetō! Yoru wa shokuji shimashō.`,`Selamat! Nanti malam kita makan bersama.`],[`Ana`,`ありがとうございます！`,`Arigatō gozaimasu!`,`Terima kasih!`]]}];for(let e of I)e.lines=e.lines.map(e=>({speaker:e[0],hanzi:e[1],pinyin:e[2],meaning:e[3]}));function L(e){return I.find(t=>t.id===e)??null}function ce(e){let t=M.findIndex(t=>t.id===e.id),n=_(e.id),r=t>0?M[t-1]:null;return{done:n,unlocked:t===0||!!(r&&_(r.id))}}function le(e,n){let{done:r,unlocked:i}=ce(e),a=P.filter(t=>t.set===e.hanziSet).length,o=r?`is-done`:i?`is-open`:`is-locked`,s=r?t(`check`,22):i?t(e.icon,22):t(`lock`,20),c=r?`Selesai`:i?`Mulai`:`Terkunci`,l=`
    <span class="path-dot">${s}</span>
    <span class="path-node-body">
      <span class="path-node-kicker">Pelajaran ${e.number}${n?` · lanjutkan di sini`:``}</span>
      <strong>${E(e.title)}</strong>
      <span class="path-node-meta">${e.duration} menit · ${e.vocab.length} kosakata · ${a} karakter</span>
    </span>
    <span class="path-node-state">${c}</span>`;return i?`<li class="path-node ${o} ${n?`is-current`:``}">
        <a class="path-node-link" href="#/materi/${e.id}">${l}</a>
      </li>`:`<li class="path-node ${o}">
        <div class="path-node-link" aria-disabled="true">${l}</div>
      </li>`}function ue(e){let n=x(e.id);return`
    <span class="speak-stop-status ${n?`is-done`:``}">${n?`${t(`check`,14)} Pit stop selesai`:`Belum ditandai`}</span>
    <button type="button" class="btn ${n?`btn-outline`:`btn-primary`}" data-action="toggle-pitstop" data-unit="${e.id}" aria-pressed="${n}">
      ${t(n?`refresh`:`check`,18)}
      ${n?`Batalkan tanda selesai`:`Tandai pit stop selesai`}
    </button>`}function de(e){let n=e.pitStop,r=L(n.storyId),i=x(e.id),a=n.review.map(e=>`
      <li class="pit-stop-word">
        <span class="pit-stop-word-hanzi" lang="ja-JP">${E(e[0])}</span>
        <span class="pit-stop-word-pinyin">${E(e[1])}</span>
        <span class="pit-stop-word-meaning">${E(e[2])}</span>
      </li>`).join(``);return`
    <div class="pit-stop accent-${e.accent} ${i?`is-done`:``}" data-pit-stop="${e.id}">
      <div class="pit-stop-head">
        <span class="pit-stop-badge">${t(`sparkles`,16)} Pit stop · Bab ${e.number}</span>
        <span class="pit-stop-sub">Cerita, latihan bicara, dan ulangan dalam satu tempat.</span>
      </div>
      <div class="pit-stop-grid">
        ${r?`<a class="pit-stop-part pit-stop-story" href="#/cerita/${r.id}">
                <span class="pit-stop-part-icon">${t(`chat`,18)}</span>
                <span class="pit-stop-part-kicker">1 · Cerita</span>
                <strong>${E(r.title)}</strong>
                <span class="pit-stop-part-note">${r.lines.length} baris dialog</span>
                <span class="pit-stop-link">Baca cerita ${t(`arrowRight`,15)}</span>
              </a>`:``}
        <div class="pit-stop-part pit-stop-speak">
          <span class="pit-stop-part-icon">${t(`mic`,18)}</span>
          <span class="pit-stop-part-kicker">2 · Latihan bicara</span>
          <p class="pit-stop-hanzi" lang="ja-JP">${E(n.speaking.hanzi)}</p>
          <p class="pit-stop-pinyin">${E(n.speaking.pinyin)}</p>
          <p class="pit-stop-meaning">${E(n.speaking.meaning)}</p>
          <p class="pit-stop-tip">${t(`bulb`,15)}<span>${E(n.speaking.tip)}</span></p>
          <div class="pit-stop-listen">${A(n.speaking.hanzi,{label:`Dengarkan contoh`})}</div>
        </div>
        <div class="pit-stop-part pit-stop-review">
          <span class="pit-stop-part-icon">${t(`refresh`,18)}</span>
          <span class="pit-stop-part-kicker">3 · Ulangan</span>
          <ul class="pit-stop-words">${a}</ul>
        </div>
      </div>
      <div class="pit-stop-foot">
        <div class="pit-stop-done" data-pit-stop-done>${ue(e)}</div>
        <a class="text-link" href="#/kuis">Uji dengan kuis kilat ${t(`arrowRight`,16)}</a>
      </div>
    </div>`}function fe(){let e=m(),n=Math.round(e/M.length*100),r=M.find(e=>{let{done:t,unlocked:n}=ce(e);return n&&!t})??null,i=new Date,a=new Date(i.getFullYear(),0,0),o=ae[Math.floor((i-a)/864e5)%ae.length],s=se.map(e=>{let t=e.lessonIds.map(F).filter(Boolean),n=t.filter(e=>_(e.id)).length,i=t.map(e=>le(e,r?.id===e.id)).join(``);return`
        <section class="path-unit accent-${e.accent} reveal" aria-labelledby="unit-${e.id}">
          <header class="unit-head">
            <span class="unit-badge">Bab ${e.number}</span>
            <div class="unit-head-copy">
              <h2 id="unit-${e.id}">${E(e.title)}</h2>
              <p>${E(e.subtitle)}</p>
            </div>
            <span class="unit-count">${n}/${t.length}</span>
          </header>
          <ol class="path-list">${i}</ol>
          ${e.pitStop?de(e):``}
        </section>`}).join(``);return{title:`Belajar`,activeNav:`belajar`,html:`
    <section class="page-head path-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Jalur belajar</p>
        <h1>Belajar Jepang,<br><span class="text-accent">satu bab demi satu.</span></h1>
        <p class="page-lead">Ikuti urutan dari atas ke bawah. Selesaikan satu pelajaran untuk membuka pelajaran berikutnya.</p>
      </div>
      <div class="path-summary panel">
        <div class="ring" style="--value:${n*3.6}deg" role="img" aria-label="${n}% jalur selesai">
          <div class="ring-inner"><strong>${n}%</strong><span>selesai</span></div>
        </div>
        <div class="path-summary-copy">
          <p class="eyebrow">Progres jalur</p>
          <p class="overall-progress-value">${e} <span>/ ${M.length} pelajaran</span></p>
          <p class="overall-progress-note">${p()} hari runtunan · ${g()} XP</p>
        </div>
      </div>
    </section>

    ${r?`<a class="path-continue accent-${r.accent}" href="#/materi/${r.id}">
            <span class="path-continue-icon">${t(`play`,22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">${e===0?`Mulai dari sini`:`Lanjutkan belajar`}</span>
              <strong>${E(r.title)}</strong>
              <span class="path-continue-meta">Pelajaran ${r.number} · ${r.duration} menit</span>
            </span>
            ${t(`arrowRight`,20)}
          </a>`:`<div class="path-continue is-done">
            <span class="path-continue-icon">${t(`trophy`,22)}</span>
            <span class="path-continue-copy">
              <span class="path-continue-kicker">Semua bab selesai</span>
              <strong>Jaga ingatan dengan ulangan</strong>
              <span class="path-continue-meta">Kuis kilat dan latihan menulis menunggumu</span>
            </span>
            <a class="btn btn-cream" href="#/ulangi">Ulangi</a>
          </div>`}

    <div class="path-units">${s}</div>

    <section class="daily-phrase reveal" aria-labelledby="phrase-heading">
      <div class="phrase-deco" aria-hidden="true">“</div>
      <div class="phrase-copy">
        <p class="eyebrow eyebrow-light" id="phrase-heading">Frasa hari ini</p>
        <div class="phrase-hanzi">${E(o.hanzi)}</div>
        <div class="phrase-pinyin">${E(o.pinyin)}</div>
        <div class="phrase-meaning">${E(o.meaning)}</div>
        <p class="phrase-tip">${t(`bulb`,16)} ${E(o.tip)}</p>
      </div>
      <div class="phrase-actions">
        ${A(o.hanzi,{label:`Dengarkan`,extraClass:`btn-on-dark-ghost`})}
        <a href="#/materi" class="btn btn-cream">Lihat semua materi ${t(`arrowRight`,16)}</a>
      </div>
    </section>
  `,mount(e){let t=e=>{let t=e.target.closest(`[data-action="toggle-pitstop"]`);if(!t)return;let n=se.find(e=>e.id===t.dataset.unit);if(!n)return;let r=S(n.id),i=t.closest(`[data-pit-stop]`),a=i?.querySelector(`[data-pit-stop-done]`);a&&(a.innerHTML=ue(n)),i?.classList.toggle(`is-done`,r),j(r?`Pit stop selesai! Cerita, ucapan, dan ulangan sudah kamu lalui.`:`Tanda pit stop dibatalkan.`,r?`success`:`default`)};return e.addEventListener(`click`,t),()=>e.removeEventListener(`click`,t)}}}var pe={hiragana:{char:`あ`,pinyin:`a`},katakana:{char:`ア`,pinyin:`a`},sapaan:{char:`人`,pinyin:`hito`},keluarga:{char:`大`,pinyin:`dai`},angka:{char:`一`,pinyin:`ichi`},makanan:{char:`水`,pinyin:`mizu`},waktu:{char:`山`,pinyin:`yama`},tanggal:{char:`日`,pinyin:`nichi`}},me={1:`M9 16 H91`,2:`M9 27 C34 24 62 16 91 6`,3:`M9 10 C28 29 48 29 61 22 C72 16 82 11 91 11`,4:`M9 6 C34 10 64 21 91 28`},he={1:`Datar`,2:`Naik`,3:`Turun lalu naik`,4:`Turun tajam`};function ge(e,n){let r=_(e.id);return`
    <div class="complete-status">
      <span class="complete-dot ${r?`is-done`:``}">${r?t(`check`,14):``}</span>
      <div>
        <strong>${r?`Pelajaran selesai!`:`Sudah selesai membaca?`}</strong>
        <p>${r?`Hebat! Pelajaran ini memberi +20 XP.`:`Tandai pelajaran ini setelah kamu memahami kosakata dan polanya.`}</p>
      </div>
    </div>
    <button type="button" class="btn ${r?`btn-outline`:`btn-primary`} btn-block" data-action="toggle-complete">
      ${t(r?`refresh`:`check`,18)}
      ${r?`Batalkan tanda selesai`:`Tandai selesai · +20 XP`}
    </button>
    ${r&&n?`<a class="btn btn-soft btn-block" href="#/materi/${n.id}">Lanjut ke ${E(n.title)} ${t(`arrowRight`,16)}</a>`:``}
    ${r&&!n?`<a class="btn btn-soft btn-block" href="#/kuis">Uji dengan kuis kilat ${t(`arrowRight`,16)}</a>`:``}`}function _e(){let e=m(),n=Math.round(e/M.length*100),r=M.map(e=>{let n=_(e.id),r=P.filter(t=>t.set===e.hanziSet).length;return`
        <article class="lesson-card accent-${e.accent} reveal">
          <div class="lesson-card-head">
            <span class="icon-badge accent-${e.accent}">${t(e.icon,25)}</span>
            <span class="lesson-number">Pelajaran ${e.number}</span>
          </div>
          <p class="lesson-kicker">${E(e.subtitle)}</p>
          <h2>${E(e.title)}</h2>
          <p class="lesson-desc">${E(e.description)}</p>
          <div class="lesson-meta">
            <span>${t(`clock`,15)} ${e.duration} menit</span>
            <span>${e.vocab.length} kosakata</span>
            <span>${r} karakter</span>
          </div>
          <div class="lesson-card-foot">
            <span class="status-chip ${n?`is-done`:``}">${n?`${t(`check`,14)} Selesai`:`Belum dimulai`}</span>
            <a class="btn btn-soft" href="#/materi/${e.id}">Buka pelajaran ${t(`arrowRight`,16)}</a>
          </div>
        </article>`}).join(``);return{title:`Materi Belajar`,activeNav:`belajar`,html:`
      <section class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Materi belajar</p>
          <h1>Delapan langkah kecil,<br><span class="text-accent">jadi terbiasa.</span></h1>
          <p class="page-lead">Ikuti urutan pelajaran dari atas ke bawah. Setiap bab berisi kosakata inti, contoh kalimat, pola bahasa, latihan menulis Kana & Kanji, dan ditutup dengan Pit stop: cerita, latihan bicara, dan ulangan.</p>
        </div>
        <div class="overall-progress panel">
          <div class="ring" style="--value:${n*3.6}deg" role="img" aria-label="${n}% materi selesai">
            <div class="ring-inner"><strong>${n}%</strong><span>selesai</span></div>
          </div>
          <div>
            <p class="eyebrow">Progres materi</p>
            <p class="overall-progress-value">${e} <span>/ ${M.length} pelajaran</span></p>
            <p class="overall-progress-note">${e===0?`Mulai dari pelajaran 01, lalu lanjut bertahap.`:e===M.length?`Semua pelajaran sudah selesai. Keren!`:`Terus lanjut, satu pelajaran sehari sudah cukup.`}</p>
          </div>
        </div>
      </section>

      <section class="lesson-grid" aria-label="Daftar pelajaran">
        ${r}
      </section>

      <section class="quiz-teaser reveal">
        <div class="quiz-teaser-icon">${t(`quiz`,30)}</div>
        <div>
          <p class="eyebrow eyebrow-light">Sudah belajar beberapa bab?</p>
          <h2>Uji ingatanmu dengan kuis kilat.</h2>
          <p>Sepuluh soal acak tentang arti, romaji, dan karakter. Tanpa batas waktu.</p>
        </div>
        <a href="#/kuis" class="btn btn-cream">Coba kuis ${t(`arrowRight`,16)}</a>
      </section>
    `}}function ve(e){let n=y(e.id);return`
    <span class="speak-stop-status ${n?`is-done`:``}">${n?`${t(`check`,14)} Sudah diucapkan`:`Belum ditandai`}</span>
    <button type="button" class="btn ${n?`btn-outline`:`btn-primary`} btn-block" data-action="toggle-speaking" aria-pressed="${n}">
      ${t(n?`refresh`:`check`,18)}
      ${n?`Batalkan tanda selesai`:`Tandai sudah diucapkan`}
    </button>`}function ye(e){let n=e.speaking,r=y(e.id);return`
    <section class="speak-stop accent-${e.accent} ${r?`is-done`:``}" data-speaking-stop aria-labelledby="speak-heading">
      <div class="speak-stop-head">
        <span class="speak-stop-badge">${t(`mic`,16)} Latihan bicara</span>
        <span class="speak-stop-count">1 frasa</span>
      </div>
      <div class="speak-stop-body">
        <div class="speak-stop-phrase">
          <p class="eyebrow" id="speak-heading">Ucapkan frasa ini</p>
          <p class="speak-stop-hanzi" lang="ja-JP">${E(n.hanzi)}</p>
          <p class="speak-stop-pinyin">${E(n.pinyin)}</p>
          <p class="speak-stop-meaning">${E(n.meaning)}</p>
          <p class="speak-stop-tip">${t(`bulb`,16)}<span>${E(n.tip)}</span></p>
        </div>
        <div class="speak-stop-side">
          <div class="speak-stop-listen">
            ${A(n.hanzi,{label:`Dengarkan contoh`})}
          </div>
          <div class="speak-stop-done" data-speaking-done>${ve(e)}</div>
          <p class="speak-stop-note">${t(`shield`,15)}<span>Pemeriksa suara otomatis belum tentu tersedia di browser. Tandai selesai setelah kamu mengucapkannya.</span></p>
        </div>
      </div>
    </section>`}function be(e){let n=e.soundBoard,r=n.groups.map(e=>`
      <div class="sound-group">
        <h3>${E(e.title)}</h3>
        <div class="sound-chips">
          ${e.items.map(e=>`<span class="sound-chip" lang="ja-Latn">${E(e)}</span>`).join(``)}
        </div>
      </div>`).join(``),i=n.tricky.map(e=>`
      <div class="sound-tricky-row">
        <strong lang="ja-Latn">${E(e[0])}</strong>
        <p>${E(e[1])}</p>
      </div>`).join(``);return`
    <section class="content-block sound-board" aria-labelledby="sound-heading">
      <div class="block-head">
        <div>
          <p class="eyebrow">Peta bunyi</p>
          <h2 id="sound-heading">Awalan dan akhiran</h2>
        </div>
        <p class="block-note">${t(`volume`,15)} Baca tiap bunyi dengan nada 1 yang datar.</p>
      </div>
      <p class="sound-intro">${E(n.intro)}</p>
      <div class="sound-groups">${r}</div>
      <div class="sound-tricky">
        <p class="eyebrow">Bunyi yang mirip</p>
        ${i}
      </div>
    </section>`}function xe(e){return`
    <section class="tone-section" aria-labelledby="tone-heading">
      <div class="block-head">
        <div>
          <p class="eyebrow">Peta nada</p>
          <h2 id="tone-heading">Empat nada, empat rasa</h2>
        </div>
        <p class="block-note">Tekan tombol suara, lalu tirukan. Perhatikan arah nadanya.</p>
      </div>
      <div class="tone-grid">
        ${e.tones.map(e=>`
          <article class="tone-card tone-${e.tone}">
            <div class="tone-top">
              <span class="tone-pill">Nada ${e.tone}</span>
              ${A(e.word)}
            </div>
            <div class="tone-mark">${E(e.mark)}</div>
            <svg class="tone-curve" viewBox="0 0 100 34" aria-hidden="true">
              <path d="${me[e.tone]}" />
            </svg>
            <h3>${he[e.tone]}</h3>
            <p>${E(e.desc)}</p>
            <div class="tone-word">
              <span class="tone-word-char">${e.word}</span>
              <span><strong>${E(e.mark)}</strong> · ${E(e.meaning)}</span>
            </div>
          </article>`).join(``)}
      </div>
    </section>`}function Se(e){let n=F(e);if(!n)return{title:`Pelajaran tidak ditemukan`,activeNav:`belajar`,html:`
        <section class="empty-state panel">
          <span class="empty-icon">${t(`book`,34)}</span>
          <p class="eyebrow">Halaman tidak ditemukan</p>
          <h1>Pelajaran ini tidak tersedia.</h1>
          <p>Mungkin alamatnya salah. Kembali ke daftar materi untuk memilih pelajaran.</p>
          <a class="btn btn-primary" href="#/materi">${t(`arrowLeft`,18)} Kembali ke materi</a>
        </section>`};let r=M[M.indexOf(n)+1]??null,i=P.filter(e=>e.set===n.hanziSet),a=pe[n.id],o=n.vocab.map(e=>`
      <article class="vocab-card">
        <div class="vocab-top">
          <div>
            <div class="vocab-hanzi" lang="ja-JP">${E(e.hanzi)}</div>
            <div class="vocab-pinyin">${E(e.pinyin)}</div>
            <div class="vocab-meaning">${E(e.meaning)}</div>
          </div>
          ${A(e.hanzi)}
        </div>
        <div class="vocab-example">
          <p class="example-hanzi" lang="ja-JP">${E(e.example)}</p>
          <p class="example-pinyin">${E(e.examplePinyin)}</p>
          <p class="example-meaning">${E(e.exampleMeaning)}</p>
        </div>
      </article>`).join(``),s=n.grammar.examples.map(e=>`
      <div class="grammar-example">
        <div>
          <p class="grammar-example-hanzi" lang="ja-JP">${E(e.hanzi)}</p>
          <p class="grammar-example-pinyin">${E(e.pinyin)}</p>
          <p class="grammar-example-meaning">${E(e.meaning)}</p>
        </div>
        ${A(e.hanzi)}
      </div>`).join(``),c=`
    <div class="lesson-page">
      <a class="back-link" href="#/materi">${t(`arrowLeft`,18)} Semua materi</a>

      <section class="lesson-hero accent-${n.accent}">
        <div class="lesson-hero-copy">
          <p class="eyebrow">${t(n.icon,16)} Pelajaran ${n.number} · ${E(n.subtitle)}</p>
          <h1>${E(n.title)}</h1>
          <p class="lesson-hero-lead">${E(n.description)}</p>
          <div class="lesson-meta lesson-meta-strong">
            <span>${t(`clock`,15)} ${n.duration} menit</span>
            <span>${n.vocab.length} kosakata</span>
            <span>${i.length} karakter</span>
          </div>
          <ul class="goal-list">
            ${n.goals.map(e=>`<li><span>${t(`check`,13)}</span>${E(e)}</li>`).join(``)}
          </ul>
        </div>
        <div class="lesson-hero-art" aria-hidden="true">
          <div class="hero-char-card">
            <span class="hero-char-grid"></span>
            <span class="hero-char" lang="ja-JP">${a.char}</span>
            <span class="hero-char-pinyin">${a.pinyin}</span>
          </div>
          <span class="lesson-hero-stamp">Pelajaran ${n.number}</span>
        </div>
      </section>

      <div class="lesson-layout">
        <div class="lesson-main">
          ${n.soundBoard?be(n):``}
          ${n.tones?xe(n):``}

          <section class="content-block" aria-labelledby="vocab-heading">
            <div class="block-head">
              <div>
                <p class="eyebrow">Kosakata inti</p>
                <h2 id="vocab-heading">Kata-kata penting</h2>
              </div>
              <p class="block-note">${t(`volume`,15)} Tekan ikon suara untuk mendengar pelafalan.</p>
            </div>
            <div class="vocab-grid">${o}</div>
          </section>

          ${ye(n)}

          <section class="grammar-card" aria-labelledby="grammar-heading">
            <div class="grammar-head">
              <span class="icon-badge accent-${n.accent}">${t(`bulb`,24)}</span>
              <div>
                <p class="eyebrow">Pola kalimat</p>
                <h2 id="grammar-heading">${E(n.grammar.title)}</h2>
              </div>
            </div>
            <div class="pattern-box">
              <span>Rumus</span>
              <p lang="ja-JP">${E(n.grammar.pattern)}</p>
            </div>
            <p class="grammar-explain">${E(n.grammar.explanation)}</p>
            <div class="grammar-examples">${s}</div>
          </section>
        </div>

        <aside class="lesson-aside" aria-label="Aksi pelajaran">
          <div class="aside-card">
            <p class="eyebrow">Progres pelajaran</p>
            <div data-complete-panel>${ge(n,r)}</div>
            <div class="aside-links">
              <a class="aside-link" href="#/tulis/${n.hanziSet}">
                <span class="aside-link-icon accent-${n.accent}">${t(`brush`,18)}</span>
                <span><strong>Latih karakter bab ini</strong><small>${i.length} karakter untuk ditebalkan</small></span>
                ${t(`arrowRight`,16)}
              </a>
              <a class="aside-link" href="#/kuis">
                <span class="aside-link-icon accent-gold">${t(`quiz`,18)}</span>
                <span><strong>Kuis kilat</strong><small>Uji semua kosakata</small></span>
                ${t(`arrowRight`,16)}
              </a>
            </div>
          </div>
          <p class="aside-note">${t(`shield`,16)} <span>Progres tersimpan otomatis di perangkat ini.</span></p>
        </aside>
      </div>
    </div>`;return{title:n.title,activeNav:`belajar`,html:c,mount(e){let t=e.querySelector(`[data-complete-panel]`),i=e.querySelector(`[data-speaking-stop]`),a=e.querySelector(`[data-speaking-done]`),o=e=>{if(!e.target.closest(`[data-action="toggle-complete"]`))return;let i=v(n.id);t.innerHTML=ge(n,r),j(i?`Pelajaran selesai! +20 XP`:`Tanda selesai dibatalkan.`,i?`success`:`default`)},s=e=>{if(!e.target.closest(`[data-action="toggle-speaking"]`))return;let t=b(n.id);a.innerHTML=ve(n),i.classList.toggle(`is-done`,t),j(t?`Latihan bicara ditandai selesai.`:`Tanda latihan bicara dibatalkan.`,t?`success`:`default`)};return t?.addEventListener(`click`,o),i?.addEventListener(`click`,s),()=>{t?.removeEventListener(`click`,o),i?.removeEventListener(`click`,s)}}}}function Ce(){return{title:`Halaman tidak ditemukan`,activeNav:`belajar`,html:`
      <section class="empty-state panel">
        <span class="empty-icon">${t(`target`,34)}</span>
        <p class="eyebrow">Halaman tidak ditemukan</p>
        <h1>Sepertinya kamu tersesat.</h1>
        <p>Halaman yang kamu cari tidak ada. Kembali ke beranda dan lanjutkan belajar.</p>
        <a class="btn btn-primary" href="#/beranda">${t(`home`,18)} Kembali ke beranda</a>
      </section>`}}var R=typeof window>`u`?global:window,we=R.performance&&(()=>R.performance.now())||(()=>Date.now()),Te=R.requestAnimationFrame?.bind(R)||(e=>setTimeout(()=>e(we()),1e3/60)),Ee=R.cancelAnimationFrame?.bind(R)||clearTimeout;function z(e){return e[e.length-1]}var De=(e,t)=>e<0?t+e:e,Oe=(e,t)=>e[De(t,e.length)];function ke(e,t){let n={...e};for(let r in t){let i=e[r],a=t[r];i!==a&&(n[r]=i&&a&&typeof i==`object`&&typeof a==`object`&&!Array.isArray(a)?ke(i,a):a)}return n}function Ae(e,t){let n=e.split(`.`),r={},i=r;for(let e=0;e<n.length;e++){let r=e===n.length-1?t:{};i[n[e]]=r,i=r}return r}var je=0;function Me(){return je++,je}function B(e){return e.reduce((e,t)=>t+e,0)/e.length}function V(e){let t=e.toUpperCase().trim();if(/^#([A-F0-9]{3}){1,2}$/.test(t)){let e=t.substring(1).split(``);e.length===3&&(e=[e[0],e[0],e[1],e[1],e[2],e[2]]);let n=`${e.join(``)}`;return{r:parseInt(n.slice(0,2),16),g:parseInt(n.slice(2,4),16),b:parseInt(n.slice(4,6),16),a:1}}let n=t.match(/^RGBA?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+))?\)$/);if(n)return{r:parseInt(n[1],10),g:parseInt(n[2],10),b:parseInt(n[3],10),a:parseFloat(n[4]||1,10)};throw Error(`Invalid color: ${e}`)}var Ne=e=>e.replace(/^\s+/,``).replace(/\s+$/,``);function H(e,t){let n={};for(let r=0;r<t;r++)n[r]=e;return n}function Pe(e,t){let n={};for(let r=0;r<e;r++)n[r]=t(r);return n}var Fe=R.navigator?.userAgent||``,Ie=Fe.indexOf(`MSIE `)>0||Fe.indexOf(`Trident/`)>0||Fe.indexOf(`Edge/`)>0,Le=()=>{},Re=class{constructor(e,t,n=Le){this._mutationChains=[],this._onStateChange=n,this.state={options:{drawingFadeDuration:t.drawingFadeDuration,drawingWidth:t.drawingWidth,drawingColor:V(t.drawingColor),strokeColor:V(t.strokeColor),outlineColor:V(t.outlineColor),radicalColor:V(t.radicalColor||t.strokeColor),highlightColor:V(t.highlightColor)},character:{main:{opacity:+!!t.showCharacter,strokes:{}},outline:{opacity:+!!t.showOutline,strokes:{}},highlight:{opacity:1,strokes:{}}},userStrokes:null};for(let t=0;t<e.strokes.length;t++)this.state.character.main.strokes[t]={opacity:1,displayPortion:1},this.state.character.outline.strokes[t]={opacity:1,displayPortion:1},this.state.character.highlight.strokes[t]={opacity:0,displayPortion:1}}overwriteOnStateChange(e){this._onStateChange=e}updateState(e){let t=ke(this.state,e);this._onStateChange(t,this.state),this.state=t}run(e,t={}){let n=e.map(e=>e.scope);return this.cancelMutations(n),new Promise(r=>{let i={_isActive:!0,_index:0,_resolve:r,_mutations:e,_loop:t.loop,_scopes:n};this._mutationChains.push(i),this._run(i)})}_run(e){if(!e._isActive)return;let t=e._mutations;if(e._index>=t.length){if(e._loop)e._index=0;else{e._isActive=!1,this._mutationChains=this._mutationChains.filter(t=>t!==e),e._resolve({canceled:!1});return}}e._mutations[e._index].run(this).then(()=>{e._isActive&&(e._index++,this._run(e))})}_getActiveMutations(){return this._mutationChains.map(e=>e._mutations[e._index])}pauseAll(){this._getActiveMutations().forEach(e=>e.pause())}resumeAll(){this._getActiveMutations().forEach(e=>e.resume())}cancelMutations(e){for(let t of this._mutationChains)for(let n of t._scopes)for(let r of e)(n.startsWith(r)||r.startsWith(n))&&this._cancelMutationChain(t)}cancelAll(){this.cancelMutations([``])}_cancelMutationChain(e){var t;e._isActive=!1;for(let t=e._index;t<e._mutations.length;t++)e._mutations[t].cancel(this);(t=e._resolve)==null||t.call(e,{canceled:!0}),this._mutationChains=this._mutationChains.filter(t=>t!==e)}},U=(e,t)=>({x:e.x-t.x,y:e.y-t.y}),W=e=>Math.sqrt(e.x**2+e.y**2),G=(e,t)=>W(U(e,t)),ze=(e,t)=>e.x===t.x&&e.y===t.y,Be=(e,t=1)=>{let n=t*10;return{x:Math.round(n*e.x)/n,y:Math.round(n*e.y)/n}},Ve=e=>{let t=e[0];return e.slice(1).reduce((e,n)=>{let r=G(n,t);return t=n,e+r},0)},He=(e,t)=>(e.x*t.x+e.y*t.y)/W(e)/W(t),Ue=(e,t,n)=>{let r=U(t,e),i=n/W(r);return{x:t.x+i*r.x,y:t.y+i*r.y}},We=(e,t)=>{let n=e.length>=t.length?e:t,r=e.length>=t.length?t:e,i=(e,t,i,a)=>{if(e===0&&t===0)return G(n[0],r[0]);if(e>0&&t===0)return Math.max(i[0],G(n[e],r[0]));let o=a[a.length-1];return e===0&&t>0?Math.max(o,G(n[0],r[t])):Math.max(Math.min(i[t],i[t-1],o),G(n[e],r[t]))},a=[];for(let e=0;e<n.length;e++){let t=[];for(let n=0;n<r.length;n++)t.push(i(e,n,a,t));a=t}return a[r.length-1]},Ge=(e,t=.05)=>{let n=e.slice(0,1);for(let r of e.slice(1)){let e=n[n.length-1],i=G(r,e);if(i>t){let a=Math.ceil(i/t),o=i/a;for(let t=0;t<a;t++)n.push(Ue(r,e,-1*o*(t+1)))}else n.push(r)}return n},Ke=(e,t=30)=>{let n=Ve(e)/(t-1),r=[e[0]],i=z(e),a=e.slice(1);for(let e=0;e<t-2;e++){let e=z(r),t=n,i=!1;for(;!i;){let n=G(e,a[0]);if(n<t)t-=n,e=a.shift();else{let o=Ue(e,a[0],t-n);r.push(o),i=!0}}}return r.push(i),r},qe=e=>{let t=Ke(e),n={x:B(t.map(e=>e.x)),y:B(t.map(e=>e.y))},r=t.map(e=>U(e,n)),i=Math.sqrt(B([r[0].x**2+r[0].y**2,z(r).x**2+z(r).y**2]));return Ge(r.map(e=>({x:e.x/i,y:e.y/i})))},Je=(e,t)=>e.map(e=>({x:Math.cos(t)*e.x-Math.sin(t)*e.y,y:Math.sin(t)*e.x+Math.cos(t)*e.y})),Ye=e=>{if(e.length<3)return e;let t=[e[0],e[1]];return e.slice(2).forEach(e=>{let n=t.length,r=U(e,t[n-1]),i=U(t[n-1],t[n-2]);r.y*i.x-r.x*i.y===0&&t.pop(),t.push(e)}),t};function Xe(e,t=!1){let n=Be(e[0]),r=e.slice(1),i=`M ${n.x} ${n.y}`;return r.forEach(e=>{let t=Be(e);i+=` L ${t.x} ${t.y}`}),t&&(i+=`Z`),i}var Ze=(e,t)=>{let n=Ye(e);if(n.length<2)return n;let r=Ue(n[1],n[0],t),i=n.slice(1);return i.unshift(r),i},Qe=class{constructor(e,t,n,r=!1){this.path=e,this.points=t,this.strokeNum=n,this.isInRadical=r}getStartingPoint(){return this.points[0]}getEndingPoint(){return this.points[this.points.length-1]}getLength(){return Ve(this.points)}getVectors(){let e=this.points[0];return this.points.slice(1).map(t=>{let n=U(t,e);return e=t,n})}getDistance(e){let t=this.points.map(t=>G(t,e));return Math.min(...t)}getAverageDistance(e){return e.reduce((e,t)=>e+this.getDistance(t),0)/e.length}},$e=class{constructor(e,t){this.symbol=e,this.strokes=t}};function et({radStrokes:e,strokes:t,medians:n}){let r=t=>(e?.indexOf(t)??-1)>=0;return t.map((e,t)=>new Qe(e,n[t].map(e=>{let[t,n]=e;return{x:t,y:n}}),t,r(t)))}function tt(e,t){return new $e(e,et(t))}var[K,nt]=[{x:0,y:-124},{x:1024,y:900}],rt=nt.x-K.x,it=nt.y-K.y,at=class{constructor(e){let{padding:t,width:n,height:r}=e;this.padding=t,this.width=n,this.height=r;let i=n-2*t,a=r-2*t,o=i/rt,s=a/it;this.scale=Math.min(o,s);let c=t+(i-this.scale*rt)/2,l=t+(a-this.scale*it)/2;this.xOffset=-1*K.x*this.scale+c,this.yOffset=-1*K.y*this.scale+l}convertExternalPoint(e){return{x:(e.x-this.xOffset)/this.scale,y:(this.height-this.yOffset-e.y)/this.scale}}},ot=0,st=250,ct=.4,lt=.35;function ut(e,t,n,r={}){let i=t.strokes,a=ht(e.points);if(a.length<2)return{isMatch:!1,meta:{isStrokeBackwards:!1}};let{isMatch:o,meta:s,avgDist:c}=q(a,i[n],r);if(!o)return{isMatch:o,meta:s};let l=i.slice(n+1),u=c;for(let e=0;e<l.length;e++){let{isMatch:t,avgDist:n}=q(a,l[e],{...r,checkBackwards:!1});t&&n<u&&(u=n)}if(u<c){let e=.6*(u+c)/(2*c),{isMatch:t,meta:o}=q(a,i[n],{...r,leniency:(r.leniency||1)*e});return{isMatch:t,meta:o}}return{isMatch:o,meta:s}}var dt=(e,t,n)=>{let r=G(t.getStartingPoint(),e[0]),i=G(t.getEndingPoint(),e[e.length-1]);return r<=st*n&&i<=st*n},ft=e=>{let t=[],n=e[0];return e.slice(1).forEach(e=>{t.push(U(e,n)),n=e}),t},pt=(e,t)=>{let n=ft(e),r=t.getVectors();return B(n.map(e=>{let t=r.map(t=>He(t,e));return Math.max(...t)}))>ot},mt=(e,t,n)=>n*(Ve(e)+25)/(t.getLength()+25)>=lt,ht=e=>{if(e.length<2)return e;let[t,...n]=e,r=[t];for(let e of n)ze(e,r[r.length-1])||r.push(e);return r},gt=[Math.PI/16,Math.PI/32,0,-1*Math.PI/32,-1*Math.PI/16],_t=(e,t,n)=>{let r=qe(e),i=qe(t),a=1/0;return gt.forEach(e=>{let t=We(r,Je(i,e));t<a&&(a=t)}),a<=ct*n},q=(e,t,n)=>{let{leniency:r=1,isOutlineVisible:i=!1,checkBackwards:a=!0,averageDistanceThreshold:o=350}=n,s=t.getAverageDistance(e),c=s<=o*(i||t.strokeNum>0?.5:1)*r;if(!c)return{isMatch:!1,avgDist:s,meta:{isStrokeBackwards:!1}};let l=dt(e,t,r),u=pt(e,t),d=_t(e,t.points,r),f=mt(e,t,r),p=c&&l&&u&&d&&f;return a&&!p&&q([...e].reverse(),t,{...n,checkBackwards:!1}).isMatch?{isMatch:p,avgDist:s,meta:{isStrokeBackwards:!0}}:{isMatch:p,avgDist:s,meta:{isStrokeBackwards:!1}}},vt=class{constructor(e,t,n){this.id=e,this.points=[t],this.externalPoints=[n]}appendPoint(e,t){this.points.push(e),this.externalPoints.push(t)}},yt=class{constructor(e){this._duration=e,this._startTime=null,this._paused=!1,this.scope=`delay.${e}`}run(){return this._startTime=we(),this._runningPromise=new Promise(e=>{this._resolve=e,this._timeout=setTimeout(()=>this.cancel(),this._duration)}),this._runningPromise}pause(){if(this._paused)return;let e=performance.now()-(this._startTime||0);this._duration=Math.max(0,this._duration-e),clearTimeout(this._timeout),this._paused=!0}resume(){this._paused&&=(this._startTime=performance.now(),this._timeout=setTimeout(()=>this.cancel(),this._duration),!1)}cancel(){clearTimeout(this._timeout),this._resolve&&this._resolve(),this._resolve=void 0}},J=class{constructor(e,t,n={}){this._tick=e=>{if(this._startPauseTime!==null)return;let t=Math.min(1,(e-this._startTime-this._pausedDuration)/this._duration);if(t===1)this._renderState.updateState(this._values),this._frameHandle=void 0,this.cancel(this._renderState);else{let e=St(t),n=bt(this._startState,this._values,e);this._renderState.updateState(n),this._frameHandle=Te(this._tick)}},this.scope=e,this._valuesOrCallable=t,this._duration=n.duration||0,this._force=n.force,this._pausedDuration=0,this._startPauseTime=null}run(e){return this._values||this._inflateValues(e),this._duration===0&&e.updateState(this._values),this._duration===0||xt(e.state,this._values)?Promise.resolve():(this._renderState=e,this._startState=e.state,this._startTime=performance.now(),this._frameHandle=Te(this._tick),new Promise(e=>{this._resolve=e}))}_inflateValues(e){let t=this._valuesOrCallable;typeof this._valuesOrCallable==`function`&&(t=this._valuesOrCallable(e.state)),this._values=Ae(this.scope,t)}pause(){this._startPauseTime===null&&(this._frameHandle&&Ee(this._frameHandle),this._startPauseTime=performance.now())}resume(){this._startPauseTime!==null&&(this._frameHandle=Te(this._tick),this._pausedDuration+=performance.now()-this._startPauseTime,this._startPauseTime=null)}cancel(e){var t;(t=this._resolve)==null||t.call(this),this._resolve=void 0,Ee(this._frameHandle||-1),this._frameHandle=void 0,this._force&&(this._values||this._inflateValues(e),e.updateState(this._values))}};J.Delay=yt;function bt(e,t,n){let r={};for(let i in t){let a=t[i],o=e?.[i];r[i]=typeof o==`number`&&typeof a==`number`&&a>=0?n*(a-o)+o:bt(o,a,n)}return r}function xt(e,t){for(let n in t){let r=t[n],i=e?.[n];if(r>=0){if(r!==i)return!1}else if(!xt(i,r))return!1}return!0}var St=e=>-Math.cos(e*Math.PI)/2+.5,Ct=(e,t,n)=>[new J(`character.${e}.strokes`,H({opacity:1,displayPortion:1},t.strokes.length),{duration:n,force:!0})],wt=(e,t,n)=>[new J(`character.${e}`,{opacity:1,strokes:H({opacity:1,displayPortion:1},t.strokes.length)},{duration:n,force:!0})],Y=(e,t,n)=>[new J(`character.${e}.opacity`,0,{duration:n,force:!0}),...Ct(e,t,0)],Tt=(e,t,n)=>[new J(`options.${e}`,t,{duration:n})],Et=(e,t,n)=>{let r=e.strokeNum,i=(e.getLength()+600)/(3*n);return[new J(`options.highlightColor`,t),new J(`character.highlight`,{opacity:1,strokes:{[r]:{displayPortion:0,opacity:0}}}),new J(`character.highlight.strokes.${r}`,{displayPortion:1,opacity:1},{duration:i}),new J(`character.highlight.strokes.${r}.opacity`,0,{duration:i,force:!0})]},Dt=(e,t,n)=>{let r=t.strokeNum,i=(t.getLength()+600)/(3*n);return[new J(`character.${e}`,{opacity:1,strokes:{[r]:{displayPortion:0,opacity:1}}}),new J(`character.${e}.strokes.${r}.displayPortion`,1,{duration:i})]},Ot=(e,t,n,r)=>{let i=n=>{let r=n.character[e],i={opacity:1,strokes:{}};for(let e=0;e<t.strokes.length;e++)i.strokes[e]={opacity:r.opacity*r.strokes[e].opacity};return i},a=t.strokes[n];return[new J(`character.${e}`,i),...Dt(e,a,r)]},kt=(e,t,n)=>[new J(`character.${e}.strokes.${t}`,{displayPortion:1,opacity:1},{duration:n,force:!0})],At=(e,t,n,r,i)=>{let a=Y(e,t,n);return a=a.concat(Ct(e,t,0)),a.push(new J(`character.${e}`,{opacity:1,strokes:H({opacity:0},t.strokes.length)},{force:!0})),t.strokes.forEach((t,n)=>{n>0&&a.push(new J.Delay(i)),a=a.concat(Dt(e,t,r))}),a},jt=(e,t,n,r,i,a)=>{let o=At(e,t,n,r,i);return o.push(new J.Delay(a)),o},Mt=(e,t,n)=>[...Y(`main`,e,t),new J(`character.highlight`,{opacity:1,strokes:H({opacity:0},e.strokes.length)},{force:!0}),new J(`character.main`,{opacity:1,strokes:Pe(e.strokes.length,e=>({opacity:+(e<n)}))},{force:!0})],Nt=(e,t)=>[new J(`quiz.activeUserStrokeId`,e,{force:!0}),new J(`userStrokes.${e}`,{points:[t],opacity:1},{force:!0})],Pt=(e,t)=>[new J(`userStrokes.${e}.points`,t,{force:!0})],Ft=(e,t)=>[new J(`userStrokes.${e}.opacity`,0,{duration:t})],It=e=>e?.map(e=>new J(`userStrokes.${e}`,null,{force:!0}))||[],Lt=(e,t,n)=>[new J(`options.highlightColor`,t),...Y(`highlight`,e),...wt(`highlight`,e,n/2),...Y(`highlight`,e,n/2)],Rt=e=>({pathString:Xe(e.externalPoints),points:e.points.map(e=>Be(e))}),zt=class{constructor(e,t,n){this._currentStrokeIndex=0,this._mistakesOnStroke=0,this._totalMistakes=0,this._character=e,this._renderState=t,this._isActive=!1,this._positioner=n}startQuiz(e){this._userStrokesIds&&this._renderState.run(It(this._userStrokesIds)),this._userStrokesIds=[],this._isActive=!0,this._options=e;let t=De(e.quizStartStrokeNum,this._character.strokes.length);return this._currentStrokeIndex=Math.min(t,this._character.strokes.length-1),this._mistakesOnStroke=0,this._totalMistakes=0,this._renderState.run(Mt(this._character,e.strokeFadeDuration,this._currentStrokeIndex))}startUserStroke(e){var t;if(!this._isActive)return null;if(this._userStroke)return this.endUserStroke();let n=this._positioner.convertExternalPoint(e),r=Me();return this._userStroke=new vt(r,n,e),(t=this._userStrokesIds)==null||t.push(r),this._renderState.run(Nt(r,n))}continueUserStroke(e){if(!this._userStroke)return Promise.resolve();let t=this._positioner.convertExternalPoint(e);this._userStroke.appendPoint(t,e);let n=this._userStroke.points.slice(0);return this._renderState.run(Pt(this._userStroke.id,n))}setPositioner(e){this._positioner=e}endUserStroke(){if(!this._userStroke)return;if(this._renderState.run(Ft(this._userStroke.id,this._options.drawingFadeDuration??300)),this._userStroke.points.length===1){this._userStroke=void 0;return}let{acceptBackwardsStrokes:e,markStrokeCorrectAfterMisses:t}=this._options,n=this._getCurrentStroke(),{isMatch:r,meta:i}=ut(this._userStroke,this._character,this._currentStrokeIndex,{isOutlineVisible:this._renderState.state.character.outline.opacity>0,leniency:this._options.leniency,averageDistanceThreshold:this._options.averageDistanceThreshold}),a=t&&this._mistakesOnStroke+1>=t;if(r||a||i.isStrokeBackwards&&e)this._handleSuccess(i);else{this._handleFailure(i);let{showHintAfterMisses:e,highlightColor:t,strokeHighlightSpeed:r}=this._options;e!==!1&&this._mistakesOnStroke>=e&&this._renderState.run(Et(n,V(t),r))}this._userStroke=void 0}cancel(){this._isActive=!1,this._userStrokesIds&&this._renderState.run(It(this._userStrokesIds))}_getStrokeData({isCorrect:e,meta:t}){return{character:this._character.symbol,strokeNum:this._currentStrokeIndex,mistakesOnStroke:this._mistakesOnStroke,totalMistakes:this._totalMistakes,strokesRemaining:this._character.strokes.length-this._currentStrokeIndex-+!!e,drawnPath:Rt(this._userStroke),isBackwards:t.isStrokeBackwards}}nextStroke(){if(!this._options)return;let{strokes:e,symbol:t}=this._character,{onComplete:n,highlightOnComplete:r,strokeFadeDuration:i,highlightCompleteColor:a,highlightColor:o,strokeHighlightDuration:s}=this._options,c=kt(`main`,this._currentStrokeIndex,i);this._mistakesOnStroke=0,this._currentStrokeIndex+=1,this._currentStrokeIndex===e.length&&(this._isActive=!1,n?.({character:t,totalMistakes:this._totalMistakes}),r&&(c=c.concat(Lt(this._character,V(a||o),(s||0)*2)))),this._renderState.run(c)}_handleSuccess(e){if(!this._options)return;let{onCorrectStroke:t}=this._options;t?.({...this._getStrokeData({isCorrect:!0,meta:e})}),this.nextStroke()}_handleFailure(e){var t,n;this._mistakesOnStroke+=1,this._totalMistakes+=1,(t=(n=this._options).onMistake)==null||t.call(n,this._getStrokeData({isCorrect:!1,meta:e}))}_getCurrentStroke(){return this._character.strokes[this._currentStrokeIndex]}};function X(e){return document.createElementNS(`http://www.w3.org/2000/svg`,e)}function Z(e,t,n){e.setAttributeNS(null,t,n)}function Bt(e,t){Object.keys(t).forEach(n=>Z(e,n,t[n]))}function Vt(e){let t=``;return window.location&&window.location.href&&(t=window.location.href.replace(/#[^#]*$/,``).replace(/"/gi,`%22`)),`url("${t}#${e}")`}function Ht(e){var t;e==null||(t=e.parentNode)==null||t.removeChild(e)}var Q=class e{constructor(t){this.stroke=t,this._pathLength=t.getLength()+e.STROKE_WIDTH/2}_getStrokeDashoffset(e){return this._pathLength*.999*(1-e)}_getColor({strokeColor:e,radicalColor:t}){return t&&this.stroke.isInRadical?t:e}};Q.STROKE_WIDTH=200;var Ut=200,Wt=class extends Q{constructor(e){super(e),this._oldProps=void 0}mount(e){this._animationPath=X(`path`),this._clip=X(`clipPath`),this._strokePath=X(`path`);let t=`mask-${Me()}`;Z(this._clip,`id`,t),Z(this._strokePath,`d`,this.stroke.path),this._animationPath.style.opacity=`0`,Z(this._animationPath,`clip-path`,Vt(t));let n=Ze(this.stroke.points,Ut/2);return Z(this._animationPath,`d`,Xe(n)),Bt(this._animationPath,{stroke:`#FFFFFF`,"stroke-width":Ut.toString(),fill:`none`,"stroke-linecap":`round`,"stroke-linejoin":`miter`,"stroke-dasharray":`${this._pathLength},${this._pathLength}`}),this._clip.appendChild(this._strokePath),e.defs.appendChild(this._clip),e.svg.appendChild(this._animationPath),this}render(e){if(e===this._oldProps||!this._animationPath)return;e.displayPortion!==this._oldProps?.displayPortion&&(this._animationPath.style.strokeDashoffset=this._getStrokeDashoffset(e.displayPortion).toString());let t=this._getColor(e);if(!this._oldProps||t!==this._getColor(this._oldProps)){let{r:e,g:n,b:r,a:i}=t;Bt(this._animationPath,{stroke:`rgba(${e},${n},${r},${i})`})}e.opacity!==this._oldProps?.opacity&&(this._animationPath.style.opacity=e.opacity.toString()),this._oldProps=e}},Gt=class{constructor(e){this._oldProps=void 0,this._strokeRenderers=e.strokes.map(e=>new Wt(e))}mount(e){let t=e.createSubRenderTarget();this._group=t.svg,this._strokeRenderers.forEach(e=>{e.mount(t)})}render(e){if(e===this._oldProps||!this._group)return;let{opacity:t,strokes:n,strokeColor:r,radicalColor:i=null}=e;t!==this._oldProps?.opacity&&(this._group.style.opacity=t.toString(),!Ie)&&(t===0?this._group.style.display=`none`:this._oldProps?.opacity===0&&this._group.style.removeProperty(`display`));let a=!this._oldProps||r!==this._oldProps.strokeColor||i!==this._oldProps.radicalColor;if(a||n!==this._oldProps?.strokes)for(let e=0;e<this._strokeRenderers.length;e++){var o;(a||(o=this._oldProps)==null||!o.strokes||n[e]!==this._oldProps.strokes[e])&&this._strokeRenderers[e].render({strokeColor:r,radicalColor:i,opacity:n[e].opacity,displayPortion:n[e].displayPortion})}this._oldProps=e}},Kt=class{constructor(){this._oldProps=void 0}mount(e){this._path=X(`path`),e.svg.appendChild(this._path)}render(e){if(this._path&&e!==this._oldProps){if(e.strokeColor!==this._oldProps?.strokeColor||e.strokeWidth!==this._oldProps?.strokeWidth){let{r:t,g:n,b:r,a:i}=e.strokeColor;Bt(this._path,{fill:`none`,stroke:`rgba(${t},${n},${r},${i})`,"stroke-width":e.strokeWidth.toString(),"stroke-linecap":`round`,"stroke-linejoin":`round`})}e.opacity!==this._oldProps?.opacity&&Z(this._path,`opacity`,e.opacity.toString()),e.points!==this._oldProps?.points&&Z(this._path,`d`,Xe(e.points)),this._oldProps=e}}destroy(){Ht(this._path)}},qt=class{constructor(e,t){this._character=e,this._positioner=t,this._mainCharRenderer=new Gt(e),this._outlineCharRenderer=new Gt(e),this._highlightCharRenderer=new Gt(e),this._userStrokeRenderers={}}mount(e){let t=e.createSubRenderTarget(),n=t.svg,{xOffset:r,yOffset:i,height:a,scale:o}=this._positioner;Z(n,`transform`,`translate(${r}, ${a-i}) scale(${o}, ${-1*o})`),this._outlineCharRenderer.mount(t),this._mainCharRenderer.mount(t),this._highlightCharRenderer.mount(t),this._positionedTarget=t}render(e){let{main:t,outline:n,highlight:r}=e.character,{outlineColor:i,radicalColor:a,highlightColor:o,strokeColor:s,drawingWidth:c,drawingColor:l}=e.options;this._outlineCharRenderer.render({opacity:n.opacity,strokes:n.strokes,strokeColor:i}),this._mainCharRenderer.render({opacity:t.opacity,strokes:t.strokes,strokeColor:s,radicalColor:a}),this._highlightCharRenderer.render({opacity:r.opacity,strokes:r.strokes,strokeColor:o});let u=e.userStrokes||{};for(let e in this._userStrokeRenderers)if(!u[e]){var d;(d=this._userStrokeRenderers[e])==null||d.destroy(),delete this._userStrokeRenderers[e]}for(let e in u){let t=u[e];if(!t)continue;let n={strokeWidth:c,strokeColor:l,...t};(()=>{if(this._userStrokeRenderers[e])return this._userStrokeRenderers[e];let t=new Kt;return t.mount(this._positionedTarget),this._userStrokeRenderers[e]=t,t})().render(n)}}destroy(){Ht(this._positionedTarget.svg),this._positionedTarget.defs.innerHTML=``}},Jt=class{constructor(e){this.node=e}addPointerStartListener(e){this.node.addEventListener(`mousedown`,t=>{e(this._eventify(t,this._getMousePoint))}),this.node.addEventListener(`touchstart`,t=>{e(this._eventify(t,this._getTouchPoint))})}addPointerMoveListener(e){this.node.addEventListener(`mousemove`,t=>{e(this._eventify(t,this._getMousePoint))}),this.node.addEventListener(`touchmove`,t=>{e(this._eventify(t,this._getTouchPoint))})}addPointerEndListener(e){document.addEventListener(`mouseup`,e),document.addEventListener(`touchend`,e)}getBoundingClientRect(){return this.node.getBoundingClientRect()}updateDimensions(e,t){this.node.setAttribute(`width`,`${e}`),this.node.setAttribute(`height`,`${t}`)}_eventify(e,t){return{getPoint:()=>t.call(this,e),preventDefault:()=>e.preventDefault()}}_getMousePoint(e){let{left:t,top:n}=this.getBoundingClientRect();return{x:e.clientX-t,y:e.clientY-n}}_getTouchPoint(e){let{left:t,top:n}=this.getBoundingClientRect();return{x:e.touches[0].clientX-t,y:e.touches[0].clientY-n}}},Yt={HanziWriterRenderer:qt,createRenderTarget:class e extends Jt{constructor(e,t){super(e),this.svg=e,this.defs=t,`createSVGPoint`in e&&(this._pt=e.createSVGPoint())}static init(t,n=`100%`,r=`100%`){let i=typeof t==`string`?document.getElementById(t):t;if(!i)throw Error(`HanziWriter target element not found: ${t}`);let a=i.nodeName.toUpperCase(),o=(()=>{if(a===`SVG`||a===`G`)return i;{let e=X(`svg`);return i.appendChild(e),e}})();Bt(o,{width:n,height:r});let s=X(`defs`);return o.appendChild(s),new e(o,s)}createSubRenderTarget(){let t=X(`g`);return this.svg.appendChild(t),new e(t,this.defs)}_getMousePoint(e){if(this._pt&&(this._pt.x=e.clientX,this._pt.y=e.clientY,`getScreenCTM`in this.node)){let e=this._pt.matrixTransform(this.node.getScreenCTM()?.inverse());return{x:e.x,y:e.y}}return super._getMousePoint.call(this,e)}_getTouchPoint(e){if(this._pt&&(this._pt.x=e.touches[0].clientX,this._pt.y=e.touches[0].clientY,`getScreenCTM`in this.node)){let e=this._pt.matrixTransform(this.node.getScreenCTM()?.inverse());return{x:e.x,y:e.y}}return super._getTouchPoint(e)}}.init},Xt=(e,t)=>{e.beginPath();let n=t[0],r=t.slice(1);e.moveTo(n.x,n.y);for(let t of r)e.lineTo(t.x,t.y);e.stroke()},Zt=e=>{let t=e.split(/(^|\s+)(?=[A-Z])/).filter(e=>e!==` `),n=[e=>e.beginPath()];for(let e of t){let[t,...r]=e.split(/\s+/),i=r.map(e=>parseFloat(e));t===`M`?n.push(e=>e.moveTo(...i)):t===`L`?n.push(e=>e.lineTo(...i)):t===`C`?n.push(e=>e.bezierCurveTo(...i)):t===`Q`&&n.push(e=>e.quadraticCurveTo(...i))}return e=>n.forEach(t=>t(e))},Qt=class extends Q{constructor(e,t=!0){super(e),t&&Path2D?this._path2D=new Path2D(this.stroke.path):this._pathCmd=Zt(this.stroke.path),this._extendedMaskPoints=Ze(this.stroke.points,Q.STROKE_WIDTH/2)}render(e,t){if(t.opacity<.05)return;if(e.save(),this._path2D)e.clip(this._path2D);else{var n;(n=this._pathCmd)==null||n.call(this,e),e.globalAlpha=0,e.stroke(),e.clip()}let{r,g:i,b:a,a:o}=this._getColor(t),s=o===1?`rgb(${r},${i},${a})`:`rgb(${r},${i},${a},${o})`,c=this._getStrokeDashoffset(t.displayPortion);e.globalAlpha=t.opacity,e.strokeStyle=s,e.fillStyle=s,e.lineWidth=Q.STROKE_WIDTH,e.lineCap=`round`,e.lineJoin=`round`,e.setLineDash([this._pathLength,this._pathLength],c),e.lineDashOffset=c,Xt(e,this._extendedMaskPoints),e.restore()}},$t=class{constructor(e){this._strokeRenderers=e.strokes.map(e=>new Qt(e))}render(e,t){if(t.opacity<.05)return;let{opacity:n,strokeColor:r,radicalColor:i,strokes:a}=t;for(let t=0;t<this._strokeRenderers.length;t++)this._strokeRenderers[t].render(e,{strokeColor:r,radicalColor:i,opacity:a[t].opacity*n,displayPortion:a[t].displayPortion||0})}};function en(e,t){if(t.opacity<.05)return;let{opacity:n,strokeWidth:r,strokeColor:i,points:a}=t,{r:o,g:s,b:c,a:l}=i;e.save(),e.globalAlpha=n,e.lineWidth=r,e.strokeStyle=`rgba(${o},${s},${c},${l})`,e.lineCap=`round`,e.lineJoin=`round`,Xt(e,a),e.restore()}var tn={HanziWriterRenderer:class{constructor(e,t){this.destroy=Le,this._character=e,this._positioner=t,this._mainCharRenderer=new $t(e),this._outlineCharRenderer=new $t(e),this._highlightCharRenderer=new $t(e)}mount(e){this._target=e}_animationFrame(e){let{width:t,height:n,scale:r,xOffset:i,yOffset:a}=this._positioner,o=this._target.getContext();o.clearRect(0,0,t,n),o.save(),o.translate(i,n-a),o.transform(1,0,0,-1,0,0),o.scale(r,r),e(o),o.restore(),o.draw&&o.draw()}render(e){let{outline:t,main:n,highlight:r}=e.character,{outlineColor:i,strokeColor:a,radicalColor:o,highlightColor:s,drawingColor:c,drawingWidth:l}=e.options;this._animationFrame(u=>{this._outlineCharRenderer.render(u,{opacity:t.opacity,strokes:t.strokes,strokeColor:i}),this._mainCharRenderer.render(u,{opacity:n.opacity,strokes:n.strokes,strokeColor:a,radicalColor:o}),this._highlightCharRenderer.render(u,{opacity:r.opacity,strokes:r.strokes,strokeColor:s});let d=e.userStrokes||{};for(let e in d){let t=d[e];t&&en(u,{strokeWidth:l,strokeColor:c,...t})}})}},createRenderTarget:class e extends Jt{constructor(e){super(e)}static init(t,n=`100%`,r=`100%`){let i=typeof t==`string`?document.getElementById(t):t;if(!i)throw Error(`HanziWriter target element not found: ${t}`);let a=i.nodeName.toUpperCase(),o=(()=>{if(a===`CANVAS`)return i;let e=document.createElement(`canvas`);return i.appendChild(e),e})();return o.setAttribute(`width`,n),o.setAttribute(`height`,r),new e(o)}getContext(){return this.node.getContext(`2d`)}}.init},nn=`2.0.1`,rn=e=>`https://cdn.jsdelivr.net/npm/hanzi-writer-data@${nn}/${e}.json`,an={charDataLoader:(e,t,n)=>{let r=new XMLHttpRequest;r.overrideMimeType&&r.overrideMimeType(`application/json`),r.open(`GET`,rn(e),!0),r.onerror=e=>{n(r,e)},r.onreadystatechange=()=>{r.readyState===4&&(r.status===200?t(JSON.parse(r.responseText)):r.status!==0&&n&&n(r))},r.send(null)},onLoadCharDataError:null,onLoadCharDataSuccess:null,showOutline:!0,showCharacter:!0,renderer:`svg`,width:0,height:0,padding:20,strokeAnimationSpeed:1,strokeFadeDuration:400,strokeHighlightDuration:200,strokeHighlightSpeed:2,delayBetweenStrokes:1e3,delayBetweenLoops:2e3,strokeColor:`#555`,radicalColor:null,highlightColor:`#AAF`,outlineColor:`#DDD`,drawingColor:`#333`,leniency:1,showHintAfterMisses:3,highlightOnComplete:!0,highlightCompleteColor:null,markStrokeCorrectAfterMisses:!1,acceptBackwardsStrokes:!1,quizStartStrokeNum:0,averageDistanceThreshold:350,drawingFadeDuration:300,drawingWidth:4,strokeWidth:2,outlineWidth:2,rendererOverride:{}},on=class{constructor(e){this._loadCounter=0,this._isLoading=!1,this.loadingFailed=!1,this._options=e}_debouncedLoad(e,t){let n=e=>{if(t===this._loadCounter){var n;(n=this._resolve)==null||n.call(this,e)}},r=e=>{if(t===this._loadCounter){var n;(n=this._reject)==null||n.call(this,e)}},i=this._options.charDataLoader(e,n,r);i&&(`then`in i?i.then(n).catch(r):n(i))}_setupLoadingPromise(){return new Promise((e,t)=>{this._resolve=e,this._reject=t}).then(e=>{var t,n;return this._isLoading=!1,(t=(n=this._options).onLoadCharDataSuccess)==null||t.call(n,e),e}).catch(e=>{if(this._isLoading=!1,this.loadingFailed=!0,this._options.onLoadCharDataError){this._options.onLoadCharDataError(e);return}if(e instanceof Error)throw e;let t=Error(`Failed to load char data for ${this._loadingChar}`);throw t.reason=e,t})}loadCharData(e){this._loadingChar=e;let t=this._setupLoadingPromise();return this.loadingFailed=!1,this._isLoading=!0,this._loadCounter++,this._debouncedLoad(e,this._loadCounter),t}},sn=class e{constructor(e,t={}){let{HanziWriterRenderer:n,createRenderTarget:r}=t.renderer===`canvas`?tn:Yt,i=t.rendererOverride||{};this._renderer={HanziWriterRenderer:i.HanziWriterRenderer||n,createRenderTarget:i.createRenderTarget||r},this.target=this._renderer.createRenderTarget(e,t.width,t.height),this._options=this._assignOptions(t),this._loadingManager=new on(this._options),this._setupListeners()}static create(t,n,r){let i=new e(t,r);return i.setCharacter(n),i}static loadCharacterData(t,n={}){let r=(()=>{let{_loadingManager:r,_loadingOptions:i}=e;return r?._loadingChar===t&&i===n?r:new on({...an,...n})})();return e._loadingManager=r,e._loadingOptions=n,r.loadCharData(t)}static getScalingTransform(e,t,n=0){let r=new at({width:e,height:t,padding:n});return{x:r.xOffset,y:r.yOffset,scale:r.scale,transform:Ne(`
        translate(${r.xOffset}, ${r.height-r.yOffset})
        scale(${r.scale}, ${-1*r.scale})
      `).replace(/\s+/g,` `)}}showCharacter(e={}){return this._options.showCharacter=!0,this._withData(()=>this._renderState?.run(wt(`main`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}hideCharacter(e={}){return this._options.showCharacter=!1,this._withData(()=>this._renderState?.run(Y(`main`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}animateCharacter(e={}){return this.cancelQuiz(),this._withData(()=>this._renderState?.run(At(`main`,this._character,this._options.strokeFadeDuration,this._options.strokeAnimationSpeed,this._options.delayBetweenStrokes)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}animateStroke(e,t={}){return this.cancelQuiz(),this._withData(()=>this._renderState?.run(Ot(`main`,this._character,De(e,this._character.strokes.length),this._options.strokeAnimationSpeed)).then(e=>{var n;return(n=t.onComplete)==null||n.call(t,e),e}))}highlightStroke(e,t={}){return this._withData(()=>{if(this._character&&this._renderState)return this._renderState.run(Et(Oe(this._character.strokes,e),V(this._options.highlightColor),this._options.strokeHighlightSpeed)).then(e=>{var n;return(n=t.onComplete)==null||n.call(t,e),e})})}async loopCharacterAnimation(){return this.cancelQuiz(),this._withData(()=>this._renderState.run(jt(`main`,this._character,this._options.strokeFadeDuration,this._options.strokeAnimationSpeed,this._options.delayBetweenStrokes,this._options.delayBetweenLoops),{loop:!0}))}pauseAnimation(){return this._withData(()=>this._renderState?.pauseAll())}resumeAnimation(){return this._withData(()=>this._renderState?.resumeAll())}showOutline(e={}){return this._options.showOutline=!0,this._withData(()=>this._renderState?.run(wt(`outline`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}hideOutline(e={}){return this._options.showOutline=!1,this._withData(()=>this._renderState?.run(Y(`outline`,this._character,typeof e.duration==`number`?e.duration:this._options.strokeFadeDuration)).then(t=>{var n;return(n=e.onComplete)==null||n.call(e,t),t}))}updateDimensions({width:e,height:t,padding:n}){if(e!==void 0&&(this._options.width=e),t!==void 0&&(this._options.height=t),n!==void 0&&(this._options.padding=n),this.target.updateDimensions(this._options.width,this._options.height),this._character&&this._renderState&&this._hanziWriterRenderer&&this._positioner){this._hanziWriterRenderer.destroy();let e=this._initAndMountHanziWriterRenderer(this._character);this._renderState.overwriteOnStateChange(t=>e.render(t)),e.render(this._renderState.state),this._quiz&&this._quiz.setPositioner(this._positioner)}}updateColor(e,t,n={}){let r=[],i=V(e===`radicalColor`&&!t?this._options.strokeColor:t);this._options[e]=t;let a=n.duration??this._options.strokeFadeDuration;return r=r.concat(Tt(e,i,a)),e===`radicalColor`&&!t&&(r=r.concat(Tt(e,null,0))),this._withData(()=>this._renderState?.run(r).then(e=>{var t;return(t=n.onComplete)==null||t.call(n,e),e}))}quiz(e={}){return this._withData(async()=>{this._character&&this._renderState&&this._positioner&&(this.cancelQuiz(),this._quiz=new zt(this._character,this._renderState,this._positioner),this._options={...this._options,...e},this._quiz.startQuiz(this._options))})}skipQuizStroke(){this._quiz&&this._quiz.nextStroke()}cancelQuiz(){this._quiz&&=(this._quiz.cancel(),void 0)}setCharacter(e){return this.cancelQuiz(),this._char=e,this._hanziWriterRenderer&&this._hanziWriterRenderer.destroy(),this._renderState&&this._renderState.cancelAll(),this._hanziWriterRenderer=null,this._withDataPromise=this._loadingManager.loadCharData(e).then(t=>{if(!t||this._loadingManager.loadingFailed)return;this._character=tt(e,t),this._renderState=new Re(this._character,this._options,e=>n.render(e));let n=this._initAndMountHanziWriterRenderer(this._character);n.render(this._renderState.state)}),this._withDataPromise}_initAndMountHanziWriterRenderer(e){let{width:t,height:n,padding:r}=this._options;this._positioner=new at({width:t,height:n,padding:r});let i=new this._renderer.HanziWriterRenderer(e,this._positioner);return i.mount(this.target),this._hanziWriterRenderer=i,i}async getCharacterData(){if(!this._char)throw Error(`setCharacter() must be called before calling getCharacterData()`);return await this._withData(()=>this._character)}_assignOptions(e){let t={...an,...e};return e.strokeAnimationDuration&&!e.strokeAnimationSpeed&&(t.strokeAnimationSpeed=500/e.strokeAnimationDuration),e.strokeHighlightDuration&&!e.strokeHighlightSpeed&&(t.strokeHighlightSpeed=500/t.strokeHighlightDuration),e.highlightCompleteColor||(t.highlightCompleteColor=t.highlightColor),this._fillWidthAndHeight(t)}_fillWidthAndHeight(e){let t={...e};if(t.width&&!t.height)t.height=t.width;else if(t.height&&!t.width)t.width=t.height;else if(!t.width&&!t.height){let{width:e,height:n}=this.target.getBoundingClientRect(),r=Math.min(e,n);t.width=r,t.height=r}return t}_withData(e){if(this._loadingManager.loadingFailed)throw Error(`Failed to load character data. Call setCharacter and try again.`);return this._withDataPromise?this._withDataPromise.then(()=>{if(!this._loadingManager.loadingFailed)return e()}):Promise.resolve().then(e)}_setupListeners(){this.target.addPointerStartListener(e=>{this._quiz&&(e.preventDefault(),this._quiz.startUserStroke(e.getPoint()))}),this.target.addPointerMoveListener(e=>{this._quiz&&(e.preventDefault(),this._quiz.continueUserStroke(e.getPoint()))}),this.target.addPointerEndListener(()=>{var e;(e=this._quiz)==null||e.endUserStroke()})}};sn._loadingManager=null,sn._loadingOptions=null;var cn=`./hanzi-data/`,ln={trace:`Mode tebalkan: ikuti bayangan abu-abu, lalu tebalkan setiap goresan dari atas ke bawah.`,test:`Mode uji ingatan: tanpa garis bantuan. Tulis karakter dari ingatan, goresan demi goresan.`};function un(e,t,n){fetch(`${cn}${encodeURIComponent(e)}.json`).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status}`);return e.json()}).then(t).catch(n)}function dn(e){let n=N.some(t=>t.id===e)?e:`semua`,r=n===`semua`?P:P.filter(e=>e.set===n),i=r.find(e=>!C(e.char))??r[0],a=h(),o=Math.round(a/P.length*100),s=[`<a class="chip ${n===`semua`?`is-active`:``}" href="#/tulis" ${n===`semua`?`aria-current="true"`:``}>Semua</a>`,...N.map(e=>`<a class="chip ${n===e.id?`is-active`:``}" href="#/tulis/${e.id}" ${n===e.id?`aria-current="true"`:``}>${E(e.label)}</a>`)].join(``),c=r.map(e=>{let n=C(e.char),r=e.char===i.char;return`<button type="button" class="char-tile ${r?`is-active`:``} ${n?`is-mastered`:``}" data-char="${e.char}" aria-pressed="${r}" aria-label="${E(e.char)}, ${E(e.pinyin)}, ${E(e.meaning)}${n?`, sudah dikuasai`:``}">
        <span class="char-tile-char" lang="ja-JP">${e.char}</span>
        <span class="char-tile-pinyin">${E(e.pinyin)}</span>
        ${n?`<span class="char-tile-check">${t(`check`,11)}</span>`:``}
      </button>`}).join(``);return{title:`Tulis Kana & Kanji`,activeNav:`ulangi`,html:`
    <section class="page-head writing-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Latihan menulis</p>
        <h1>Tulis Kana & Kanji,<br><span class="text-accent head-tail">goresan demi goresan.</span></h1>
        <p class="page-lead">Pilih karakter, lalu tebalkan bayangannya di layar. Pakai jari di ponsel atau tablet, atau mouse di komputer.</p>
      </div>
      <div class="mastery-card panel">
        <span class="mastery-seal">${t(`brush`,24)}</span>
        <div class="mastery-body">
          <p class="eyebrow">Karakter dikuasai</p>
          <p class="mastery-value"><span data-mastery-count>${a}</span> <span>/ ${P.length}</span></p>
          <div class="progress-track progress-thin"><span class="progress-fill" data-mastery-bar style="width:${o}%"></span></div>
        </div>
      </div>
    </section>

    <div class="writing-layout">
      <aside class="char-picker panel" aria-label="Pilih karakter">
        <div class="picker-head">
          <h2>Pilih karakter</h2>
          <span class="soft-count">${r.length} hanzi</span>
        </div>
        <div class="filter-chips" role="group" aria-label="Kelompok hanzi">${s}</div>
        <div class="char-grid" role="group" aria-label="Daftar karakter">${c}</div>
        <p class="picker-tip">${t(`bulb`,16)} <span>Tanda centang berarti kamu sudah pernah menyelesaikan karakter itu.</span></p>
      </aside>

      <section class="writer-panel panel" aria-label="Area latihan menulis">
        <div class="writer-head">
          <div class="writer-ident">
            <div class="writer-char" data-writer-char lang="ja-JP">${i.char}</div>
            <div>
              <div class="writer-pinyin" data-writer-pinyin>${E(i.pinyin)}</div>
              <div class="writer-meaning"><span data-writer-meaning>${E(i.meaning)}</span> · <span data-writer-stroke-label>–</span> coretan</div>
            </div>
          </div>
          <button type="button" class="speak-btn speak-btn-label" data-speak="${i.char}" data-writer-speak aria-label="Dengarkan pelafalan ${i.char}" title="Dengarkan pelafalan">${t(`volume`,18)}<span>Dengar</span></button>
        </div>

        <div class="mode-row">
          <div class="mode-switch" role="group" aria-label="Mode latihan">
            <button type="button" class="mode-btn is-active" data-mode="trace" aria-pressed="true">
              ${t(`hand`,19)}
              <span><strong>Tebalkan</strong><small>Ada panduan garis</small></span>
            </button>
            <button type="button" class="mode-btn" data-mode="test" aria-pressed="false">
              ${t(`eye`,19)}
              <span><strong>Uji ingatan</strong><small>Tanpa garis bantuan</small></span>
            </button>
          </div>
        </div>
        <p class="mode-hint" data-mode-hint>${ln.trace}</p>

        <div class="writer-stage-wrap">
          <div class="writer-stage" data-stage data-mode="trace">
            <div class="mi-grid" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <rect x="0.4" y="0.4" width="99.2" height="99.2" rx="1.2" />
                <line x1="50" y1="0" x2="50" y2="100" class="dash" />
                <line x1="0" y1="50" x2="100" y2="50" class="dash" />
                <line x1="0" y1="0" x2="100" y2="100" class="dash" />
                <line x1="100" y1="0" x2="0" y2="100" class="dash" />
              </svg>
            </div>
            <div id="hanzi-target" class="hanzi-target" role="application" aria-label="Area menulis karakter. Gambar goresan dengan jari, mouse, atau stylus."></div>
            <div class="stage-loading" data-loading>
              <span class="spinner" aria-hidden="true"></span>
              <span>Memuat data goresan…</span>
            </div>
          </div>

          <div class="writer-side">
            <div class="stroke-card">
              <div class="stroke-head">
                <span>Goresan selesai</span>
                <strong><span data-stroke-done>0</span> / <span data-stroke-total>–</span></strong>
              </div>
              <div class="progress-track"><span class="progress-fill" data-stroke-bar style="width:0%"></span></div>
              <div class="writer-metrics">
                <div><span class="metric-label">Kesalahan</span><span class="metric-value" data-mistakes>0</span></div>
                <div><span class="metric-label">Sisa goresan</span><span class="metric-value" data-remaining>–</span></div>
              </div>
              <div class="status-box" data-status-tone="info" aria-live="polite">
                <span class="status-dot" aria-hidden="true"></span>
                <p data-status>Menyiapkan latihan…</p>
              </div>
            </div>

            <div class="writer-actions">
              <button type="button" class="btn btn-primary btn-block" data-action="hint">${t(`bulb`,18)} Tampilkan petunjuk</button>
              <button type="button" class="btn btn-outline btn-block" data-action="animate">${t(`play`,18)} Tonton urutan goresan</button>
              <button type="button" class="btn btn-quiet btn-block" data-action="retry">${t(`refresh`,18)} Ulangi karakter</button>
            </div>

            <div class="tip-card">
              <span class="tip-icon">${t(`sparkles`,18)}</span>
              <div>
                <strong>Tips menulis</strong>
                <p>Goresan ditulis dari atas ke bawah dan dari kiri ke kanan. Perlahan saja, tidak perlu tergesa-gesa.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="success-banner" data-success-banner role="status" aria-live="polite" hidden></div>
      </section>
    </div>`,mount(e){let n=e.querySelector(`#hanzi-target`),a=e.querySelector(`[data-stage]`),o=e.querySelector(`[data-loading]`),s=e.querySelector(`[data-success-banner]`),c=[...e.querySelectorAll(`.mode-btn`)],l=[...e.querySelectorAll(`.char-tile`)],u={hint:e.querySelector(`[data-action="hint"]`),animate:e.querySelector(`[data-action="animate"]`),retry:e.querySelector(`[data-action="retry"]`)},d={char:e.querySelector(`[data-writer-char]`),pinyin:e.querySelector(`[data-writer-pinyin]`),meaning:e.querySelector(`[data-writer-meaning]`),strokeLabel:e.querySelector(`[data-writer-stroke-label]`),speak:e.querySelector(`[data-writer-speak]`),done:e.querySelector(`[data-stroke-done]`),total:e.querySelector(`[data-stroke-total]`),bar:e.querySelector(`[data-stroke-bar]`),mistakes:e.querySelector(`[data-mistakes]`),remaining:e.querySelector(`[data-remaining]`),statusBox:e.querySelector(`.status-box`),status:e.querySelector(`[data-status]`),modeHint:e.querySelector(`[data-mode-hint]`),masteryCount:e.querySelector(`[data-mastery-count]`),masteryBar:e.querySelector(`[data-mastery-bar]`)},f=i,p=`trace`,m=null,g=0,_=0,v=0,y=0,b=!1,x=!1,S=!1,C=new Set,w=(e,t)=>{let n=window.setTimeout(()=>{C.delete(n),e()},t);return C.add(n),n},T=()=>{for(let e of C)window.clearTimeout(e);C.clear()},E=(e,t=`info`)=>{d.status.textContent=e,d.statusBox.dataset.statusTone=t},D=()=>{let e=!!m&&_>0&&!x;u.animate.disabled=!e,u.retry.disabled=!e,u.hint.disabled=!e||b;for(let t of c)t.disabled=!e},O=()=>{for(let e of c){let t=e.dataset.mode===p;e.classList.toggle(`is-active`,t),e.setAttribute(`aria-pressed`,String(t))}a.dataset.mode=p,d.modeHint.textContent=ln[p]},k=()=>{d.total.textContent=_||`–`,d.strokeLabel.textContent=_||`–`,d.done.textContent=`0`,d.bar.style.width=`0%`,d.mistakes.textContent=`0`,d.remaining.textContent=_||`–`},A=()=>{d.done.textContent=String(v),d.bar.style.width=_?`${v/_*100}%`:`0%`,d.mistakes.textContent=String(y),d.remaining.textContent=String(Math.max(0,_-v))},j=e=>{d.char.textContent=e.char,d.pinyin.textContent=e.pinyin,d.meaning.textContent=e.meaning,d.speak.dataset.speak=e.char,d.speak.setAttribute(`aria-label`,`Dengarkan pelafalan ${e.char}`);for(let t of l){let n=t.dataset.char===e.char;t.classList.toggle(`is-active`,n),t.setAttribute(`aria-pressed`,String(n))}},te=e=>{let n=h(),r=l.find(t=>t.dataset.char===e.char);r&&(r.classList.add(`is-mastered`),r.querySelector(`.char-tile-check`)||r.insertAdjacentHTML(`beforeend`,`<span class="char-tile-check">${t(`check`,11)}</span>`),r.setAttribute(`aria-label`,`${e.char}, ${e.pinyin}, ${e.meaning}, sudah dikuasai`),d.masteryCount.textContent=String(n),d.masteryBar.style.width=`${Math.round(n/P.length*100)}%`)},M=e=>{let t=l.find(t=>t.dataset.char===e.char),n=t?.closest(`.char-grid`);if(t&&n&&n.scrollWidth>n.clientWidth+4){let e=t.offsetLeft-n.clientWidth/2+t.offsetWidth/2;n.scrollTo({left:Math.max(0,e),behavior:`smooth`})}},N=()=>{s.hidden=!0,s.innerHTML=``},ne=()=>{m&&(m.cancelQuiz(),m.hideCharacter({duration:0}),p===`trace`?m.showOutline({duration:0}):m.hideOutline({duration:0}))},re=(e,n)=>{let i=r.findIndex(e=>e.char===f.char),a=r[(i+1)%r.length],o=a.char===f.char,c=e?` +10 XP untukmu!`:``,l=n===0?`Tanpa kesalahan.${c}`:`${n} koreksi, dan kamu tetap berhasil.${c}`;s.hidden=!1,s.innerHTML=`
          <span class="success-icon">${t(`check`,22)}</span>
          <div class="success-copy">
            <strong>${e?`Hebat! ${f.char} baru saja kamu kuasai.`:`Mantap! ${f.char} berhasil ditulis lagi.`}</strong>
            <p>${l}</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-action="next-char">
            ${o?`Ulangi karakter`:`Lanjut ke ${a.char}`} ${t(`arrowRight`,16)}
          </button>`,w(()=>{s.scrollIntoView({block:`nearest`})},240)},ie=e=>{v=e.strokeNum+1,y=e.totalMistakes,A(),a.classList.remove(`is-shaking`),E(`Tepat! Lanjut ke goresan berikutnya.`,`good`)},ae=e=>{y=e.totalMistakes,A(),a.classList.remove(`is-shaking`),a.offsetWidth,a.classList.add(`is-shaking`),w(()=>a.classList.remove(`is-shaking`),420),e.mistakesOnStroke>=2?E(`Perhatikan goresan yang berkedip, lalu coba lagi.`,`warn`):E(p===`trace`?`Belum tepat. Ikuti bayangan dan arah goresan, lalu coba lagi.`:`Belum tepat. Ingat arah goresan, lalu coba lagi.`,`warn`)},oe=e=>{if(b)return;b=!0,v=_,y=e.totalMistakes,A(),a.classList.add(`is-complete`);let t=ee(f.char);te(f),E(`Selesai! Karakter berhasil ditulis dengan benar.`,`good`),re(t,e.totalMistakes),D()},F=e=>{if(!m||_===0)return;let t=g;T(),p=e,O(),m.cancelQuiz(),x=!1,b=!1,v=0,y=0,N(),a.classList.remove(`is-complete`,`is-shaking`),k(),D(),m.hideCharacter({duration:0}),e===`trace`?m.showOutline({duration:0}):m.hideOutline({duration:0}),E(e===`trace`?`Tebalkan goresan pertama.`:`Tulis goresan pertama dari ingatan.`,`info`),w(()=>{t!==g||S||!m||x||m.quiz({leniency:e===`trace`?1.35:1.15,showHintAfterMisses:2,markStrokeCorrectAfterMisses:4,highlightOnComplete:!0,onCorrectStroke:e=>{t!==g||S||ie(e)},onMistake:e=>{t!==g||S||ae(e)},onComplete:e=>{t!==g||S||oe(e)}})},40)},se=()=>{if(!m||_===0||x)return;let e=g;T(),m.cancelQuiz(),x=!0,b=!1,v=0,y=0,N(),a.classList.remove(`is-complete`,`is-shaking`),k(),D(),E(`Perhatikan urutan goresan, lalu tirukan.`,`info`),ne(),m.animateCharacter({onComplete:()=>{e!==g||S||(x=!1,F(p))}})},I=e=>{g+=1;let t=g;T(),m&&=(m.cancelQuiz(),null),f=e,_=0,v=0,y=0,b=!1,x=!1,n.innerHTML=``,N(),a.classList.remove(`is-complete`,`is-shaking`),o.hidden=!1,o.innerHTML=`<span class="spinner" aria-hidden="true"></span><span>Memuat data goresan…</span>`,j(e),k(),E(`Memuat data goresan…`,`info`),D(),m=sn.create(n,e.char,{width:360,height:360,padding:22,showCharacter:!1,showOutline:p===`trace`,strokeColor:`#1f2a2a`,outlineColor:`#d9ccb8`,drawingColor:`#c8442e`,highlightColor:`#e0a13a`,drawingWidth:8,strokeAnimationSpeed:1.1,strokeHighlightSpeed:1.6,delayBetweenStrokes:420,charDataLoader:un,onLoadCharDataSuccess:e=>{t!==g||S||(_=e.strokes.length,o.hidden=!0,k(),D(),F(p))},onLoadCharDataError:()=>{t!==g||S||(_=0,o.hidden=!1,o.innerHTML=`<span>Data goresan gagal dimuat.</span><button type="button" class="link-btn" data-action="retry-load">Coba lagi</button>`,E(`Data goresan gagal dimuat. Periksa koneksi lalu coba lagi.`,`error`),D())}})},L=e=>{e&&!S&&(I(e),M(e))},ce=e=>{if(e===`hint`){if(!m||_===0||b||x)return;m.highlightStroke(v),E(`Perhatikan goresan yang berkedip, lalu tebalkan.`,`info`)}else if(e===`animate`)se();else if(e===`retry`){if(!m||_===0)return;T(),F(p)}else if(e===`next-char`){let e=r.findIndex(e=>e.char===f.char);L(r[(e+1)%r.length])}else e===`retry-load`&&I(f)},le=e=>{let t=e.target.closest(`.mode-btn`);if(t){let e=t.dataset.mode;if(e===p&&!b)return;F(e);return}let n=e.target.closest(`.char-tile`);if(n){let e=r.find(e=>e.char===n.dataset.char);e&&(e.char!==f.char||!m)&&L(e);return}let i=e.target.closest(`[data-action]`);i&&ce(i.dataset.action)};return e.addEventListener(`click`,le),O(),I(i),()=>{if(S=!0,g+=1,T(),e.removeEventListener(`click`,le),m){try{m.cancelQuiz()}catch{}m=null}n.innerHTML=``}}}}var $=10,fn=2,pn=[`A`,`B`,`C`,`D`],mn={meaning:{eyebrow:`Arti kata`,prompt:`Apa arti kata ini?`},pinyin:{eyebrow:`Pelafalan`,prompt:`Bagaimana cara membaca kata ini?`},hanzi:{eyebrow:`Bentuk karakter`,prompt:`Karakter mana yang sesuai dengan arti ini?`}};function hn(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function gn(e,t){let n=new Set,r=[];for(let i of e){let e=String(i[t]).toLowerCase();n.has(e)||(n.add(e),r.push(i[t]))}return r}function _n(){let e=new Set,t=[];for(let n of hn(oe))e.has(n.hanzi)||(e.add(n.hanzi),t.push(n));let n=t.slice(0,$),r=hn(n.map((e,t)=>[`meaning`,`pinyin`,`hanzi`][t%3]));return n.map((e,n)=>{let i=r[n],a=i,o=e[a],s=hn([o,...hn(gn(t,a).filter(e=>String(e).toLowerCase()!==String(o).toLowerCase())).slice(0,3)]).map(e=>({text:e,correct:e===o}));return{word:e,type:i,...mn[i],options:s}})}function vn(){return{title:`Kuis Kilat`,activeNav:`ulangi`,html:`
    <section class="page-head quiz-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Kuis kilat</p>
        <h1>Uji ingatan,<br><span class="text-accent">tanpa tekanan.</span></h1>
        <p class="page-lead">Sepuluh soal acak tentang arti, romaji, dan bentuk karakter. Tidak ada batas waktu, jadi nikmati prosesnya.</p>
      </div>
      <div class="quiz-stats panel">
        <div class="quiz-stat">
          <span class="stat-icon accent-gold">${t(`trophy`,20)}</span>
          <div><span class="stat-label">Skor terbaik</span><strong data-quiz-best>${u().quizBest} / ${$}</strong></div>
        </div>
        <div class="quiz-stat">
          <span class="stat-icon accent-jade">${t(`refresh`,20)}</span>
          <div><span class="stat-label">Sudah dicoba</span><strong><span data-quiz-attempts>${u().quizAttempts}</span> kali</strong></div>
        </div>
      </div>
    </section>
    <div data-quiz></div>`,mount(e){let n=e.querySelector(`[data-quiz]`),r=[],i=0,a=0,o=!1,s=null,c=()=>{let t=u(),n=e.querySelector(`[data-quiz-best]`),r=e.querySelector(`[data-quiz-attempts]`);n&&(n.textContent=`${t.quizBest} / ${$}`),r&&(r.textContent=String(t.quizAttempts))},l=()=>{let e=u();n.innerHTML=`
          <div class="quiz-intro panel reveal">
            <div class="quiz-intro-art" aria-hidden="true">
              <span class="quiz-art-circle"></span>
              <span class="quiz-art-char" lang="ja-JP">问</span>
              <span class="quiz-art-chip chip-a">nǐ hǎo</span>
              <span class="quiz-art-chip chip-b" lang="ja-JP">谢谢</span>
              <span class="quiz-art-spark">✦</span>
            </div>
            <div class="quiz-intro-copy">
              <p class="eyebrow">Siap? Santai saja</p>
              <h2>Seberapa kuat ingatanmu?</h2>
              <p>Sepuluh soal acak dari seluruh kosakata. Kamu akan menebak arti, membaca romaji, dan mengenali bentuk karakter.</p>
              <ul class="quiz-facts">
                <li>${t(`check`,15)} ${$} soal pilihan ganda</li>
                <li>${t(`star`,15)} +${fn} XP untuk setiap jawaban benar</li>
                <li>${t(`trophy`,15)} Skor terbaik saat ini: <strong>${e.quizBest} / ${$}</strong></li>
              </ul>
              <button type="button" class="btn btn-primary btn-lg" data-quiz-action="start">Mulai kuis ${t(`arrowRight`,18)}</button>
            </div>
          </div>`},d=()=>{let e=r[i],{word:c,type:l}=e,u=i===r.length-1,d=o&&s===e.options.findIndex(e=>e.correct),f=l===`hanzi`?`is-hanzi`:l===`pinyin`?`is-pinyin`:``,p=e.options.map((e,n)=>{let r=``,i=``;return o&&(e.correct?(r=`is-correct`,i=t(`check`,18)):n===s?(r=`is-wrong`,i=t(`close`,18)):r=`is-dimmed`),`
              <button type="button" class="quiz-option ${f} ${r}" data-quiz-action="answer" data-index="${n}" ${o?`disabled`:``}>
                <span class="option-key">${pn[n]}</span>
                <span class="option-text" ${l===`hanzi`?`lang="ja-JP"`:``}>${E(e.text)}</span>
                <span class="option-mark">${i}</span>
              </button>`}).join(``),m=l===`hanzi`?`<div class="quiz-quote">“${E(c.meaning)}”</div>`:`<div class="quiz-hanzi ${c.hanzi.length>2?`is-long`:``}" lang="ja-JP">${E(c.hanzi)}</div>`,h=o?`
            <div class="feedback-card ${d?`is-correct`:`is-wrong`}" role="status">
              <span class="feedback-icon">${t(d?`check`:`close`,20)}</span>
              <div class="feedback-copy">
                <strong>${d?`Tepat sekali!`:`Belum tepat.`}</strong>
                <p><span lang="ja-JP">${E(c.hanzi)}</span> <em>(${E(c.pinyin)})</em> berarti “${E(c.meaning)}”.</p>
                <p class="feedback-example"><span lang="ja-JP">${E(c.example)}</span> — ${E(c.exampleMeaning)}</p>
              </div>
              ${A(c.hanzi)}
              <button type="button" class="btn btn-primary" data-quiz-action="next">
                ${u?`Lihat hasil`:`Soal berikutnya`} ${t(`arrowRight`,16)}
              </button>
            </div>`:``;n.innerHTML=`
          <section class="quiz-card panel" aria-labelledby="quiz-question">
            <div class="quiz-top">
              <span class="quiz-counter">Soal <strong>${i+1}</strong> dari ${r.length}</span>
              <span class="quiz-score">${t(`star`,15)} <span>${a} benar</span></span>
            </div>
            <div class="progress-track progress-thin"><span class="progress-fill" style="width:${i/r.length*100}%"></span></div>

            <div class="quiz-prompt">
              <p class="eyebrow">${e.eyebrow}</p>
              <h2 id="quiz-question">${E(e.prompt)}</h2>
              ${m}
              ${l===`hanzi`?`<p class="quiz-helper">Pilih hanzi yang tepat.</p>`:`<p class="quiz-helper">Pilih satu jawaban yang paling tepat.</p>`}
            </div>

            <div class="quiz-options" role="group" aria-label="Pilihan jawaban">${p}</div>
            ${h}
          </section>`},f=()=>{r=_n(),i=0,a=0,o=!1,s=null,d()},p=e=>{if(o)return;let t=r[i];o=!0,s=e,t.options[e]?.correct&&(a+=1),d(),n.querySelector(`[data-quiz-action="next"]`)?.focus({preventScroll:!0})},m=()=>{let{isNewBest:e}=w(a,$),i=u();c();let o=Math.round(a/r.length*100),s=`Tidak apa-apa, coba lagi!`,l=`Tidak masalah. Baca ulang kosakata dan pinyin di halaman Materi, lalu coba kuis lagi.`;o===100?(s=`Sempurna!`,l=`Semua jawaban benar. Kosakata dan pinyinmu sudah makin kuat.`):o>=80?(s=`Luar biasa!`,l=`Hampir sempurna! Pelajari lagi soal yang tadi keliru, lalu coba lagi.`):o>=60&&(s=`Kerja bagus!`,l=`Dasarnya sudah kuat. Baca ulang beberapa kosakata, lalu ulangi kuis.`),n.innerHTML=`
          <section class="quiz-result panel reveal" aria-labelledby="result-title">
            <div class="result-ring" style="--value:${o*3.6}deg" role="img" aria-label="Skor ${a} dari ${r.length}">
              <div class="ring-inner"><strong>${a}</strong><span>/ ${r.length}</span></div>
            </div>
            <div class="result-copy">
              <p class="eyebrow">Kuis selesai</p>
              <h2 id="result-title">${s}</h2>
              <p>${l}</p>
              <div class="result-badges">
                <span class="badge-xp">${t(`star`,15)} +${a*fn} XP</span>
                ${e?`<span class="badge-new">${t(`trophy`,15)} Rekor baru!</span>`:``}
                <span>Skor terbaik ${i.quizBest} / ${r.length}</span>
              </div>
              <div class="result-actions">
                <button type="button" class="btn btn-primary" data-quiz-action="restart">${t(`refresh`,18)} Ulangi kuis</button>
                <a class="btn btn-outline" href="#/materi">Kembali ke materi</a>
              </div>
            </div>
          </section>`},h=e=>{let t=e.target.closest(`[data-quiz-action]`);if(!t)return;let n=t.dataset.quizAction;if(n===`start`||n===`restart`)f();else if(n===`answer`)p(Number(t.dataset.index));else if(n===`next`){if(!o)return;i===r.length-1?m():(i+=1,o=!1,s=null,d())}};return n.addEventListener(`click`,h),l(),()=>n.removeEventListener(`click`,h)}}}function yn({href:e,iconName:n,accent:r,title:i,desc:a,meta:o,cta:s}){return`
    <a class="review-card accent-${r}" href="${e}">
      <span class="icon-badge accent-${r}">${t(n,24)}</span>
      <div class="review-card-copy">
        <h2>${E(i)}</h2>
        <p>${E(a)}</p>
        <span class="review-card-meta">${o}</span>
      </div>
      <span class="review-card-cta">${E(s)} ${t(`arrowRight`,16)}</span>
    </a>`}function bn(){let e=u(),n=m(),r=h(),i=M.filter(e=>_(e.id)),a=i.length?`<ul class="repeat-list">
        ${i.map(e=>`
          <li>
            <a class="repeat-item" href="#/materi/${e.id}">
              <span class="repeat-number">${e.number}</span>
              <span class="repeat-copy">
                <strong>${E(e.title)}</strong>
                <small>${e.vocab.length} kosakata · ${e.duration} menit</small>
              </span>
              ${t(`refresh`,16)}
            </a>
          </li>`).join(``)}
      </ul>`:`<p class="review-empty">${t(`bulb`,16)} Selesaikan satu pelajaran dulu, lalu pelajaran itu muncul di sini untuk diulang.</p>`;return{title:`Ulangi`,activeNav:`ulangi`,html:`
    <section class="page-head">
      <div class="page-head-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span> Ulangi</p>
        <h1>Ulangi yang sudah<br><span class="text-accent">kamu pelajari.</span></h1>
        <p class="page-lead">Ingatan menguat saat diulang. Pilih latihan singkat di bawah ini, tidak perlu waktu lama.</p>
      </div>
      <div class="review-stats panel">
        <div class="review-stat"><span>Runtunan</span><strong>${p()} hari</strong></div>
        <div class="review-stat"><span>Total XP</span><strong>${g()} XP</strong></div>
        <div class="review-stat"><span>Pelajaran selesai</span><strong>${n} / ${M.length}</strong></div>
      </div>
    </section>

    <section class="review-grid" aria-label="Pilihan latihan ulangan">
      ${yn({href:`#/kuis`,iconName:`quiz`,accent:`gold`,title:`Kuis kilat`,desc:`Sepuluh soal acak tentang arti, romaji, dan bentuk karakter.`,meta:`Skor terbaik ${e.quizBest} · ${e.quizAttempts} kali dicoba`,cta:`Mulai kuis`})}
      ${yn({href:`#/tulis`,iconName:`brush`,accent:`jade`,title:`Latihan menulis`,desc:`Tebalkan goresan karakter di layar sentuh, lalu uji dari ingatan.`,meta:`${r} dari ${P.length} karakter dikuasai`,cta:`Buka latihan`})}
      ${yn({href:`#/cerita`,iconName:`chat`,accent:`red`,title:`Baca cerita`,desc:`Dialog pendek yang memakai kosakata dari pelajaranmu.`,meta:`4 cerita pendek`,cta:`Baca cerita`})}
    </section>

    <section class="panel review-repeat reveal" aria-labelledby="repeat-heading">
      <div class="section-head">
        <div>
          <p class="eyebrow">Ulang pelajaran</p>
          <h2 id="repeat-heading">Buka lagi bab yang sudah selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Jalur belajar ${t(`arrowRight`,16)}</a>
      </div>
      ${a}
    </section>
  `}}function xn(){return{title:`Cerita`,activeNav:`cerita`,html:`
      <section class="page-head">
        <div class="page-head-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Cerita</p>
          <h1>Baca dialog<br><span class="text-accent">dengan kata yang kamu tahu.</span></h1>
          <p class="page-lead">Setiap cerita hanya memakai kosakata dari bab yang sudah kamu pelajari. Tekan ikon suara untuk mendengar tiap baris.</p>
        </div>
      </section>
      <section class="story-grid" aria-label="Daftar cerita">${I.map(e=>`
      <a class="story-card accent-${e.accent} reveal" href="#/cerita/${e.id}">
        <span class="story-char" lang="ja-JP" aria-hidden="true">${e.char}</span>
        <div class="story-card-copy">
          <span class="story-level">${E(e.level)}</span>
          <h2>${E(e.title)}</h2>
          <p>${E(e.subtitle)}</p>
          <span class="story-card-meta">${e.lines.length} baris dialog</span>
        </div>
        <span class="story-card-arrow">${t(`arrowRight`,18)}</span>
      </a>`).join(``)}</section>
    `}}function Sn(e){let n=L(e);if(!n)return{title:`Cerita tidak ditemukan`,activeNav:`cerita`,html:`
        <section class="empty-state panel">
          <span class="empty-icon">${t(`chat`,34)}</span>
          <p class="eyebrow">Halaman tidak ditemukan</p>
          <h1>Cerita ini tidak tersedia.</h1>
          <p>Kembali ke daftar cerita untuk memilih dialog lain.</p>
          <a class="btn btn-primary" href="#/cerita">${t(`arrowLeft`,18)} Kembali ke cerita</a>
        </section>`};let r=n.lines.map((e,t)=>`
      <li class="story-line ${t%2==0?`is-left`:`is-right`}">
        <span class="story-speaker">${E(e.speaker)}</span>
        <div class="story-bubble">
          <p class="story-hanzi" lang="ja-JP">${E(e.hanzi)}</p>
          <p class="story-pinyin">${E(e.pinyin)}</p>
          <p class="story-meaning">${E(e.meaning)}</p>
        </div>
        ${A(e.hanzi)}
      </li>`).join(``);return{title:n.title,activeNav:`cerita`,html:`
      <div class="story-page">
        <a class="back-link" href="#/cerita">${t(`arrowLeft`,18)} Semua cerita</a>
        <section class="story-hero accent-${n.accent}">
          <div>
            <p class="eyebrow">${E(n.level)} · Dialog</p>
            <h1>${E(n.title)}</h1>
            <p class="story-hero-lead">${E(n.subtitle)}</p>
          </div>
          <span class="story-hero-char" lang="ja-JP" aria-hidden="true">${n.char}</span>
        </section>
        <ol class="story-lines">${r}</ol>
        <div class="story-foot">
          <a class="btn btn-outline" href="#/cerita">${t(`arrowLeft`,16)} Cerita lain</a>
          <a class="btn btn-primary" href="#/ulangi">${t(`quiz`,16)} Uji dengan kuis</a>
        </div>
      </div>
    `}}function Cn(){let e=u(),n=m(),r=h(),i=Math.round(n/M.length*100),a=[{href:`#/belajar`,iconName:`map`,label:`Jalur belajar`,note:`${n} dari ${M.length} pelajaran`},{href:`#/materi`,iconName:`book`,label:`Semua materi`,note:`${M.length} pelajaran`},{href:`#/tulis`,iconName:`brush`,label:`Latihan menulis`,note:`${r} dari ${P.length} karakter`},{href:`#/kuis`,iconName:`quiz`,label:`Kuis kilat`,note:`Skor terbaik ${e.quizBest}`},{href:`#/cerita`,iconName:`chat`,label:`Cerita`,note:`${I.length} dialog pendek`}];return{title:`Profil`,activeNav:`profil`,html:`
    <section class="profile-head">
      <div class="profile-avatar" aria-hidden="true">汉</div>
      <div class="profile-copy">
        <p class="eyebrow">Profil</p>
        <h1>Pelajar Jepang</h1>
        <p class="page-lead">Progresmu tersimpan di perangkat ini. Tidak ada akun dan tidak ada data yang dikirim ke server.</p>
      </div>
    </section>

    <section class="profile-stats" aria-label="Ringkasan progres">
      <div class="profile-stat"><span class="stat-icon accent-gold">${t(`star`,20)}</span><strong>${g()}</strong><span>XP</span></div>
      <div class="profile-stat"><span class="stat-icon accent-red">${t(`flame`,20)}</span><strong>${p()}</strong><span>hari runtunan</span></div>
      <div class="profile-stat"><span class="stat-icon accent-jade">${t(`book`,20)}</span><strong>${n}</strong><span>pelajaran selesai</span></div>
      <div class="profile-stat"><span class="stat-icon accent-plum">${t(`brush`,20)}</span><strong>${r}</strong><span>karakter dikuasai</span></div>
    </section>

    <section class="panel profile-progress">
      <div class="section-head">
        <div>
          <p class="eyebrow">Jalur belajar</p>
          <h2>${i}% selesai</h2>
        </div>
        <a class="text-link" href="#/belajar">Lanjutkan ${t(`arrowRight`,16)}</a>
      </div>
      <div class="progress-track"><span class="progress-fill" style="width:${i}%"></span></div>
    </section>

    <section class="panel profile-menu" aria-label="Menu profil">
      ${a.map(e=>`
        <a class="profile-row" href="${e.href}">
          <span class="profile-row-icon">${t(e.iconName,18)}</span>
          <span class="profile-row-copy"><strong>${e.label}</strong><small>${e.note}</small></span>
          ${t(`arrowRight`,16)}
        </a>`).join(``)}
      <button type="button" class="profile-row is-danger" data-action="reset-progress">
        <span class="profile-row-icon">${t(`refresh`,18)}</span>
        <span class="profile-row-copy"><strong>Atur ulang progres</strong><small>Hapus semua tanda selesai, XP, dan runtunan</small></span>
        ${t(`arrowRight`,16)}
      </button>
    </section>
  `}}var wn=document.getElementById(`app`),Tn=[{id:`belajar`,label:`Belajar`,href:`#/belajar`,icon:`map`},{id:`ulangi`,label:`Ulangi`,href:`#/ulangi`,icon:`refresh`},{id:`cerita`,label:`Cerita`,href:`#/cerita`,icon:`chat`},{id:`profil`,label:`Profil`,href:`#/profil`,icon:`user`}],En=`belajar`,Dn=null,On=null;function kn(){let e=p(),n=g();return`
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" href="#/belajar" aria-label="Jepang Dasar, kembali ke jalur belajar">
          <span class="brand-seal" aria-hidden="true">あ</span>
          <span class="brand-text">
            <span class="brand-name">Jepang Dasar</span>
            <span class="brand-sub">Jepang untuk pemula</span>
          </span>
        </a>
        <div class="header-tools">
          <span class="xp-pill" title="Total pengalaman belajar">${t(`star`,15)}<span>${n} XP</span></span>
          <span class="streak-pill" title="Runtunan hari belajar">${t(`flame`,16)}<span>${e} hari</span></span>
        </div>
      </div>
    </header>`}function An(){return`<nav class="tab-bar" aria-label="Menu utama">${Tn.map(e=>{let n=e.id===En;return`<a class="tab-item ${n?`is-active`:``}" href="${e.href}" ${n?`aria-current="page"`:``}>
      <span class="tab-icon">${t(e.icon,22)}</span>
      <span class="tab-label">${e.label}</span>
    </a>`}).join(``)}</nav>`}function jn(){return`
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-brand-block">
          <a class="footer-brand" href="#/belajar"><span class="brand-seal brand-seal-sm" aria-hidden="true">あ</span><span>Jepang Dasar</span></a>
          <p>Belajar Jepang sedikit demi sedikit. Progres tersimpan di perangkat ini.</p>
        </div>
        <div class="footer-links">
          <a href="#/belajar">Belajar</a>
          <a href="#/ulangi">Ulangi</a>
          <a href="#/cerita">Cerita</a>
          <a href="#/profil">Profil</a>
          <button type="button" class="link-btn" data-action="reset-progress">Atur ulang progres</button>
        </div>
      </div>
    </footer>`}function Mn(){let e=window.location.hash.replace(/^#\/?/,``).trim().split(`?`)[0].split(`/`).filter(Boolean).map(e=>{try{return decodeURIComponent(e)}catch{return e}});return e.length===0||e[0]===`beranda`||e[0]===`belajar`?{name:`path`}:e[0]===`materi`?e[1]?{name:`lesson`,id:e[1]}:{name:`lessons`}:e[0]===`tulis`?{name:`writing`,setId:e[1]??`semua`}:e[0]===`ulangi`?{name:`review`}:e[0]===`kuis`?{name:`quiz`}:e[0]===`cerita`?e[1]?{name:`story`,id:e[1]}:{name:`stories`}:e[0]===`profil`?{name:`profile`}:{name:`notFound`}}function Nn(e){switch(e.name){case`path`:return fe();case`lessons`:return _e();case`lesson`:return Se(e.id);case`writing`:return dn(e.setId);case`review`:return bn();case`quiz`:return vn();case`stories`:return xn();case`story`:return Sn(e.id);case`profile`:return Cn();default:return Ce()}}function Pn(){if(Dn){try{Dn()}catch{}Dn=null}let e=Nn(Mn());En=e.activeNav,document.title=`${e.title} · Jepang Dasar`,wn.innerHTML=`
    <div id="site-header-slot">${kn()}</div>
    <main id="konten" class="page" tabindex="-1">${e.html}</main>
    ${jn()}
    ${An()}
    <div id="dialog-root"></div>
    <div id="toast-region" class="toast-region" aria-live="polite" aria-atomic="true"></div>`,window.scrollTo(0,0);let t=typeof e.mount==`function`?e.mount(wn):null;Dn=typeof t==`function`?t:null,wn.querySelector(`#konten`)?.focus({preventScroll:!0}),On&&=(j(On.message,On.tone),null)}function Fn(){let e=document.getElementById(`site-header-slot`);e&&(e.innerHTML=kn())}async function In(){let e=u();if(!await te({title:`Atur ulang progres?`,message:e.completedLessons.length>0||e.masteredHanzi.length>0||e.quizAttempts>0?`Semua tanda selesai, tanda latihan bicara, tanda Pit stop, hanzi yang dikuasai, skor kuis, XP, dan runtunan hari akan dihapus dari perangkat ini.`:`Belum ada progres yang tersimpan. Dialog ini bisa ditutup dengan aman.`,confirmText:`Ya, atur ulang`,cancelText:`Batal`,danger:!0}))return;T(),On={message:`Progres sudah diatur ulang. Mulai lagi dari awal, yuk!`,tone:`success`};let t=Mn();t.name===`profile`||t.name===`path`?Pn():window.location.hash=`#/belajar`}document.addEventListener(`click`,e=>{if(e.target.closest(`[data-skip]`)){e.preventDefault(),wn.querySelector(`#konten`)?.focus();return}let t=e.target.closest(`[data-speak]`);if(t){if(e.preventDefault(),!k(t.dataset.speak)){j(`Browser ini belum mendukung suara Jepang. Coba Chrome atau Edge.`,`error`);return}t.classList.add(`is-speaking`),window.setTimeout(()=>t.classList.remove(`is-speaking`),1200)}else e.target.closest(`[data-action="reset-progress"]`)&&(e.preventDefault(),In())}),l(Fn),window.addEventListener(`hashchange`,Pn),window.location.hash||window.history.replaceState(null,``,`#/belajar`),Pn();