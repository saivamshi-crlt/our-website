// script.js
// Small interactions: mobile nav toggle, copy email, active nav highlight

document.addEventListener('DOMContentLoaded', function(){
  // Fill copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  navToggle.addEventListener('click', () => {
    const isOpen = nav.style.display === 'flex';
    nav.style.display = isOpen ? '' : 'flex';
  });

  // Copy email to clipboard
  const copyBtn = document.getElementById('copyEmail');
  const emailLink = document.getElementById('emailLink');
  copyBtn.addEventListener('click', async () => {
    const email = emailLink.getAttribute('href').replace('mailto:', '');
    try{
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied ✓';
      setTimeout(()=> copyBtn.textContent = 'Copy email', 2000);
    }catch(e){
      // fallback
      window.location.href = 'mailto:' + email;
    }
  });

  // Active link highlighting on scroll
  const links = Array.from(document.querySelectorAll('.nav a'));
  const sections = links.map(l => document.querySelector(l.getAttribute('href')));

  function onScroll(){
    const y = window.scrollY + 120;
    sections.forEach((sec, i) => {
      if(!sec) return;
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if(y >= top && y < bottom){
        links.forEach(l => l.classList.remove('active'));
        links[i].classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Smooth reveal: simple fade-in when elements enter viewport
  const observers = document.querySelectorAll('.card, .section-title, .skill');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.style.transform = 'none';
        e.target.style.opacity = '1';
        io.unobserve(e.target);
      }
    });
  },{threshold:0.12});
  observers.forEach(el=>{
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'all 480ms cubic-bezier(.2,.9,.2,1)';
    io.observe(el);
  });
});
