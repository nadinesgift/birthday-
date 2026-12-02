const $ = (id) => document.getElementById(id);
const bgMusic = $('bgMusic');
let musicStarted = false;
function updateMusicUI(playing){
  $('soundToggle').classList.toggle('active', playing);
  $('soundToggle').setAttribute('aria-label', playing ? 'ปิดเพลง' : 'เปิดเพลง');
  $('soundToggle').querySelector('span').textContent = playing ? 'Playing' : 'Music';
  $('audioStatus').textContent = playing ? 'NOW PLAYING ♡' : (musicStarted ? 'PAUSED — TAP MUSIC TO RESUME' : 'READY WHEN YOU ARE ♡');
}
async function startMusic(){
  musicStarted = true;
  try {
    await bgMusic.play();
    updateMusicUI(true);
  } catch (error) {
    updateMusicUI(false);
    $('audioStatus').textContent = 'แตะปุ่ม Music อีกครั้งเพื่อเริ่มเล่นเพลง ♡';
  }
}
$('startBtn').addEventListener('click',()=>{startMusic();$('cake').scrollIntoView({behavior:'smooth'});burstHearts();});
$('soundToggle').addEventListener('click',()=>{
  if(bgMusic.paused){startMusic();}
  else {bgMusic.pause();updateMusicUI(false);}
});
bgMusic.addEventListener('play',()=>updateMusicUI(true));
bgMusic.addEventListener('pause',()=>updateMusicUI(false));
$('blowBtn').addEventListener('click',()=>{
  document.querySelectorAll('.flame').forEach((f)=>f.classList.add('out'));
  $('wishText').textContent='';
  $('wishResult').textContent='ขอให้ทุกคำอธิษฐานของน้องรูฟเป็นจริงนะคะ ♡';
  $('blowBtn').textContent='Wish sent ♡';
  burstHearts();
},{once:true});
$('envelope').addEventListener('click',()=>{
  $('envelope').classList.add('open');
  $('letterContent').classList.add('show');
  $('letterContent').setAttribute('aria-hidden','false');
  $('envelopeHint').textContent='จดหมายจากพี่เนดีนถึงน้องรูฟ ♡';
  setTimeout(()=>$('letterContent').scrollIntoView({behavior:'smooth',block:'center'}),800);
},{once:true});
const notes=['คิดถึงน้องรูฟจัง','พี่เนดีนรักน้องรูฟนะคะ','เด็กดีของพี่','คิดถึงมากจริง ๆ นะ'];
$('randomBtn').addEventListener('click',()=>{
  const current=$('randomNote').textContent;
  let choices=notes.filter(n=>n!==current);
  $('randomNote').textContent=choices[Math.floor(Math.random()*choices.length)];
  burstHearts();
});
const questions=[
  {q:'ใครคือคนโปรดของพี่เนดีน',a:'น้องรูฟ'},
  {q:'พี่เนดีนรักใครมากที่สุด',a:'น้องรูฟ'},
  {q:'พี่เนดีนอยากอยู่กับใครไปนาน ๆ',a:'น้องรูฟ'}
];
let qi=0;
function renderQuestion(){
  $('quizProgress').textContent=`QUESTION 0${qi+1} / 03`;
  $('quizQuestion').textContent=questions[qi].q;
  $('quizFeedback').textContent='';$('nextQuestion').hidden=true;
  $('quizOptions').innerHTML='';
  ['น้องรูฟ ♡'].forEach((answer)=>{
    const b=document.createElement('button');b.className='quiz-option';b.textContent=answer;
    b.addEventListener('click',()=>{
      document.querySelectorAll('.quiz-option').forEach(x=>x.disabled=true);
      b.classList.add('selected');$('quizFeedback').textContent='ถูกต้องแล้วค่ะ คนโปรดก็คือน้องรูฟ ♡';
      $('nextQuestion').hidden=false;
    });$('quizOptions').appendChild(b);
  });
}
$('nextQuestion').addEventListener('click',()=>{qi++;if(qi<questions.length){renderQuestion();}else{$('quizProgress').textContent='ALL DONE ♡';$('quizQuestion').textContent='เก่งที่สุดเลยค่ะ';$('quizOptions').innerHTML='';$('quizFeedback').textContent='พี่เนดีนรักน้องรูฟนะคะ';$('nextQuestion').hidden=true;}});
renderQuestion();
function burstHearts(){
  const root=document.querySelector('.floating-hearts');
  for(let i=0;i<9;i++){
    const h=document.createElement('span');h.className='float-heart';h.textContent=['♡','♥','✧'][i%3];
    h.style.left=(8+Math.random()*84)+'%';h.style.fontSize=(12+Math.random()*16)+'px';h.style.animationDelay=(Math.random()*.8)+'s';
    root.appendChild(h);setTimeout(()=>h.remove(),9000);
  }
}
setInterval(()=>{if(Math.random()>.55)burstHearts();},6500);
