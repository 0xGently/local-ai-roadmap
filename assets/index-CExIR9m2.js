(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e=`local-ai-roadmap-2027-progress`,t=`https://x.com/0xGently`,n=[{key:`general_chat`,label:`Chat model`},{key:`coding`,label:`Coding model`},{key:`image_video`,label:`Image / video`},{key:`voice_stt_tts`,label:`Voice`}],r={"8gb":`8GB`,"16gb":`16GB`,"24gb":`24GB`,"64gb+":`64GB+`},i,a=f(),o=`nvidia_gpu`,s=`16gb`,c={query:``,category:`all`,stage:`all`,vram:`all`,level:`all`},l=!1,u=null,d=0;function f(){return{resources:{},checkpoints:{}}}function p(e,t){return`${e}:${t}`}function m(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`)}function h(e){try{let t=new URL(e);if(t.protocol===`http:`||t.protocol===`https:`)return t.toString()}catch{}return`#`}function g(e){let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?e:new Intl.DateTimeFormat(`en-US`,{month:`long`,day:`numeric`,year:`numeric`,timeZone:`UTC`}).format(t)}function _(e){return e.replaceAll(`_`,` `)}function v(e){return r[e]??e}function y(){try{let t=localStorage.getItem(e);if(!t)return f();let n=JSON.parse(t);return{resources:n.resources??{},checkpoints:n.checkpoints??{}}}catch{return f()}}function b(){localStorage.setItem(e,JSON.stringify(a))}function x(e){let t=0;return e.resources.forEach((n,r)=>{a.resources[p(e.id,r)]&&(t+=1)}),a.checkpoints[e.id]&&(t+=1),t}function S(e){return e.resources.length+1}function C(e){return[...new Set(e)].sort((e,t)=>e.localeCompare(t))}function w(e){let t=[e.title,e.org,e.url,e.category,e.stage,e.level,e.cost,e.note,e.vram_tiers.join(` `),_(e.category)].join(` `).toLowerCase(),n=c.query.trim().toLowerCase();return!(n&&!t.includes(n)||c.category!==`all`&&e.category!==c.category||c.stage!==`all`&&e.stage!==c.stage||c.vram!==`all`&&!e.vram_tiers.includes(c.vram)||c.level!==`all`&&e.level!==c.level)}function T(e,t,n){let r=[`<option value="all">All</option>`];for(let i of e){let e=i===t?` selected`:``;r.push(`<option value="${m(i)}"${e}>${m(n(i))}</option>`)}return r.join(``)}function E(){let e=document.querySelector(`#app`);if(!e)return;let r=document.querySelector(`#catalog-search`),d=document.activeElement===r,f=r?.selectionStart??null;if(e.innerHTML=`
    ${function(){let e=function(){let e=0;for(let t of i.stages)t.resources.forEach((n,r)=>{a.resources[p(t.id,r)]&&(e+=1)}),a.checkpoints[t.id]&&(e+=1);return e}(),t=i.stages.reduce((e,t)=>e+t.resources.length,0)+i.stages.length,n=t===0?0:Math.round(e/t*100);return`
    <div class="progress-bar" role="region" aria-label="Roadmap progress">
      <div class="progress-inner">
        <div class="progress-copy">
          <p class="progress-kicker">Progress</p>
          <p class="progress-stats" aria-live="polite">${e} / ${t} completed · ${n}%</p>
        </div>
        <div class="progress-actions">${l?`<div class="confirm-row">
        <span>Clear all saved progress?</span>
        <button type="button" class="btn-solid" data-action="confirm-reset">Clear progress</button>
        <button type="button" class="btn-ghost" data-action="cancel-reset">Keep progress</button>
      </div>`:u?`<div class="confirm-row">
          <span>Progress cleared.</span>
          <button type="button" class="btn-ghost" data-action="undo-reset">Undo</button>
        </div>`:`<button type="button" class="btn-ghost" data-action="arm-reset">Reset</button>`}</div>
        <div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${e}" aria-label="Combined stage progress">
          <div class="progress-fill" style="width: ${n}%"></div>
        </div>
      </div>
    </div>
  `}()}
    <main id="main">
      ${function(){let e=i.counts;return`
    <header class="hero">
      <div class="wrap hero-grid">
        <figure class="cover-frame">
          <img src="./cover.png" width="1600" height="2000" alt="Book cover: ${m(i.title)} by ${m(i.author)}" />
        </figure>
        <div>
          <p class="kicker">Editorial roadmap · <a href="${t}" target="_blank" rel="noopener noreferrer">${m(i.author)}</a></p>
          <h1>${m(i.title)}</h1>
          <p class="hero-sub">${m(i.subtitle)}</p>
          <p class="hero-meta">
            <span>Updated <strong>${m(g(i.updated_at))}</strong></span>
            <span>Author <a href="${t}" target="_blank" rel="noopener noreferrer"><strong>${m(i.author)}</strong></a></span>
          </p>
          <p class="hero-follow">
            <a class="follow-link" href="${t}" target="_blank" rel="noopener noreferrer">Follow @0xGently on X -></a>
          </p>
          <div class="stat-row">
            <div class="stat"><b>${e.stages}</b><span>Stages</span></div>
            <div class="stat"><b>${e.stage_resources}</b><span>Stage resources</span></div>
            <div class="stat"><b>${e.catalog}</b><span>Catalog items</span></div>
            <div class="stat"><b>${e.vram_tiers}</b><span>VRAM tiers</span></div>
          </div>
        </div>
      </div>
    </header>
  `}()}
      ${function(){let e=i.vram_tiers.find(e=>e.id===s)??i.vram_tiers[0],t=e.hardware.apple_silicon,r=e.hardware.nvidia_gpu,a=o===`apple_silicon`?t:r,c=o===`apple_silicon`?t.memory:r.vram,l=o===`apple_silicon`?e.speed_ballpark.apple_silicon:e.speed_ballpark.nvidia_gpu,u=o===`nvidia_gpu`?` is-active`:``,d=o===`apple_silicon`?` is-active`:``,f=i.vram_tiers.map(e=>{let t=e.id===s?`true`:`false`;return`<button type="button" class="tier-btn" data-tier="${m(e.id)}" aria-pressed="${t}">${m(v(e.id))}</button>`}).join(``),p=n.map(t=>{let n=e.recommended_models[t.key];return`
      <article class="model-card">
        <h4>${m(t.label)}</h4>
        <p class="model-name">${m(n.name)}</p>
        <p class="model-meta">${m(n.org)} · ${m(n.params)} · ${m(n.license)}</p>
        <p>${m(n.fit_note)}</p>
        <a href="${m(h(n.url))}" target="_blank" rel="noopener noreferrer">Open model -></a>
      </article>
    `}).join(``);return`
    <section class="section" id="hardware">
      <div class="wrap">
        <p class="kicker">Hardware picker</p>
        <h2>Match the stack to your machine</h2>
        <p class="section-lead">Choose a VRAM tier and platform. Recommendations below come directly from the verified roadmap data.</p>
        <div class="picker-controls">
          <div class="control-group">
            <p>VRAM tier</p>
            <div class="chip-row" role="group" aria-label="VRAM tier">${f}</div>
          </div>
          <div class="control-group">
            <p>Platform</p>
            <div class="chip-row" role="group" aria-label="Platform">
              <button type="button" class="platform-btn" data-platform="apple_silicon" aria-pressed="${o===`apple_silicon`}">Apple Silicon</button>
              <button type="button" class="platform-btn" data-platform="nvidia_gpu" aria-pressed="${o===`nvidia_gpu`}">NVIDIA GPU</button>
            </div>
          </div>
        </div>
        <div class="stack-panel">
          <h3>${m(e.label)}</h3>
          <p class="stack-summary">${m(e.summary)}</p>
          <div class="hw-grid">
            <article class="hw-card">
              <h4>${o===`apple_silicon`?`Apple Silicon memory`:`NVIDIA VRAM`}</h4>
              <p class="mono">${m(c)}</p>
              <ul class="examples">${a.examples.map(e=>`<li>${m(e)}</li>`).join(``)}</ul>
              <p style="margin-top:8px">${m(a.notes)}</p>
            </article>
            <article class="speed-card">
              <h4>Expected speed</h4>
              <p class="mono">${m(l)}</p>
            </article>
          </div>
          <div class="quant-grid" style="margin-top:12px">
            <article class="quant-card${u}">
              <h4>GGUF quantization</h4>
              <p class="mono">${m(e.quantization.gguf)}</p>
            </article>
            <article class="quant-card${d}">
              <h4>MLX quantization</h4>
              <p class="mono">${m(e.quantization.mlx)}</p>
            </article>
            <article class="quant-card">
              <h4>KV cache tip</h4>
              <p>${m(e.quantization.kv_cache_tip)}</p>
            </article>
          </div>
          <div class="model-grid" style="margin-top:12px">${p}</div>
          <div class="picker-actions">
            <button type="button" class="btn-solid" data-action="filter-hardware">Filter catalog for this hardware</button>
          </div>
        </div>
      </div>
    </section>
  `}()}
      
    <section class="section" id="stages">
      <div class="wrap">
        <p class="kicker">Progression flow</p>
        <h2>Six stages, in order</h2>
        <p class="section-lead">Click any stage to jump straight to it. Check resources and pass each checkpoint as you go.</p>
        <div class="flow-strip">${i.stages.map(e=>{let t=x(e),n=S(e);return`
        <button type="button" class="flow-btn${t===n?` is-complete`:``}" data-scroll-stage="${m(e.id)}">
          <span class="flow-id">${m(e.id)}</span>
          <span class="flow-title">${m(e.title)}</span>
          <span class="flow-state">${t} / ${n}</span>
        </button>
      `}).join(``)}</div>
      </div>
    </section>
  
      
    <section class="section">
      <div class="wrap stage-list">${i.stages.map(e=>{let t=x(e),n=S(e),r=e.resources.map((t,n)=>{let r=p(e.id,n),i=!!a.resources[r];return`
            <li class="resource-item${i?` is-done`:``}">
              <input type="checkbox" id="res-${m(r)}" data-resource="${m(r)}" ${i?`checked`:``} />
              <div>
                <p class="resource-title">
                  <label for="res-${m(r)}">${m(t.title)}</label>
                </p>
                <p class="resource-meta">${m(t.org)} · ${m(_(t.type))}</p>
                <p class="resource-note">${m(t.note)}</p>
              </div>
              <a class="resource-open" href="${m(h(t.url))}" target="_blank" rel="noopener noreferrer">OPEN -></a>
            </li>
          `}).join(``),i=!!a.checkpoints[e.id];return`
        <article class="stage-card" id="stage-${m(e.id)}">
          <div class="stage-head">
            <div>
              <p class="stage-id">Stage ${m(e.id)}</p>
              <h3>${m(e.title)}</h3>
            </div>
            <div class="stage-pills">
              <span class="pill">${m(e.duration)}</span>
              <span class="pill${t===n?` done`:``}">${t} / ${n}</span>
            </div>
          </div>
          <p class="rel-bar">Requires: ${m(e.requires.join(`; `))} -> Unlocks: ${m(e.unlocks)}</p>
          <p class="stage-summary">${m(e.summary)}</p>
          <ul class="resource-list">${r}</ul>
          <div class="checkpoint-box">
            <p>${m(e.checkpoint)}</p>
            <button type="button" class="checkpoint-btn" data-checkpoint="${m(e.id)}" aria-pressed="${i}">
              ${i?`Checkpoint passed`:`I can pass this checkpoint`}
            </button>
          </div>
        </article>
      `}).join(``)}</div>
    </section>
  
      ${function(){let e=C(i.catalog.map(e=>e.category)),t=C(i.catalog.map(e=>e.stage)),n=C(i.catalog.map(e=>e.level)),r=i.vram_tiers.map(e=>e.id),a=i.catalog.filter(w),o=a.map(e=>{let t=`<span class="badge">${m(e.vram_tiers.map(v).join(` · `))}</span>`;return`
        <article class="catalog-card">
          <div>
            <h3>${m(e.title)}</h3>
            <p class="catalog-org">${m(e.org)}</p>
          </div>
          <div class="badge-row">
            <span class="badge">${m(_(e.category))}</span>
            <span class="badge">Stage ${m(e.stage)}</span>
            <span class="badge">${m(e.level)}</span>
            ${t}
            <span class="badge license">${m(e.cost)}</span>
          </div>
          <p class="catalog-note">${m(e.note)}</p>
          <a class="open-link" href="${m(h(e.url))}" target="_blank" rel="noopener noreferrer">OPEN -></a>
        </article>
      `}).join(``);return`
    <section class="section" id="catalog">
      <div class="wrap">
        <p class="kicker">Full catalog</p>
        <h2>All ${i.catalog.length} verified tools and models</h2>
        <p class="section-lead">Search and filter the complete catalog. Every card is rendered from the verified dataset.</p>
        <div class="catalog-toolbar">
          <label>
            <span class="kicker">Search</span>
            <input class="search-input" id="catalog-search" type="search" placeholder="Search title, notes, category, license, org..." value="${m(c.query)}" />
          </label>
          <div class="filter-grid">
            <label>
              <span class="kicker">Category</span>
              <select class="filter-select" id="filter-category">${T(e,c.category,_)}</select>
            </label>
            <label>
              <span class="kicker">Stage</span>
              <select class="filter-select" id="filter-stage">${T(t,c.stage,e=>`Stage ${e}`)}</select>
            </label>
            <label>
              <span class="kicker">VRAM tier</span>
              <select class="filter-select" id="filter-vram">${T(r,c.vram,v)}</select>
            </label>
            <label>
              <span class="kicker">Level</span>
              <select class="filter-select" id="filter-level">${T(n,c.level,e=>e)}</select>
            </label>
          </div>
          <div class="toolbar-row">
            <p class="result-count" id="result-count">Showing ${a.length} of ${i.catalog.length}</p>
            <button type="button" class="btn-ghost" data-action="clear-filters">Clear filters</button>
          </div>
        </div>
        <div class="catalog-grid" id="catalog-grid">
          ${o||`<p class="empty-catalog">No catalog items match these filters.</p>`}
        </div>
      </div>
    </section>
  `}()}
      
    <section class="follow-callout" id="follow">
      <div class="wrap">
        <div class="follow-box">
          <p class="kicker">Stay current</p>
          <h2>More local AI guides, benchmarks, and open-source tools on X.</h2>
          <a class="follow-btn" href="${t}" target="_blank" rel="noopener noreferrer">Follow @0xGently on X -></a>
        </div>
      </div>
    </section>
  
    </main>
    
    <footer class="site-footer">
      <div class="wrap">
        <p class="footer-author">${m(i.title)}</p>
        <p><a href="${t}" target="_blank" rel="noopener noreferrer">${m(i.author)}</a> · Updated ${m(g(i.updated_at))}</p>
        <p>${i.counts.stages} stages · ${i.counts.stage_resources} stage resources · ${i.counts.catalog} catalog items</p>
      </div>
    </footer>
  
  `,d){let e=document.querySelector(`#catalog-search`);e&&(e.focus(),f!==null&&e.setSelectionRange(f,f))}}function D(e){document.getElementById(e)?.scrollIntoView({behavior:`smooth`,block:`start`})}function O(e){let t=e.target;if(!t)return;let n=t.closest(`[data-tier]`);if(n?.dataset.tier){s=n.dataset.tier,E();return}let r=t.closest(`[data-platform]`);if(r?.dataset.platform===`apple_silicon`||r?.dataset.platform===`nvidia_gpu`){o=r.dataset.platform,E();return}let i=t.closest(`[data-scroll-stage]`);if(i?.dataset.scrollStage){D(`stage-${i.dataset.scrollStage}`);return}let p=t.closest(`[data-checkpoint]`);if(p?.dataset.checkpoint){let e=p.dataset.checkpoint;a.checkpoints[e]=!a.checkpoints[e],b(),E();return}let m=t.closest(`[data-action]`)?.dataset.action;if(m===`filter-hardware`)c={...c,vram:s},E(),D(`catalog`);else if(m===`clear-filters`)c={query:``,category:`all`,stage:`all`,vram:`all`,level:`all`},E();else if(m===`arm-reset`)l=!0,u=null,E();else if(m===`cancel-reset`)l=!1,E();else if(m===`confirm-reset`){let e={resources:{...a.resources},checkpoints:{...a.checkpoints}};a=f(),b(),l=!1,function(e){u=e,window.clearTimeout(d),d=window.setTimeout(()=>{u=null,E()},8e3)}(e),E()}else m===`undo-reset`&&u&&(a=u,u=null,window.clearTimeout(d),b(),E())}function k(e){let t=e.target;t&&(t instanceof HTMLInputElement&&t.dataset.resource?(a.resources[t.dataset.resource]=t.checked,b(),E()):t.id===`filter-category`?(c.category=t.value,E()):t.id===`filter-stage`?(c.stage=t.value,E()):t.id===`filter-vram`?(c.vram=t.value,E()):t.id===`filter-level`&&(c.level=t.value,E()))}function A(e){let t=e.target;t?.id===`catalog-search`&&(c.query=t.value,E())}function j(e){if(!e.title||!Array.isArray(e.vram_tiers)||!Array.isArray(e.stages)||!Array.isArray(e.catalog))throw Error(`Roadmap data is missing required fields.`)}(async function(){let e=document.querySelector(`#app`);try{let e=await fetch(`./data.json`);if(!e.ok)throw Error(`Could not load data.json (${e.status}).`);i=await e.json(),j(i),i.vram_tiers.some(e=>e.id===s)||(s=i.vram_tiers[0]?.id??s),a=y(),document.title=i.title,E(),document.addEventListener(`click`,O),document.addEventListener(`change`,k),document.addEventListener(`input`,A)}catch(t){let n=t instanceof Error?t.message:`Could not load the roadmap.`;e&&(e.innerHTML=`<p class="load-error">${m(n)}</p>`)}})();