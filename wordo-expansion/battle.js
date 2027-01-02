/* WORDO Battle — local, deterministic rules; randomized non-adaptive opponent. */
(function installBattle(){
"use strict";
const $=id=>document.getElementById(id);
const mode=$("wordoModeDialog"), chooser=$("wordoModeChooser");
if(!mode||!chooser||$("wordoBattleDialog"))return;
const art="wordo-expansion/battle-emblem.webp";
const KEY="wordoBattleStatsV1", BAG="wordoBattleCategoryBagV1";
const difficulties=[
 {name:"Beginner",min:7,max:12,accuracy:.55,reward:5,color:"#8af6a2"},
 {name:"Normal",min:4,max:9,accuracy:.70,reward:10,color:"#79caff"},
 {name:"Expert",min:3,max:7,accuracy:.85,reward:15,color:"#dca5ff"},
 {name:"Master",min:2,max:5,accuracy:.92,reward:25,color:"#ff8e83"},
 {name:"Legendary",min:1.5,max:4,accuracy:.97,reward:40,color:"#ffda78"}
];
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}};
const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const n=x=>Math.max(0,Number(x)||0);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const random=(a,b)=>a+Math.random()*(b-a);
const sound=()=>{try{playSound(buttonClickSound);}catch{}};
const reduced=()=>document.body.classList.contains("wordo-background-animations-off")||matchMedia("(prefers-reduced-motion: reduce)").matches;
const categoryNames={1:"Animals",2:"Countries",3:"World Wonders",4:"Sports",5:"History",6:"Space & Universe",7:"Emotions & Personality Traits",8:"Ocean Mysteries"};
function categoryPool(){
 return Object.entries(levels).flatMap(([id,level])=>{
  if(!level||!level.answers||!level.letters)return [];
  const letters=[...new Set(Array.from(level.letters))].filter(l=>/^[A-Z]$/.test(l)&&!"XQYJ".includes(l)&&Array.isArray(level.answers[l])&&level.answers[l].some(a=>normalizeAnswer(String(a))[0]===l.toLowerCase()));
  if(letters.length<1)return [];
  const valid=new Map(letters.map(l=>[l,new Set(level.answers[l].map(a=>normalizeAnswer(String(a))).filter(a=>a[0]===l.toLowerCase()))]));
  return [{id,name:categoryNames[id]||level.topic||level.title||"Words",letters,valid}];
 });
}
// A shuffled bag visits every playable category before repeating, including across reloads.
function newCategory(exclude){
 const pool=categoryPool(), ids=pool.map(c=>c.id);
 let state=read(BAG,{remaining:[],last:null});
 let bag=Array.isArray(state.remaining)?[...new Set(state.remaining)].filter(id=>ids.includes(id)):[];
 if(!bag.length)bag=shuffle(ids);
 let index=bag.findIndex(id=>id!==state.last&&id!==exclude);
 if(index<0){const alternatives=pool.filter(c=>c.id!==state.last&&c.id!==exclude);if(alternatives.length){bag=shuffle(ids);index=bag.findIndex(id=>id!==state.last&&id!==exclude);}else index=0;}
 const id=bag.splice(index,1)[0],c=pool.find(c=>c.id===id);
 if(c)save(BAG,{remaining:bag,last:id});
 return c;
}
const card=document.createElement("button");card.id="wordoBattleMode";card.className="ls-mode";card.type="button";card.dataset.noClickSound="true";
card.innerHTML='<span class="ls-art wb-mode-art"><span class="wb-icon-halo"></span><img src="'+art+'" alt="" draggable="false"><span class="wb-icon-orbit"></span><span class="wb-icon-orbit second"></span>'+Array.from({length:12},(_,i)=>'<i class="wb-icon-ember" style="--a:'+i*30+'deg;--delay:-'+i*.16+'s"></i>').join("")+'</span><span class="ls-mode-name">WORDO BATTLE</span><span class="ls-mode-desc">Challenge an AI rival. Same category and letter. 90 seconds. One winner.</span><span class="ls-mode-action">ENTER THE ARENA</span>';
chooser.querySelector(".ls-selector").appendChild(card);
const expeditionArt=$("wordoExpeditionMode")?.querySelector("img");if(expeditionArt){const fallback=()=>{if(!expeditionArt.src.includes("emerald-medallion.webp"))expeditionArt.src="wordo-expansion/emerald-medallion.webp";};expeditionArt.addEventListener("error",fallback);if(expeditionArt.complete&&!expeditionArt.naturalWidth)fallback();}
const sub=chooser.querySelector(".ls-subtitle");if(sub)sub.textContent="Four ways to explore the world of words.";
card.addEventListener("pointermove",e=>{if(e.pointerType==="touch"||reduced())return;const r=card.getBoundingClientRect();card.style.setProperty("--rx",((e.clientY-r.top)/r.height-.5)*-13+"deg");card.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*13+"deg");});
card.addEventListener("pointerleave",()=>{card.style.setProperty("--rx","0deg");card.style.setProperty("--ry","0deg");});

const dialog=document.createElement("dialog");dialog.id="wordoBattleDialog";dialog.setAttribute("aria-label","WORDO Battle");
dialog.innerHTML='<div class="wb-backdrop" aria-hidden="true"><div class="wb-orange"></div><div class="wb-rays"></div>'+Array.from({length:matchMedia("(max-width:767px)").matches?9:24},(_,i)=>'<i style="--x:'+(i*37.13%100)+'%;--dur:'+(8+i%8)+'s;--delay:-'+i*.83+'s;--size:'+(2+i%4)+'px"></i>').join("")+'</div><header class="wb-header"><div class="wb-brand"><span>◆</span> WORDO</div><div class="wb-tools"><span id="wbBalance">💎 '+diamonds+'</span><button type="button" data-wb="music" id="wbMusic">♫ MUSIC ON</button><button type="button" data-wb="exit" id="wbExit">← MODES</button></div></header><main class="wb-main"><section id="wbReady" class="wb-pane"><img class="wb-crest" src="'+art+'" alt=""><h1>WORDO BATTLE</h1><p class="wb-tag">THE WORD ARENA</p><p class="wb-rules">90 seconds. Both players share one category and letter. Every correct answer earns one point and changes both prompts. Most points wins.</p><h2>Choose your opponent</h2><div class="wb-difficulties" id="wbDifficulties">'+difficulties.map((d,i)=>'<button type="button" class="wb-difficulty" data-difficulty="'+i+'" style="--tier:'+d.color+'" aria-pressed="'+(i===1)+'"><span class="wb-rank-mark">'+["I","II","III","IV","V"][i]+'</span><strong>'+d.name+'</strong><span>Victory +'+d.reward+' 💎</span></button>').join("")+'</div><button type="button" class="wb-primary" data-wb="start">START BATTLE</button><p class="wb-record" id="wbReadyStats"></p></section><section id="wbGame" class="wb-pane" hidden><div class="wb-game-title"><h1>WORDO BATTLE</h1><span id="wbDifficulty"></span></div><div class="wb-scoreboard"><div class="wb-combatant wb-player"><div id="wbPlayerAvatar" class="wb-fighter-avatar">W</div><div><h2 id="wbPlayerName">YOU</h2><strong id="wbPlayerScore">0</strong><small>Correct answers</small></div></div><div class="wb-clock"><small id="wbClockLabel">TIME LEFT</small><strong id="wbTimer" role="timer">1:30</strong><span>VS</span></div><div class="wb-combatant wb-ai"><img class="wb-fighter-avatar" src="'+art+'" alt=""><div><h2>AI RIVAL</h2><strong id="wbAiScore">0</strong><small>Correct answers</small></div></div></div><div class="wb-time-track"><span id="wbTimeFill"></span></div><div class="wb-category"><small id="wbCategoryLabel">YOUR CATEGORY</small><h2 id="wbCategory"></h2></div><div id="wbLetters" class="wb-letters" aria-label="Shared letter"></div><form id="wbForm" class="wb-form" autocomplete="off"><label for="wbAnswer">Find a word starting with <b id="wbActiveLetter">A</b></label><div><input id="wbAnswer" placeholder="Type your answer…" maxlength="100" autocomplete="off" spellcheck="false" autocapitalize="off"><button type="submit" class="wb-primary" id="wbSubmit" data-no-click-sound="true">CHECK</button></div></form><p id="wbFeedback" class="wb-feedback" aria-live="polite"></p><div class="wb-ai-progress"><span id="wbAiStatus">AI is thinking…</span><div id="wbAiLetters" aria-label="AI shared letter"></div></div><div class="wb-actions"><button type="button" data-wb="skip" id="wbSkip">SKIP QUESTION →</button><button type="button" data-wb="restart">↻ RESTART</button></div><div id="wbConfirm" class="wb-confirm" hidden><div><h2 id="wbConfirmTitle">Leave this battle?</h2><p>Your timer keeps running. An unfinished battle earns no reward.</p><div class="wb-actions"><button type="button" class="wb-primary" data-wb="keep">KEEP PLAYING</button><button type="button" data-wb="confirm" id="wbConfirmAction">LEAVE BATTLE</button></div></div></div></section><section id="wbResult" class="wb-pane wb-result" hidden><div class="wb-win-sparks" aria-hidden="true"><i style="--angle:0deg;--delay:-0.0s"></i><i style="--angle:30deg;--delay:-0.11s"></i><i style="--angle:60deg;--delay:-0.22s"></i><i style="--angle:90deg;--delay:-0.33s"></i><i style="--angle:120deg;--delay:-0.44s"></i><i style="--angle:150deg;--delay:-0.55s"></i><i style="--angle:180deg;--delay:-0.66s"></i><i style="--angle:210deg;--delay:-0.77s"></i><i style="--angle:240deg;--delay:-0.88s"></i><i style="--angle:270deg;--delay:-0.99s"></i><i style="--angle:300deg;--delay:-1.1s"></i><i style="--angle:330deg;--delay:-1.21s"></i></div><img class="wb-crest" src="'+art+'" alt=""><h1 id="wbResultTitle"></h1><p id="wbResultDetail"></p><div class="wb-final-score"><strong id="wbFinalPlayer">0</strong><span>–</span><strong id="wbFinalAi">0</strong></div><p id="wbResultReward" class="wb-reward"></p><p id="wbResultStats" class="wb-record"></p><div class="wb-actions"><button type="button" class="wb-primary" data-wb="again">PLAY AGAIN</button><button type="button" data-wb="ready">CHANGE DIFFICULTY</button><button type="button" data-wb="modes">← MODES</button></div></section></main>';
document.body.appendChild(dialog);
const panels={ready:$("wbReady"),game:$("wbGame"),result:$("wbResult")};
let view="ready", selected=1, active=false, match=null, timer=null, confirmAction="modes", currentLetter=null, lastCategory=null, lastLetter=null;
function statLine(){const s=read(KEY,{});return n(s.wins)+" wins · "+n(s.rounds)+" completed battles · Best "+n(s.best);}
function header(){if(!wordoRewardFlights)$("wbBalance").textContent="💎 "+diamonds;$("wbMusic").textContent=musicEnabled?"♫ MUSIC ON":"♫ MUSIC OFF";}
function show(name){view=name;dialog.dataset.view=name;for(const [k,p] of Object.entries(panels))p.hidden=k!==name;dialog.scrollTop=0;header();if(name==="ready")$("wbReadyStats").textContent=statLine();document.dispatchEvent(new Event("wordo-shop-music-screen"));}
function open(){
 if(dialog.open)return;
 mode.close();try{hideFloatingRewardBubble();}catch{}
 active=false;clearInterval(timer);show("ready");dialog.showModal();
 document.dispatchEvent(new Event("wordo-shop-music-screen"));$("wbDifficulties").querySelector('[aria-pressed="true"]').focus({preventScroll:true});
 if(!reduced()&&dialog.animate)dialog.animate([{opacity:0},{opacity:1}],{duration:1800,easing:"ease-in-out"});
}
card.addEventListener("click",open);
function close(toModes=true){
 active=false;clearInterval(timer);timer=null;$("wbConfirm").hidden=true;
 if(dialog.open)dialog.close();
 if(toModes&&!mode.open){mode.classList.remove("wordo-mode-leaving","wordo-mode-arriving");mode.showModal();card.focus({preventScroll:true});}
 document.dispatchEvent(new Event("wordo-shop-music-screen"));try{playRandomMusic();}catch{}
}
function chooseLetter(letter,focus=true){
 currentLetter=letter;for(const b of $("wbLetters").children)b.classList.toggle("wb-selected",b.dataset.letter===letter);
 $("wbActiveLetter").textContent=letter||"—";
 $("wbAnswer").disabled=!letter;$("wbSubmit").disabled=!letter;$("wbSkip").disabled=!letter||match?.phase==="sudden";
 $("wbAnswer").value="";if(letter&&focus)$("wbAnswer").focus({preventScroll:true});
}
function buildLetters(){
 $("wbLetters").replaceChildren();$("wbAiLetters").replaceChildren();
 for(const letter of match.category.letters){
  const b=document.createElement("button");b.type="button";b.dataset.letter=letter;b.textContent=letter;b.disabled=match.human.has(letter);b.classList.toggle("wb-solved",b.disabled);b.setAttribute("aria-label","Letter "+letter);$("wbLetters").append(b);
  const a=document.createElement("span");a.dataset.letter=letter;a.textContent=letter;a.classList.toggle("wb-ai-solved",match.ai.has(letter));$("wbAiLetters").append(a);
 }
}
function score(){ $("wbPlayerScore").textContent=match.humanScore;$("wbAiScore").textContent=match.aiScore; }
function message(t,bad=false){$("wbFeedback").textContent=t;$("wbFeedback").classList.toggle("wb-bad",bad);}
function makePlan(category,duration,level,now){
 // Generate the entire AI schedule up front, independently of player actions.
 const letter=category.letters[0],attempts=[],solved=new Set(),words=[...category.valid.get(letter)];let at=0;
 while(at<duration&&solved.size<words.length){
  const count=category.valid.get(letter).size;
  const difficulty=count<=2?1.18:count>=7?.92:1;
  at+=random(level.min,level.max)*1000*difficulty;
  if(at>duration)break;
  const success=Math.random()<level.accuracy;
  const choices=words.filter(w=>!solved.has(w));const answer=success?choices[Math.floor(Math.random()*choices.length)]:null;
  attempts.push({at:now+at,letter,success,answer});
  if(success)solved.add(answer);
 }
 return attempts;
}
function setup(category,duration,phase){
 const now=performance.now();
 Object.assign(match,{category,duration,phase,deadline:now+duration,human:new Set(),ai:new Set(),plan:makePlan(category,duration,match.level,now),planIndex:0});
 $("wbCategory").textContent=category.name.toUpperCase();
 $("wbCategoryLabel").textContent=phase==="sudden"?"SUDDEN DEATH · FIRST CORRECT ANSWER WINS":"YOUR CATEGORY";
 $("wbClockLabel").textContent=phase==="sudden"?"TIEBREAKER":"TIME LEFT";
 $("wbAiStatus").textContent="AI is thinking…";
 $("wbAiStatus").classList.remove("wb-ai-hit");
 match.aiCategory=category;buildLetters();chooseLetter(category.letters[0],false);paintAiPrompt();score();paintClock(now);
}
function nextPrompt(now=performance.now()){
 const c=newCategory(match.category.id);if(!c)return;
 const old=match.category.letters[0],choices=c.letters.filter(l=>l!==old);
 const letter=shuffle(choices.length?choices:c.letters)[0];
 lastCategory=c.id;lastLetter=letter;
 const category={...c,letters:[letter]};
 Object.assign(match,{category,human:new Set()});
 $("wbCategory").textContent=category.name.toUpperCase();
 buildLetters();chooseLetter(letter,false);paintAiPrompt();
}
function start(){
 if(active)return;
 const category=newCategory(lastCategory);if(!category){$("wbReadyStats").textContent="No playable categories found.";return;}
 const choices=category.letters.filter(l=>l!==lastLetter);const letter=shuffle(choices.length?choices:category.letters)[0];lastLetter=letter;lastCategory=category.id;match={humanScore:0,aiScore:0,level:difficulties[selected],difficulty:selected,tiebreaks:0,roundCategory:category.name};
 $("wbDifficulty").textContent=match.level.name.toUpperCase();$("wbDifficulty").style.color=match.level.color;
 $("wbPlayerName").textContent=read("wordoProfileIdentityV1",{}).name||"YOU";
 $("wbPlayerAvatar").textContent=($("wbPlayerName").textContent[0]||"W").toUpperCase();
 const shop=read("wordoCrystalShopV1",{}),avatar=/^profile-avatars-(\d{2})$/.exec(shop.avatars||"");if(avatar&&Number(avatar[1])>=1&&Number(avatar[1])<=30){const img=document.createElement("img");img.src="wordo-profile/avatars/"+avatar[1]+".webp";img.alt="";img.addEventListener("error",()=>img.remove());$("wbPlayerAvatar").append(img);}
 clearInterval(timer);$("wbConfirm").hidden=true;active=true;setup({...category,letters:[letter]},90000,"regular");show("game");message("Find a word for your category and letter.");
 $("wbAnswer").focus({preventScroll:true});timer=setInterval(tick,80);
 try{playRandomMusic(true);}catch{}
}
function paintClock(now){
 const left=Math.max(0,match.deadline-now),seconds=Math.ceil(left/1000);
 $("wbTimer").textContent=Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0");
 $("wbTimeFill").style.width=(left/match.duration*100)+"%";$("wbTimer").classList.toggle("wb-urgent",left<=10000);
}
function paintAiPrompt(){
 const c=match.aiCategory;if(!c)return;
 $("wbAiLetters").textContent=c.name+" · "+c.letters[0];
}
function advanceAi(now){
 const old=match.aiCategory,c=newCategory(old.id);if(!c)return;
 const choices=c.letters.filter(l=>l!==old.letters[0]);
 const category={...c,letters:[shuffle(choices.length?choices:c.letters)[0]]};
 Object.assign(match,{aiCategory:category,ai:new Set(),plan:makePlan(category,Math.max(0,match.deadline-now),match.level,now),planIndex:0});paintAiPrompt();
}
function applyAi(event){
 if(!event.success||!match.aiCategory.valid.get(event.letter)?.has(event.answer)){$("wbAiStatus").textContent="AI missed a word. Thinking again…";return;}
 if(match.ai.has(event.answer))return;
 match.ai.add(event.answer);match.aiScore++;score();
 const a=[...$("wbAiLetters").children].find(x=>x.dataset.letter===event.letter);if(a)a.classList.add("wb-ai-solved");
 $("wbAiStatus").textContent="AI found a word · +1 point";
 if(!reduced())$("wbAiScore").animate?.([{transform:"scale(1.18)",color:"#fff"},{transform:"scale(1)"}],{duration:360});
 if(match.phase==="sudden")settle("loss");else advanceAi(event.at);
}
function sudden(){
 if(++match.tiebreaks>3){settle("draw");return;}
 const c=newCategory(match.category.id);if(!c){settle("draw");return;}
 const choices=c.letters.filter(l=>l!==match.category.letters[0]);const letter=shuffle(choices.length?choices:c.letters)[0];
 // Both get the same fresh category and one identical letter.
 const one={...c,letters:[letter]};setup(one,15000,"sudden");message("Tie! First correct answer wins. Both players have the same letter.");
 if($("wbConfirm").hidden)$("wbAnswer").focus({preventScroll:true});
}
function tick(){
 if(!active)return;
 const now=performance.now();
 // Process elapsed AI actions before checking the clock or a player submission.
 while(active&&match.planIndex<match.plan.length&&match.plan[match.planIndex].at<=Math.min(now,match.deadline)){
  applyAi(match.plan[match.planIndex++]);
 }
 if(!active)return;
 paintClock(now);
 
 if(now>=match.deadline){
  if(match.humanScore>match.aiScore)settle("win");
  else if(match.humanScore<match.aiScore)settle("loss");
  else sudden();
 }
}
function settle(result){
 if(!active)return;active=false;clearInterval(timer);timer=null;$("wbConfirm").hidden=true;
 const win=result==="win",r=win?match.level.reward:0,s=read(KEY,{});
 const winsByDifficulty=Array.isArray(s.winsByDifficulty)?s.winsByDifficulty.slice(0,5):[0,0,0,0,0];while(winsByDifficulty.length<5)winsByDifficulty.push(0);
 if(win)winsByDifficulty[match.difficulty]=n(winsByDifficulty[match.difficulty])+1;
 const streak=win?n(s.streak)+1:0;
 const next={rounds:n(s.rounds)+1,wins:n(s.wins)+(win?1:0),losses:n(s.losses)+(result==="loss"?1:0),draws:n(s.draws)+(result==="draw"?1:0),best:Math.max(n(s.best),match.humanScore),correct:n(s.correct)+match.humanScore,streak,bestStreak:Math.max(n(s.bestStreak),streak),winsByDifficulty};
 // Commit a completed round only once; restarting or closing never grants anything.
 save(KEY,next);
 $("wbResultTitle").textContent=win?"VICTORY!":result==="loss"?"DEFEAT":"DRAW";
 dialog.dataset.result=result;
 $("wbResultDetail").textContent=match.level.name+" · "+"Random categories"+(match.tiebreaks?" · Sudden death":"");
 $("wbFinalPlayer").textContent=match.humanScore;$("wbFinalAi").textContent=match.aiScore;
 $("wbResultReward").textContent=win?"+"+r+" 💎 VICTORY REWARD": "No victory reward";
 $("wbResultStats").textContent=statLine();show("result");
 if(win){try{playSound(correctSound);}catch{}addDiamonds(r);}else{try{playSound(resultsSound);}catch{}}
 updateDiamondDisplay();header();document.dispatchEvent(new Event("wordo-battle-finished"));window.dispatchEvent(new Event("storage"));
}
$("wbForm").addEventListener("submit",e=>{
 e.preventDefault();if(!active||!$("wbConfirm").hidden)return;
 const before=match.phase,category=match.category;tick();if(!active||match.phase!==before||category!==match.category||!currentLetter)return;
 const raw=$("wbAnswer").value.trim(),valid=match.category.valid.get(currentLetter);
 if(!raw){message("Type a word first.",true);return;}
 if(!valid?.has(normalizeAnswer(raw))){message("Not quite. Try another word for "+currentLetter+".",true);$("wbAnswer").select();return;}
 const answer=normalizeAnswer(raw);if(match.human.has(answer)){message("You already used that word. Try another.",true);$("wbAnswer").select();return;}
 const letter=currentLetter;match.human.add(answer);match.humanScore++;score();
 const b=[...$("wbLetters").children].find(x=>x.dataset.letter===letter);if(b){b.classList.add("wb-solved");}
 try{playSound(correctSound);}catch{}
 if(match.phase==="sudden"){settle("win");return;}
 nextPrompt();message("Correct! +1 point · New category and letter!");
 $("wbAnswer").focus({preventScroll:true});
 tick();
});
function request(action){
 if(!active){close();return;}
 tick();if(!active)return;
 confirmAction=action;$("wbConfirm").hidden=false;
 $("wbConfirmTitle").textContent=action==="restart"?"Restart this battle?":"Leave this battle?";
 $("wbConfirmAction").textContent=action==="restart"?"RESTART BATTLE":"LEAVE BATTLE";
}
dialog.addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||b.disabled)return;
 if(b.dataset.difficulty!==undefined){selected=Number(b.dataset.difficulty);for(const d of $("wbDifficulties").children)d.setAttribute("aria-pressed",String(d===b));return;}
 if(b.dataset.letter){return;}
 switch(b.dataset.wb){
 case "start":case "again":start();break;
 case "ready":show("ready");break;
 case "music":$("musicToggle")?.click();header();break;
 case "exit":request("modes");break;
 case "modes":close();break;
 case "restart":request("restart");break;
 case "keep":$("wbConfirm").hidden=true;if(active&&currentLetter)$("wbAnswer").focus();break;
 case "confirm":tick();if(!active)break;active=false;clearInterval(timer);$("wbConfirm").hidden=true;if(confirmAction==="restart")start();else close();break;
 case "skip":if(active&&match.phase==="regular"&&$("wbConfirm").hidden){tick();if(!active||match.phase!=="regular")break;nextPrompt();message("Question skipped. No point awarded.");$("wbAnswer").focus({preventScroll:true});}break;
 }
});
dialog.addEventListener("cancel",e=>{e.preventDefault();request("modes");});
dialog.addEventListener("close",()=>{active=false;clearInterval(timer);timer=null;});
$("wbAnswer").addEventListener("input",()=>{try{playSound(typingSound);}catch{}});
document.addEventListener("visibilitychange",()=>{if(active)tick();});
$("wordoResetYes")?.addEventListener("click",()=>{if(!$("wordoResetConfirm")?.hidden){active=false;clearInterval(timer);localStorage.removeItem(KEY);localStorage.removeItem(BAG);}},true);
})();
