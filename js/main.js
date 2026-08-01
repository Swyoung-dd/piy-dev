// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('piy-theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('piy-theme', next);
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu
const navMenuBtn = document.getElementById('navMenuBtn');
const navLinks = document.querySelector('.nav-links');
navMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Copy buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const code = btn.getAttribute('data-code');
    navigator.clipboard.writeText(code).then(() => {
      const original = btn.textContent;
      btn.textContent = '已复制';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 2000);
    });
  });
});

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('[data-reveal]').forEach(el => {
  revealObserver.observe(el);
});

// Terminal demo - typewriter effect
const typedText = document.getElementById('typedText');
const responseArea = document.getElementById('responseArea');

const demoCommand = '分析 src/pi/agent 的模块边界并汇报风险';
const demoResponse = [
  '⠋ 正在分析模块依赖...',
  '⠙ 读取 src/pi/agent/...',
  '',
  '模块边界分析完成：',
  '• agent_loop.py — 单次循环执行器，职责清晰',
  '• agent.py — 有状态包装器，管理跨轮次状态',
  '• session.py — JSONL 持久化，支持分支',
  '• compress.py — 上下文压缩，优先保留近期交互',
  '',
  '风险：compress 与 session 的交互需关注边界条件'
];

let cmdIdx = 0;
let responseIdx = 0;
let responseLineIdx = 0;

function typeCommand() {
  if (cmdIdx < demoCommand.length) {
    typedText.textContent += demoCommand[cmdIdx];
    cmdIdx++;
    setTimeout(typeCommand, 60);
  } else {
    setTimeout(typeResponse, 500);
  }
}

function typeResponse() {
  if (responseIdx < demoResponse.length) {
    const line = demoResponse[responseIdx];
    if (line === '') {
      const br = document.createElement('br');
      responseArea.appendChild(br);
      responseIdx++;
      setTimeout(typeResponse, 100);
    } else {
      if (responseLineIdx === 0) {
        const span = document.createElement('div');
        span.className = 'terminal-output';
        responseArea.appendChild(span);
      }
      const currentLine = responseArea.lastElementChild;
      currentLine.textContent = line;
      responseLineIdx = 0;
      responseIdx++;
      if (responseIdx < demoResponse.length) {
        setTimeout(typeResponse, line.startsWith('⠋') || line.startsWith('⠙') ? 400 : 200);
      }
    }
  }
}

// Start the demo when terminal is visible
const terminalObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && cmdIdx === 0) {
      setTimeout(typeCommand, 800);
      terminalObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const terminalDemo = document.getElementById('terminalDemo');
if (terminalDemo) {
  terminalObserver.observe(terminalDemo);
}
