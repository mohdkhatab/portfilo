// Profile and contact destinations.
const profile = { name: 'Mohd Khatab', brandName: 'Prime Khatab', company: 'Prime Katha Services', site: 'codewithkhatab.in', url: 'https://codewithkhatab.in', email: 'mrkhatab112@gmail.com', github: 'https://github.com/mohdkhatab', x: 'https://x.com/primekhatab', telegram: 'https://t.me/primekhatab', whatsapp: 'https://wa.me/919682544349' };

document.querySelectorAll('[data-name]').forEach(el => el.textContent = profile.brandName);
document.title = `${profile.brandName} | AI Developer — ${profile.site}`;
document.querySelector('#year').textContent = new Date().getFullYear();
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  menu.textContent = open ? '×' : '☰';
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false'); navigation.classList.remove('open'); menu.textContent = '☰';
}));
document.querySelectorAll('.github-link').forEach(link => { link.href = profile.github; link.target = '_blank'; link.rel = 'noopener noreferrer'; });
const form = document.querySelector('#contact-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = `Hello ${profile.brandName}!\n\nName: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\nProject: ${data.get('service')}\n\n${data.get('message').trim()}`;
  const url = `${profile.whatsapp}?text=${encodeURIComponent(message)}`;
  const fallback = document.querySelector('#whatsapp-fallback');
  fallback.href = url; fallback.hidden = false;
  const status = document.querySelector('#form-status');
  status.hidden = false; status.textContent = 'Your message is ready. Open WhatsApp, review it, and press Send. If no window opens, use the link below.';
  window.open(url, '_blank', 'noopener,noreferrer');
});
const technologyGroups = [
  {
    "title": "Programming languages",
    "items": [
      [
        "javascript",
        "JavaScript"
      ],
      [
        "typescript",
        "TypeScript"
      ],
      [
        "python",
        "Python"
      ],
      [
        "php",
        "PHP"
      ],
      [
        "openjdk",
        "Java"
      ],
      [
        "kotlin",
        "Kotlin"
      ],
      [
        "dart",
        "Dart"
      ],
      [
        "swift",
        "Swift"
      ],
      [
        "c",
        "C"
      ],
      [
        "cplusplus",
        "C++"
      ],
      [
        "csharp",
        "C#"
      ],
      [
        "go",
        "Go"
      ],
      [
        "rust",
        "Rust"
      ],
      [
        "ruby",
        "Ruby"
      ],
      [
        "r",
        "R"
      ],
      [
        "scala",
        "Scala"
      ],
      [
        "lua",
        "Lua"
      ],
      [
        "perl",
        "Perl"
      ],
      [
        "elixir",
        "Elixir"
      ],
      [
        "gnubash",
        "Bash"
      ],
      [
        "sql",
        "SQL"
      ]
    ]
  },
  {
    "title": "Web foundations",
    "items": [
      [
        "html5",
        "HTML5"
      ],
      [
        "css",
        "CSS3"
      ],
      [
        "sass",
        "Sass"
      ]
    ]
  },
  {
    "title": "Mobile & web frameworks",
    "items": [
      [
        "flutter",
        "Flutter"
      ],
      [
        "react",
        "React"
      ],
      [
        "react",
        "React Native"
      ],
      [
        "nextdotjs",
        "Next.js"
      ],
      [
        "vuedotjs",
        "Vue.js"
      ],
      [
        "angular",
        "Angular"
      ],
      [
        "svelte",
        "Svelte"
      ],
      [
        "laravel",
        "Laravel"
      ],
      [
        "django",
        "Django"
      ],
      [
        "fastapi",
        "FastAPI"
      ],
      [
        "springboot",
        "Spring Boot"
      ],
      [
        "dotnet",
        ".NET"
      ],
      [
        "express",
        "Express.js"
      ]
    ]
  },
  {
    "title": "Databases & data platforms",
    "items": [
      [
        "mysql",
        "MySQL"
      ],
      [
        "postgresql",
        "PostgreSQL"
      ],
      [
        "mongodb",
        "MongoDB"
      ],
      [
        "sqlite",
        "SQLite"
      ],
      [
        "redis",
        "Redis"
      ],
      [
        "firebase",
        "Firebase"
      ]
    ]
  },
  {
    "title": "Runtime & development tools",
    "items": [
      [
        "nodedotjs",
        "Node.js"
      ],
      [
        "git",
        "Git"
      ],
      [
        "github",
        "GitHub"
      ],
      [
        "docker",
        "Docker"
      ]
    ]
  }
];
// Identical copies keep the left-to-right ticker seamless.
const allTechnologies = technologyGroups.flatMap(group => group.items);
const featuredOrder = ['Flutter', 'Kotlin', 'Dart', 'JavaScript', 'TypeScript', 'Python', 'PHP', 'MySQL'];
const tickerTechnologies = [...featuredOrder.map(label => allTechnologies.find(item => item[1] === label)), ...allTechnologies.filter(item => !featuredOrder.includes(item[1]))];
const tickerItems = tickerTechnologies.map(([icon, label]) => `<li class="marquee-item"><img src="assets/${icon}.svg" alt=""><span>${label}</span></li>`).join('');
document.querySelector('#tech-grid').innerHTML = `<div class="ticker-toolbar"><span>47 LANGUAGES, FRAMEWORKS & TOOLS</span><button class="ticker-toggle" type="button" aria-pressed="false" aria-label="Pause technology animation">Pause motion <span aria-hidden="true">Ⅱ</span></button></div><div class="tech-marquee" tabindex="0" role="region" aria-label="Languages, frameworks and tools, scrolling left to right"><div class="marquee-track"><ul class="marquee-group">${tickerItems}</ul><ul class="marquee-group" aria-hidden="true">${tickerItems}</ul></div></div>`;
const tickerToggle = document.querySelector('.ticker-toggle');
tickerToggle.addEventListener('click', () => {
  const paused = tickerToggle.getAttribute('aria-pressed') !== 'true';
  tickerToggle.setAttribute('aria-pressed', String(paused));
  tickerToggle.setAttribute('aria-label', paused ? 'Resume technology animation' : 'Pause technology animation');
  tickerToggle.innerHTML = paused ? 'Resume motion <span aria-hidden="true">▶</span>' : 'Pause motion <span aria-hidden="true">Ⅱ</span>';
  document.querySelector('.marquee-track').classList.toggle('is-paused', paused);
});

// Type, pause, erase, then move to the next role. Motion preferences apply live.
const typedRole = document.querySelector('#typed-role');
const roles = ['AI Developer', 'Full-Stack Engineer', 'Android Developer', 'Automation Builder'];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let typeTimer;
function startTypewriter() {
  clearTimeout(typeTimer);
  if (motionPreference.matches) { typedRole.textContent = roles[0]; return; }
  let roleIndex = 0;
  let character = 0;
  let deleting = false;
  typedRole.textContent = '';
  function tick() {
    const role = roles[roleIndex];
    character += deleting ? -1 : 1;
    typedRole.textContent = role.slice(0, character);
    let delay = deleting ? 38 : 75;
    if (!deleting && character === role.length) { deleting = true; delay = 1800; }
    else if (deleting && character === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 350; }
    typeTimer = setTimeout(tick, delay);
  }
  typeTimer = setTimeout(tick, 150);
}
startTypewriter();
motionPreference.addEventListener('change', startTypewriter);

// The lower agent strip repeats its three agents without repeating them to screen readers.
const codingAgents = [
 {icon:'openai', maker:'OPENAI', name:'Codex', text:'Implementation, debugging, and working through development tasks.'},
 {icon:'claude', maker:'ANTHROPIC', name:'Claude Code', text:'Understanding code and building features in a terminal workflow.'},
 {icon:'opencode', maker:'OPEN SOURCE', name:'OpenCode', text:'An open-source coding companion for exploring ideas and developing projects.'}
];
function agentCards(hidden = false) { return codingAgents.map(agent => `<li class="agent-card glass-panel"${hidden ? ' aria-hidden="true"' : ''}><div class="agent-card-top"><img src="assets/${agent.icon}.svg" alt=""><span class="agent-live">IN MY WORKFLOW</span></div><span class="eyebrow">${agent.maker}</span><h3>${agent.name}</h3><p>${agent.text}</p><span class="agent-label">CODING AGENT</span></li>`).join(''); }
const agentGroup = agentCards() + agentCards(true);
document.querySelector('#agents-track').innerHTML = `<ul class="agents-group">${agentGroup}</ul><ul class="agents-group" aria-hidden="true">${agentGroup}</ul>`;
const agentToggle = document.querySelector('.agent-toggle');
agentToggle.addEventListener('click', () => {
 const paused = agentToggle.getAttribute('aria-pressed') !== 'true';
 agentToggle.setAttribute('aria-pressed', String(paused));
 agentToggle.setAttribute('aria-label', paused ? 'Resume coding agents animation' : 'Pause coding agents animation');
 agentToggle.innerHTML = paused ? 'Resume motion <span aria-hidden="true">▶</span>' : 'Pause motion <span aria-hidden="true">Ⅱ</span>';
 document.querySelector('#agents-track').classList.toggle('is-paused', paused);
});

// A separate bilingual name animation keeps the page title and SEO name in English.
const nameElement = document.querySelector('#typed-name');
let nameTimer;
function animateName() {
 clearTimeout(nameTimer);
 const names = [profile.brandName, profile.name];
 if (motionPreference.matches) { nameElement.textContent = profile.brandName; return; }
 let index = 0, count = [...names[0]].length, erasing = true;
 const segments = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('hi', {granularity:'grapheme'}) : null;
 const characters = text => segments ? [...segments.segment(text)].map(part => part.segment) : [...text];
 count = characters(names[0]).length; nameElement.textContent = names[0];
 function tick() {
   const chars = characters(names[index]);
   count += erasing ? -1 : 1;
   nameElement.textContent = chars.slice(0,count).join('');
   let delay = erasing ? 60 : 130;
   if (erasing && count === 0) { index = (index + 1) % names.length; erasing = false; delay = 300; }
   else if (!erasing && count === chars.length) { erasing = true; delay = 3000; }
   nameTimer = setTimeout(tick, delay);
 }
 nameTimer = setTimeout(tick, 3000);
}
animateName(); motionPreference.addEventListener('change', animateName);

// Reveal on entry; content remains readable when JavaScript or motion is disabled.
const revealElements = document.querySelectorAll('.section-heading, .service-card, .info-box, .about-card, .about-copy, .toolkit>div:first-child, .contact-copy, .contact-form');
const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
 if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
}), {threshold:0.08});
revealElements.forEach((element, index) => { element.classList.add('reveal'); element.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`); revealObserver.observe(element); });
