document.addEventListener('DOMContentLoaded', () => {
  /* ===== Mobile nav toggle ===== */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });

  /* ===== Accordion (FAQ) ===== */
  document.querySelectorAll('.accordion__item').forEach(item => {
    const head = item.querySelector('.accordion__head');
    head.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.accordion__item').forEach(el => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ===== Countdown to next Monday 19:00 ===== */
  function getNextMonday7pm() {
    const now = new Date();
    const target = new Date(now);
    target.setHours(19, 0, 0, 0);

    const day = now.getDay(); // 0 Sun ... 1 Mon
    let daysUntilMonday = (1 - day + 7) % 7;

    if (daysUntilMonday === 0 && now >= target) {
      daysUntilMonday = 7;
    }
    target.setDate(now.getDate() + daysUntilMonday);
    return target;
  }

  const cdD = document.getElementById('cd-d');
  const cdH = document.getElementById('cd-h');
  const cdM = document.getElementById('cd-m');
  const cdS = document.getElementById('cd-s');

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const target = getNextMonday7pm();
    const diff = target - new Date();
    if (diff <= 0) return;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    cdD.textContent = pad(d);
    cdH.textContent = pad(h);
    cdM.textContent = pad(m);
    cdS.textContent = pad(s);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ===== Header shadow on scroll + scroll-to-top button ===== */
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 40;
    header.style.boxShadow = scrolled ? '0 4px 20px rgba(0,0,0,0.3)' : 'none';
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== Apply form validation & submission ===== */
  const form = document.getElementById('applyForm');
  const successBox = document.getElementById('successBox');
  const successMsg = document.getElementById('successMsg');
  const resetBtn = document.getElementById('resetBtn');

  const fields = {
    name: { el: document.getElementById('name'), err: document.getElementById('err-name') },
    phone: { el: document.getElementById('phone'), err: document.getElementById('err-phone') },
    email: { el: document.getElementById('email'), err: document.getElementById('err-email') },
    agree: { el: document.getElementById('agree'), err: document.getElementById('err-agree') },
  };

  const phoneRegex = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(field, message) {
    fields[field].err.textContent = message;
    fields[field].el.style.borderColor = message ? '#ff6b6b' : '';
  }

  function validate() {
    let valid = true;

    if (!fields.name.el.value.trim()) {
      setError('name', '이름을 입력해주세요.');
      valid = false;
    } else {
      setError('name', '');
    }

    if (!fields.phone.el.value.trim()) {
      setError('phone', '연락처를 입력해주세요.');
      valid = false;
    } else if (!phoneRegex.test(fields.phone.el.value.trim())) {
      setError('phone', '올바른 연락처 형식이 아닙니다. (예: 010-1234-5678)');
      valid = false;
    } else {
      setError('phone', '');
    }

    if (!fields.email.el.value.trim()) {
      setError('email', '이메일을 입력해주세요.');
      valid = false;
    } else if (!emailRegex.test(fields.email.el.value.trim())) {
      setError('email', '올바른 이메일 형식이 아닙니다.');
      valid = false;
    } else {
      setError('email', '');
    }

    if (!fields.agree.el.checked) {
      setError('agree', '개인정보 수집 및 이용에 동의해주세요.');
      valid = false;
    } else {
      setError('agree', '');
    }

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validate()) {
      const firstError = form.querySelector('.error-msg:not(:empty)');
      if (firstError) firstError.closest('.form-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const data = {
      name: fields.name.el.value.trim(),
      phone: fields.phone.el.value.trim(),
      email: fields.email.el.value.trim(),
      track: form.querySelector('input[name="track"]:checked').value,
      level: document.getElementById('level').value,
      message: document.getElementById('message').value.trim(),
      submittedAt: new Date().toISOString(),
    };

    // Save application locally (no backend configured yet)
    const applications = JSON.parse(localStorage.getItem('aiClassApplications') || '[]');
    applications.push(data);
    localStorage.setItem('aiClassApplications', JSON.stringify(applications));

    successMsg.textContent = `${data.name}님, 신청이 완료되었습니다! 입력하신 연락처(${data.phone})로 곧 안내드리겠습니다.`;
    form.hidden = true;
    successBox.hidden = false;
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  resetBtn.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    successBox.hidden = true;
    Object.keys(fields).forEach(key => setError(key, ''));
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
