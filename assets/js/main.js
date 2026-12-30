(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Mobilni meni
  const mb = $('#menu-btn'), menu = $('#menu');
  const setMenu = (o) => { menu.hidden = !o; mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Zapri meni' : 'Odpri meni'); };
  mb.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mb.focus(); } });

  // Mehak prikaz ob drsenju
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((e) => io.observe(e));
  } else $$('.rv').forEach((e) => e.classList.add('in'));

  // Galerija: filter in povečava
  const items = $$('.g-item'), chips = $$('.chip');
  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => x.setAttribute('aria-pressed', x === c));
    items.forEach((i) => { i.hidden = c.dataset.f !== 'vse' && i.dataset.cat !== c.dataset.f; });
  }));
  const lb = $('#lightbox'), li = $('img', lb), lc = $('p', lb);
  let cur = 0;
  const vis = () => items.filter((i) => !i.hidden);
  const show = (n) => { const v = vis(); cur = (n + v.length) % v.length; const b = v[cur]; li.src = b.dataset.full; li.alt = $('img', b).alt; lc.textContent = b.dataset.cap; };
  items.forEach((i) => i.addEventListener('click', () => { show(vis().indexOf(i)); lb.showModal(); }));
  $('.lb-prev', lb).addEventListener('click', () => show(cur - 1));
  $('.lb-next', lb).addEventListener('click', () => show(cur + 1));
  $('.lb-close', lb).addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => e.target === lb && lb.close());
  lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });

  // Drsnik prej / potem
  $$('.ba').forEach((b) => $('input', b).addEventListener('input', (e) => b.style.setProperty('--p', e.target.value + '%')));

  // Zemljevid se naloži šele na klik (brez piškotkov tretjih oseb ob obisku)
  const mapBtn = $('#map-btn');
  mapBtn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = mapBtn.dataset.src; f.title = 'Zemljevid: Pepelno 1, Šmartno v Rožni dolini'; f.className = 'absolute inset-0 h-full w-full border-0'; f.referrerPolicy = 'no-referrer-when-downgrade';
    mapBtn.parentElement.parentElement.replaceChildren(f);
  });

  // Povpraševanje
  $$('[data-service]').forEach((a) => a.addEventListener('click', () => { $('#storitev').value = a.dataset.service; check('storitev'); }));
  const form = $('#quote'), status = $('#form-status'), endpoint = form.dataset.endpoint;
  const rules = {
    ime: (v) => v.trim().length > 1 || 'Vpišite ime in priimek.',
    telefon: (v) => v.replace(/\D/g, '').length >= 8 || 'Vpišite telefonsko številko, na katero vas lahko pokličemo.',
    email: (v) => !v || /^\S+@\S+\.\S+$/.test(v) || 'Preverite zapis e-poštnega naslova.',
    kraj: (v) => v.trim().length > 1 || 'Vpišite kraj, kjer stoji objekt.',
    storitev: (v) => !!v || 'Izberite storitev.',
  };
  const check = (n) => {
    const el = form.elements[n], r = rules[n](el.value), box = $('#err-' + n);
    box.textContent = r === true ? '' : r; box.hidden = r === true; el.setAttribute('aria-invalid', r !== true);
    return r === true;
  };
  Object.keys(rules).forEach((n) => form.elements[n].addEventListener('change', () => check(n)));
  const say = (t, bad) => { status.textContent = t; status.hidden = false; status.className = 'rounded-[10px] p-4 font-semibold ' + (bad ? 'bg-[#F6E3DF] text-[#8A2718]' : 'bg-stone-light text-slate'); };
  const mailto = () => {
    const lines = $$('[data-l]', form).filter((e) => e.value).map((e) => e.dataset.l + ': ' + e.value);
    return 'mailto:domofinal@t-1.si?subject=' + encodeURIComponent('Povpraševanje: ' + form.elements.storitev.value) + '&body=' + encodeURIComponent(lines.join('\r\n'));
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((n) => !check(n));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    if (form.elements._gotcha.value) return;
    const files = form.elements.foto.files;
    if ([...files].reduce((a, f) => a + f.size, 0) > 10e6) { say('Fotografije so skupaj večje od 10 MB. Izberite jih manj ali jih pošljite po e-pošti.', true); return; }
    if (!endpoint) {
      location.href = mailto();
      say('Odprl se bo vaš e-poštni program s pripravljenim sporočilom.' + (files.length ? ' Fotografije sporočilu priložite sami.' : '') + ' Če se ne odpre, nam pišite na domofinal@t-1.si.');
      return;
    }
    const btn = $('button[type=submit]', form); btn.disabled = true; say('Pošiljamo …');
    try {
      const fd = new FormData(form); if (!files.length) fd.delete('foto');
      const r = await fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      form.reset(); say('Hvala, povpraševanje je poslano. Poklicali vas bomo za dogovor o ogledu.');
    } catch { say('Pošiljanje ni uspelo. Poskusite znova ali nam pišite na domofinal@t-1.si.', true); }
    btn.disabled = false;
  });
})();
