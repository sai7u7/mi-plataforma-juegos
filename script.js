const themeToggle = document.getElementById('themeToggle');

function applyTheme(theme){
  if(theme === 'light'){
    document.body.classList.add('light');
    document.body.classList.remove('dark');
  } else if(theme === 'dark'){
    document.body.classList.add('dark');
    document.body.classList.remove('light');
  }
}

// Load saved preference or use system preference
const saved = localStorage.getItem('cg-theme');
if(saved){
  applyTheme(saved);
} else if(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches){
  applyTheme('light');
} else {
  applyTheme('dark');
}

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light');
  const newTheme = isLight ? 'dark' : 'light';
  applyTheme(newTheme);
  localStorage.setItem('cg-theme', newTheme);
});

// Small accessibility: allow T key to toggle theme
document.addEventListener('keydown', (e) => {
  if(e.key.toLowerCase() === 't'){
    themeToggle.click();
  }
});

// Custom cursor logic
const custom = document.getElementById('cursor');
let mouse = {x: window.innerWidth/2, y: window.innerHeight/2};
let pos = {x: mouse.x, y: mouse.y};

document.addEventListener('mousemove', (e)=>{
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

function render(){
  // ease the cursor movement
  pos.x += (mouse.x - pos.x) * 0.18;
  pos.y += (mouse.y - pos.y) * 0.18;
  custom.style.left = pos.x + 'px';
  custom.style.top = pos.y + 'px';
  requestAnimationFrame(render);
}
requestAnimationFrame(render);

// Grow cursor over interactive elements
const interactives = document.querySelectorAll('a, button, .card, .btn');
interactives.forEach(el=>{
  el.addEventListener('mouseenter', ()=> custom.classList.add('grow'));
  el.addEventListener('mouseleave', ()=> custom.classList.remove('grow'));
});

// Parallax for orbs based on mouse movement
const orb1 = document.querySelector('.orb--1');
const orb2 = document.querySelector('.orb--2');
document.addEventListener('mousemove', (e)=>{
  const cx = (e.clientX / window.innerWidth) - 0.5;
  const cy = (e.clientY / window.innerHeight) - 0.5;
  if(orb1) orb1.style.transform = `translateY(${cy*20}px) translateX(${cx*40}px)`;
  if(orb2) orb2.style.transform = `translateY(${cy*-20}px) translateX(${cx*-30}px)`;
});


