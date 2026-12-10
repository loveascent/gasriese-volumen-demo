// Versionswahl: Dropdown mit Änderungshinweis; jede Version liegt als eigene Seite (versionen/<id>/), die neueste im Hauptordner. Liste: versionen.json.
(async () => {
  const id = document.querySelector('meta[name=version-id]')?.content;
  const basis = location.pathname.replace(/versionen\/[^/]*\/?(index\.html)?$/, '').replace(/index\.html$/, '');
  const liste = await (await fetch(basis + 'versionen.json')).json();
  const box = document.createElement('div'); box.style.cssText = 'margin:0 0 8px';
  const sel = document.createElement('select'); sel.style.cssText = 'width:100%';
  for (const v of liste) sel.add(new Option(`${v.id} · ${v.datum} · ${v.name}${v === liste[0] ? ' (neueste)' : ''}`, v.pfad));
  const akt = liste.find((v) => v.id === id) || liste[0]; sel.value = akt.pfad;
  const hin = document.createElement('details'); hin.style.cssText = 'border:0;padding:0'; const hs = document.createElement('summary'); hs.textContent = 'Änderungen dieser Version'; hs.style.cssText = 'font:12px var(--body);letter-spacing:0;text-transform:none;color:var(--dim)'; const ht = document.createElement('p'); ht.className = 's'; ht.textContent = akt.hinweis; hin.append(hs, ht);   // eingeklappt: kein Textblock im Menü
  sel.onchange = () => { location.href = basis + sel.value; };
  box.append(sel, hin);
  (document.querySelector('#pan h1') || document.body).after(box);
})();
