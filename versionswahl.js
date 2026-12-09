// Versionswahl: Dropdown mit Änderungshinweis; jede Version liegt als eigene Seite (versionen/<id>/), die neueste im Hauptordner. Liste: versionen.json.
(async () => {
  const id = document.querySelector('meta[name=version-id]')?.content;
  const basis = location.pathname.replace(/versionen\/[^/]*\/?(index\.html)?$/, '').replace(/index\.html$/, '');
  const liste = await (await fetch(basis + 'versionen.json')).json();
  const box = document.createElement('div'); box.style.cssText = 'margin:0 0 8px';
  const sel = document.createElement('select'); sel.style.cssText = 'width:100%';
  for (const v of liste) sel.add(new Option(`${v.id} · ${v.datum} · ${v.name}${v === liste[0] ? ' (neueste)' : ''}`, v.pfad));
  const akt = liste.find((v) => v.id === id) || liste[0]; sel.value = akt.pfad;
  const hin = document.createElement('p'); hin.className = 's'; hin.textContent = 'Änderungen dieser Version: ' + akt.hinweis;
  sel.onchange = () => { location.href = basis + sel.value; };
  box.append(sel, hin);
  (document.querySelector('#pan h1') || document.body).after(box);
})();
