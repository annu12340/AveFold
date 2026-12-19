    (() => {
      let saved;
      try { saved = localStorage.getItem('profile-theme'); } catch {}
      document.documentElement.dataset.theme = ['light', 'dark'].includes(saved)
        ? saved : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    })();

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const theme = document.getElementById('theme');
    const systemTheme = matchMedia('(prefers-color-scheme: dark)');
    let chosen = false;
    try { chosen = ['light', 'dark'].includes(localStorage.getItem('profile-theme')); } catch {}
    function renderTheme() {
      const dark = root.dataset.theme === 'dark';
      theme.setAttribute('aria-pressed', String(dark));
      document.getElementById('theme-label').textContent = dark ? 'Dark' : 'Light';
    }
    renderTheme();
    theme.addEventListener('click', () => {
      chosen = true;
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('profile-theme', root.dataset.theme); } catch {}
      renderTheme();
    });
    systemTheme.addEventListener('change', event => {
      if (!chosen) { root.dataset.theme = event.matches ? 'dark' : 'light'; renderTheme(); }
    });
    document.getElementById('copy').addEventListener('click', async () => {
      const feedback = document.getElementById('feedback');
      try {
        await navigator.clipboard.writeText(document.getElementById('profile-link').href);
        feedback.textContent = 'Profile link copied to clipboard.';
      } catch {
        feedback.textContent = 'Copy unavailable. Select the profile link to copy it manually.';
      }
    });

    const card = document.querySelector('.card');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    card.addEventListener('pointermove', event => {
      if (motion.matches || event.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--tilt-x', ((event.clientY - rect.top) / rect.height - .5) * -3 + 'deg');
      card.style.setProperty('--tilt-y', ((event.clientX - rect.left) / rect.width - .5) * 3 + 'deg');
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    });
    if ('IntersectionObserver' in window && !motion.matches) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: .08 });
      document.querySelectorAll('.more').forEach(section => {
        section.classList.add('reveal-ready');
        observer.observe(section);
      });
    }

    const skillTriggers = [...document.querySelectorAll('.skill-trigger')];
    function setSkill(trigger, open) {
      trigger.setAttribute('aria-expanded', String(open));
      document.getElementById(trigger.getAttribute('aria-controls')).hidden = !open;
    }
    skillTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const open = trigger.getAttribute('aria-expanded') !== 'true';
        skillTriggers.forEach(other => setSkill(other, other === trigger && open));
      });
      trigger.parentElement.addEventListener('keydown', event => {
        if (event.key === 'Escape' && trigger.getAttribute('aria-expanded') === 'true') {
          setSkill(trigger, false);
          trigger.focus();
        }
      });
    });
});
