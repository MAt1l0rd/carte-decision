// Moteur des cartes du skill Claude Code `carte-decision`.
// Une carte = <div id="cd" class="cd"></div> + ce script + carte({...}).
// Trois types, déduits des données : action (`action`), décision (`options`), validation (`apercu` seul).
window.carte = D => {
  if (!document.getElementById("cd-css")) {
    const s = document.createElement("style");
    s.id = "cd-css";
    s.textContent = `
.cd{font-size:14px;line-height:1.55;padding:.25rem 0}.cd p{margin:0}.cd b{font-weight:500}
.cd .fr{display:flex;gap:4px}.cd .fr div{flex:1;min-width:0;font-size:11px;color:var(--text-muted);border-top:3px solid var(--border-strong);padding-top:3px}
.cd .fr .ok{border-color:var(--border-success)}.cd .fr .ici{border-color:var(--border-accent);color:var(--text-accent);font-weight:500}
.cd .lb{font-size:12px;color:var(--text-secondary);margin:.9rem 0 4px;display:flex;gap:5px;align-items:center}
.cd .q{font-size:17px;font-weight:500;line-height:1.4}.cd .s{font-size:13px;color:var(--text-secondary)}
.cd ul{margin:0;padding-left:1.1rem;font-size:13px}
.cd .og{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:8px}.cd .ol{display:flex;flex-direction:column;gap:6px}
.cd .o{border:.5px solid var(--border);border-radius:12px;padding:.6rem .9rem;background:var(--surface-2);text-align:left;display:flex;flex-direction:column;gap:2px;height:auto;width:100%;box-sizing:border-box;white-space:normal;min-width:0}
.cd .o.r{border:2px solid var(--border-accent)}.cd .bd{font-size:11px;background:var(--bg-accent);color:var(--text-accent);padding:1px 7px;border-radius:var(--radius);margin-left:6px}
.cd dt{font-size:11px;color:var(--text-muted);margin-top:6px}.cd dd{margin:0;font-size:13px}
.cd .e{border-left:3px solid var(--border-accent);border-radius:0;padding:2px 10px;font-size:13px}
.cd .lk{font-size:12px;border:none;background:none;padding:0;height:auto;color:var(--text-accent);margin-top:6px;cursor:pointer}
.cd .dz{font-size:12px;color:var(--text-secondary);background:var(--surface-1);border-radius:var(--radius);padding:6px 10px;margin-top:4px}
.cd .rw{display:flex;gap:6px;flex-wrap:wrap;margin-top:.9rem}.cd .rw input{flex:1;min-width:180px}
.cd .ch{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:6px}.cd .ch label{font-size:13px;min-width:140px}.cd .ch input{flex:1;min-width:160px}
.cd .et{display:flex;gap:10px;border:.5px solid var(--border);border-radius:12px;padding:.6rem .9rem;margin-top:6px;background:var(--surface-2)}
.cd .et.fait{background:var(--surface-1)}.cd .et.fait .ct{opacity:.55}
.cd .nb{flex:none;width:24px;height:24px;border-radius:50%;border:.5px solid var(--border-strong);background:none;padding:0;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center}
.cd .et.fait .nb{background:var(--bg-success);color:var(--text-success);border-color:var(--border-success)}
.cd .ct{flex:1;min-width:0}.cd .ou{font-size:11px;color:var(--text-muted);display:flex;gap:4px;align-items:center}
.cd .cm{display:flex;gap:6px;align-items:flex-start;margin-top:6px}.cd pre{flex:1;min-width:0;margin:0;font-family:var(--font-mono);font-size:12px;background:var(--surface-1);border-radius:var(--radius);padding:6px 10px;white-space:pre-wrap;word-break:break-all}
.cd .cp{font-size:12px;height:auto;padding:4px 10px}.cd .vr{font-size:12px;color:var(--text-success);margin-top:4px;display:flex;gap:4px;align-items:flex-start}
.cd .vide{color:var(--text-warning)}`;
    document.head.appendChild(s);
  }

  const P = ["Idée", "Conception", "Plan", "Construction", "Vérification", "Livraison"];
  const e = s => String(s ?? "").replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
  const $ = i => document.getElementById(i);
  const ic = n => `<i class="ti ti-${n}" aria-hidden="true"></i>`;
  const li = a => "<ul>" + a.map(x => "<li>" + e(x) + "</li>").join("") + "</ul>";
  const lb = (i, t) => `<p class="lb">${ic(i)}${t}</p>`;
  const bd = o => o.reco ? `<span class="bd">Recommandé</span>` : "";
  const p = Math.max(0, Math.min(5, D.phase | 0));
  const O = D.options || [], dc = D.decisions || [], C = D.champs || [], E = D.etapes || [];
  const action = !!D.action;

  let h = `<div class="fr">${P.map((n, i) => `<div class="${i < p ? "ok" : i == p ? "ici" : ""}">${n}</div>`).join("")}</div>`;
  if (dc.length) h += `<button type="button" class="lk" id="cd-d">Décisions prises (${dc.length}) ▾</button><div class="dz" id="cd-dl" hidden>${dc.map(d => `<b>${P[d.phase | 0]} · ${e(d.quoi)}</b> : ${e(d.pourquoi)}`).join("<br>")}</div>`;
  if ((D.fait || []).length) h += lb("circle-check", "Fait") + li(D.fait);

  if (action) {
    h += lb("hand-finger-right", "À toi de faire") + `<p class="q">${e(D.action)}</p>` + (D.pourquoi ? `<p class="s">${e(D.pourquoi)}</p>` : "");
    if (C.length) h += `<div style="margin-top:.6rem">${C.map(c => `<div class="ch"><label for="cd-c-${e(c.id)}">${e(c.label)}</label><input id="cd-c-${e(c.id)}" data-c="${e(c.id)}" type="text" placeholder="${e(c.exemple || "")}"></div>`).join("")}</div>`;
    h += E.map((t, i) => `<div class="et" id="cd-e${i}"><button type="button" class="nb" data-e="${i}" aria-label="Marquer l'étape ${i + 1} comme faite">${i + 1}</button><div class="ct">
<span class="ou">${ic(t.ou && !/terminal/i.test(t.ou) ? "world" : t.cmd ? "terminal-2" : "world")}${e(t.ou || (t.cmd ? "Terminal" : ""))}</span><p>${e(t.faire)}</p>
${t.cmd ? `<div class="cm"><pre data-cmd="${i}"></pre><button type="button" class="cp" data-cp="${i}">Copier</button></div>` : ""}
${t.voir ? `<p class="vr">${ic("eye-check")}<span>Tu dois voir : ${e(t.voir)}</span></p>` : ""}</div></div>`).join("");
    if (D.ensuite) h += lb("route", "Après ta réponse") + `<p class="e">${e(D.ensuite)}</p>`;
    h += `<div class="rw"><button type="button" id="cd-fin">C'est fait ↗</button><input id="cd-t" type="text" placeholder="Une précision, ou ce qui bloque"><button type="button" id="cd-bl">Je bloque ↗</button><button type="button" id="cd-q">Je ne comprends pas ↗</button></div>`;
  } else {
    h += lb("hand-finger-right", "J'attends de toi") + `<p class="q">${e(D.question)}</p>` + (D.pourquoi ? `<p class="s">${e(D.pourquoi)}</p>` : "");
    if ((D.apercu || []).length) h += li(D.apercu);
    if (O.length && O[0].verras) h += `<div class="og" style="margin-top:.6rem">${O.map((o, i) => `<div class="o${o.reco ? " r" : ""}"><span><b>${e(o.id)} · ${e(o.titre)}</b>${bd(o)}</span><dl style="margin:0;flex:1"><dt>Ce que tu verras</dt><dd>${e(o.verras)}</dd><dt>Coût ${"●".repeat(o.effort | 0)}${"○".repeat(3 - (o.effort | 0))}</dt><dd>${e(o.cout)}</dd><dt>Ouvre</dt><dd>${e(o.ouvre)}</dd><dt>Ferme</dt><dd>${e(o.ferme)}</dd></dl><button type="button" data-o="${i}" style="margin-top:8px">Choisir ${e(o.id)} ↗</button></div>`).join("")}</div>`;
    else if (O.length) h += `<div class="ol" style="margin-top:.6rem">${O.map((o, i) => `<button type="button" class="o${o.reco ? " r" : ""}" data-o="${i}"><span><b>${e(o.id)} · ${e(o.titre)}</b>${bd(o)}</span><span class="s">${e(o.effet)}</span></button>`).join("")}</div>`;
    if (D.ensuite) h += lb("route", "Après ta réponse") + `<p class="e">${e(D.ensuite)}</p>`;
    h += `<div class="rw">${O.length ? "" : `<button type="button" id="cd-ok">Oui, continue ↗</button>`}<input id="cd-t" type="text" placeholder="${O.length ? "Une précision (jointe à ton choix) ou une autre idée" : "Une précision ou un changement"}"><button type="button" id="cd-s">Envoyer ↗</button><button type="button" id="cd-q">Je ne comprends pas ↗</button></div>`;
  }
  if ((D.lexique || []).length) h += `<p class="s" style="margin-top:.8rem">${D.lexique.map(x => `<b>${e(x.terme)}</b> : ${e(x.def)}`).join(" · ")}</p>`;
  h += `<p class="s" id="cd-er" style="color:var(--text-danger)"></p>`;

  const r = $("cd");
  r.innerHTML = h;
  const S = t => typeof sendPrompt == "function" && sendPrompt(t);
  const pr = () => $("cd-t").value.trim();
  const err = t => { $("cd-er").textContent = t; };
  const val = id => ($("cd-c-" + id) || {}).value?.trim() || "";

  // Commandes : les {id} sont remplacés en direct par ce que l'utilisateur tape dans les champs.
  const remplir = () => E.forEach((t, i) => {
    if (!t.cmd) return;
    $("cd-e" + i).querySelector("pre").innerHTML = e(t.cmd).replace(/\{(\w+)\}/g, (m, id) => val(id) ? e(val(id)) : `<span class="vide">‹${e((C.find(c => c.id == id) || {}).label || id)}›</span>`);
  });
  const cmdFinale = i => E[i].cmd.replace(/\{(\w+)\}/g, (m, id) => val(id) || m);
  remplir();
  r.addEventListener("input", ev => { err(""); if (ev.target.dataset.c) remplir(); });

  const copier = (i, b) => {
    const t = cmdFinale(i);
    if (/\{\w+\}/.test(t)) return err("Remplis d'abord les champs en haut de la carte");
    const ok = () => { b.textContent = "Copié"; setTimeout(() => b.textContent = "Copier", 1500); };
    const repli = () => { const sel = getSelection(), rg = document.createRange(); rg.selectNodeContents($("cd-e" + i).querySelector("pre")); sel.removeAllRanges(); sel.addRange(rg); b.textContent = "Sélectionné : ⌘C"; };
    try { navigator.clipboard.writeText(t).then(ok, repli); } catch (_) { repli(); }
  };

  r.onclick = ev => {
    const b = ev.target.closest("button");
    if (!b) return;
    const o = O[b.dataset.o];
    if (o) return S(`Je choisis ${o.id} : ${o.titre}.` + (pr() ? ` Précision : ${pr()}` : ""));
    if (b.dataset.e !== undefined) return $("cd-e" + b.dataset.e).classList.toggle("fait");
    if (b.dataset.cp !== undefined) return copier(+b.dataset.cp, b);
    if (b.id == "cd-d") $("cd-dl").hidden = !$("cd-dl").hidden;
    if (b.id == "cd-ok") S("Oui, c'est bon, continue." + (pr() ? ` Précision : ${pr()}` : ""));
    if (b.id == "cd-q") S("Je ne comprends pas cette carte. Réexplique avec un exemple concret déroulé pas à pas, sans nom technique, puis refais la carte.");
    if (b.id == "cd-s") { if (!pr()) return err("Écris ta précision d'abord"); S(pr()); }
    if (b.id == "cd-fin") {
      const manque = C.filter(c => !val(c.id));
      if (manque.length) return err("Remplis d'abord : " + manque.map(c => c.label).join(", "));
      S(`C'est fait : ${D.action}.` + C.map(c => ` ${c.label} : ${val(c.id)}.`).join("") + (pr() ? ` Précision : ${pr()}` : ""));
    }
    if (b.id == "cd-bl") {
      const n = E.findIndex((_, i) => !$("cd-e" + i).classList.contains("fait"));
      S(`Je bloque sur « ${D.action} »` + (n >= 0 ? `, à l'étape ${n + 1} (${E[n].faire})` : "") + "." + (pr() ? ` Ce qui se passe : ${pr()}` : " Aide-moi pas à pas."));
    }
  };
};
