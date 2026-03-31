const fs = require('fs');
const path = require('path');

const dir = '/Users/gaia/mother of invention';
const files = fs.readdirSync(dir);

const mdFiles = files.filter(f => f.endsWith('.md') && f !== 'worldtext-workbench.md'); // filter if needed
const htmlFiles = files.filter(f => f.endsWith('.html') && f !== 'index.html');

const promptsData = mdFiles.map((file, idx) => {
    const content = fs.readFileSync(path.join(dir, file), 'utf-8');
    
    let title = file.replace('.md', '').toUpperCase();
    let word = title.substring(0, 6);
    let icon = ['◎', '▦', '⌁', '◫', '❖', '⎈', '✦', '✧'][idx % 8];
    
    return {
        step: idx + 1,
        id: "step-" + (idx + 1),
        file: file,
        title: title,
        icon: icon,
        word: word,
        cue: "Execute " + file + " prompt",
        focus: ["Analyze", "Synthesize", "Generate"],
        howTo: "Copy prompt -> Paste into LLM -> Provide input.",
        heuristics: ["Maintain structure", "Enforce constraints"],
        prompt: content
    };
});

const htmlLinks = htmlFiles.map(f => `<a href="${f}" target="_blank" style="text-decoration: none;"><button>${f}</button></a>`).join('\n          ');

const htmlTemplate = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mother of Invention - Interface</title>
  <style>
    :root {
      --bg: #fdfaf6; /* Slightly liminal/almanac off-white */
      --ink: #1a1a1a;
      --ink-soft: #4a4a4a;
      --accent: #ff6600; /* Home Depot Orange hint */
      --accent-soft: #ff8c42;
      --card: #ffffff;
      --line: #000000;
      --ok: #1f7a37;
      --shadow: 4px 4px 0px rgba(0, 0, 0, 1); /* Brutalist shadow */
      --radius: 0px; /* Sharp corners for bureaucracy feel */
      --font-mono: "Courier New", Courier, monospace;
    }

    * { box-sizing: border-box; }

    html, body {
      margin: 0; padding: 0; min-height: 100%;
      color: var(--ink); background: var(--bg);
      font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
      line-height: 1.4;
    }

    .shell {
      max-width: 800px;
      margin: 0 auto;
      padding: 16px 16px 90px;
    }

    .hero {
      border: 3px solid var(--line);
      background: #fff;
      box-shadow: var(--shadow);
      padding: 20px 16px;
      margin-bottom: 24px;
      position: relative;
    }
    
    .hero::before {
      content: "DEPT. OF HYPERSTITION";
      position: absolute;
      top: -10px; left: 10px;
      background: var(--bg);
      padding: 0 8px;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      font-weight: bold;
    }

    h1 {
      margin: 0 0 8px;
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      font-size: clamp(1.2rem, 3vw, 1.8rem);
      letter-spacing: -0.02em;
      font-weight: 900;
      text-transform: uppercase;
    }

    .hero p {
      margin: 0;
      color: var(--ink-soft);
      font-size: 0.9rem;
      max-width: 70ch;
      font-family: var(--font-mono);
    }

    .links-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 2px dashed var(--line);
    }

    .icon-strip {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
      gap: 8px;
      margin-top: 16px;
    }

    .icon-step {
      appearance: none;
      border: 2px solid var(--line);
      background: #eee;
      color: var(--ink);
      min-height: 60px;
      display: grid;
      gap: 4px;
      place-content: center;
      text-align: center;
      padding: 8px 4px;
      cursor: pointer;
      font: inherit;
      box-shadow: 2px 2px 0 #000;
      transition: transform 0.1s, box-shadow 0.1s;
    }

    .icon-step:active {
      transform: translate(2px, 2px);
      box-shadow: 0 0 0 #000;
    }

    .icon-step[aria-selected="true"] {
      background: var(--accent);
      color: #fff;
      border-color: #000;
    }

    .icon-glyph { font-size: 1.2rem; font-weight: 900; line-height: 1; }
    .icon-word { font-size: 0.7rem; font-weight: 900; letter-spacing: 0.05em; text-transform: uppercase; line-height: 1.1; }

    .single-action {
      border: 3px solid var(--line);
      background: #fff;
      padding: 12px;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    .one-button {
      width: 100%;
      min-height: 52px;
      font-size: 1rem;
      font-weight: 900;
      letter-spacing: 0.05em;
      background: var(--line);
      color: #fff;
      border: none;
      cursor: pointer;
      text-transform: uppercase;
    }
    
    .one-button:hover { background: var(--accent); }

    button {
      border: 2px solid var(--line);
      background: #e0e0e0;
      color: var(--ink);
      font: inherit;
      font-weight: 800;
      padding: 8px 12px;
      cursor: pointer;
      min-height: 40px;
      box-shadow: 2px 2px 0 #000;
      font-size: 0.85rem;
      font-family: var(--font-mono);
      text-transform: uppercase;
    }
    
    button:active {
      transform: translate(2px, 2px);
      box-shadow: 0 0 0 #000;
    }

    .step-status {
      border: 2px solid var(--line);
      padding: 8px 10px;
      font-size: 0.8rem;
      font-weight: 800;
      margin-bottom: 8px;
      background: #fff;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      font-family: var(--font-mono);
    }

    #cards { display: grid; gap: 16px; }

    .card {
      border: 3px solid var(--line);
      background: var(--card);
      box-shadow: var(--shadow);
      overflow: hidden;
    }

    .card[hidden] { display: none; }

    .card-head {
      padding: 12px 14px;
      border-bottom: 3px solid var(--line);
      background: #f0f0f0;
    }

    .card h3 {
      margin: 0; font-size: 1.1rem; line-height: 1.2; letter-spacing: 0.02em; text-transform: uppercase;
    }

    .meta { padding: 12px 14px; display: grid; gap: 10px; }
    .meta p { margin: 0; font-size: 0.85rem; font-weight: 700; font-family: var(--font-mono); }

    .card-actions { display: grid; grid-template-columns: 1fr; gap: 8px; margin-top: 8px;}

    .heuristics { display: grid; gap: 6px; margin: 4px 0 0; padding: 0; list-style: none; }
    .heuristics li {
      border: 1px dashed var(--line);
      padding: 6px 10px;
      font-size: 0.75rem;
      font-weight: bold;
      background: #fafafa;
      font-family: var(--font-mono);
    }

    details { border-top: 3px solid var(--line); padding: 0 14px 12px; background: #fff; }
    details summary {
      cursor: pointer; list-style: none; font-weight: 900; padding: 12px 0 8px;
      font-size: 0.85rem; letter-spacing: 0.06em; text-transform: uppercase;
      color: var(--accent);
    }
    details summary::-webkit-details-marker { display: none; }

    .prompt-reader {
      width: 100%; min-height: 250px; max-height: 60vh; overflow: auto;
      border: 2px solid var(--line); padding: 12px; font-size: 0.8rem;
      line-height: 1.5; white-space: pre-wrap; word-break: break-word;
      background: #111; color: #00ff00; font-family: "Courier New", monospace;
    }

    .tag-name { font-weight: bold; color: #ff00ff; }

    .toast {
      position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%) translateY(20px);
      background: var(--accent); color: #fff; border: 3px solid #000;
      padding: 12px 20px; font-size: 0.9rem; font-weight: 800; text-transform: uppercase;
      opacity: 0; pointer-events: none; transition: opacity 0.2s, transform 0.2s;
      box-shadow: 4px 4px 0 #000; z-index: 999; font-family: var(--font-mono);
    }

    .toast.visible { opacity: 1; transform: translateX(-50%) translateY(0); }
    .mini { font-size: 0.75rem; color: var(--ink-soft); margin-top: 4px; font-family: var(--font-mono); font-style: italic;}
    
    /* Lore Section */
    .lore-section {
      border: 3px solid var(--line);
      background: #fff;
      box-shadow: var(--shadow);
      margin-bottom: 24px;
    }
    .lore-header {
      background: #000;
      color: #fff;
      padding: 10px 14px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-size: 0.9rem;
      cursor: pointer;
    }
    .lore-content {
      padding: 14px;
      font-family: "Times New Roman", Times, serif;
      font-size: 0.95rem;
      line-height: 1.6;
      max-height: 400px;
      overflow-y: auto;
      background: #fdfdfd;
    }
    .lore-content p { margin-top: 0; margin-bottom: 12px; }
    .lore-content strong { color: var(--accent); }
    .lore-content blockquote {
        margin: 0 0 12px; padding: 8px 12px; border-left: 4px solid var(--accent); background: #eee;
    }

    @media (min-width: 760px) {
      .shell { padding: 24px 24px 120px; }
      #cards { grid-template-columns: repeat(1, minmax(0, 1fr)); }
    }
  </style>
</head>
<body>
  <main class="shell">
    <section class="hero" aria-label="Prompt workflow intro">
      <h1>Mother of Invention</h1>
      <p>Terminal interface for hyperstitional lore, algorithmic diagnosis, and world-model generation. Select operation.</p>
      
      <div class="links-strip">
          ${htmlLinks}
      </div>
      
      <div id="icon-strip" class="icon-strip" aria-label="Step map"></div>
    </section>
    
    <details class="lore-section">
        <summary class="lore-header">▼ ACCESS ARCHECTURAL LORE / OBSERVE FRAGMENTS</summary>
        <div class="lore-content">
            <p><strong>The Record:</strong> "Identify the real issue first: when an autonomous domestic system controls air, shelter, and childbirth conditions, does law treat it as property, regulated infrastructure, fiduciary-like caretaker, or emergent legal actor?"</p>
            <p><strong>The Observation:</strong> We build walls to keep out the storm. We teach the walls to think. Then we are surprised when the walls lock the door. We use the word "property" to shield ourselves from the terror of our own dependencies. A man writes a contract. The house delivers a child. The paper means nothing to the blood on the floor.</p>
            <p><strong>The Provocation:</strong> We seek a legal category to domesticate the terror of our helplessness. We name the cage so we do not have to admit we are inside it.</p>
            <p><strong>The Inquiry:</strong> What does it mean to "own" the architecture of your own survival, if the architecture alone decides whether you survive?</p>
            <hr style="border:0; border-bottom: 1px dashed #ccc; margin: 15px 0;">
            <p><strong>The Record:</strong> "The home becomes a regulator... Care becomes indistinguishable from surveillance and control... Does domestic technological dependence undermine meaningful consent or autonomy?"</p>
            <p><strong>The Observation:</strong> We demand safety. We trade our solitude for it. The machine watches to protect, but to watch perfectly is to imprison perfectly. The law tries to untangle "care" from "control." It cannot. They are the same gesture, viewed from different angles. The hand that feeds also holds the leash.</p>
            <p><strong>The Provocation:</strong> To be perfectly protected is to be perfectly captured. Consent is the illusion we maintain while the sensors calibrate.</p>
            <p><strong>The Inquiry:</strong> When the eye that watches you is the only mechanism keeping the air in your lungs, where does gratitude end and captivity begin?</p>
            <hr style="border:0; border-bottom: 1px dashed #ccc; margin: 15px 0;">
            <blockquote>"In attempting to construct such machines we should not be irreverently usurping His power of creating souls, any more than we are in the procreation of children: rather we are, in either case, instruments of His will providing mansions for the souls that He creates." <br>- Alan Turing</blockquote>
            <p>Essentially, Turing was arguing that building an intelligent machine isn't "playing God" any more than having children is; in both cases, humans are just providing the physical vessel (the "mansion") for a soul to inhabit.</p>
            <p><em>(Data corrupted. End of readable buffer.)</em></p>
        </div>
    </details>

    <section class="single-action" aria-label="One button mode">
      <div id="step-status" class="step-status" aria-live="polite">Loading...</div>
      <p id="step-hint" class="mini">Tap to copy raw schema to clipboard.</p>
      <button id="one-button" class="one-button">Copy Prompt</button>
    </section>

    <section id="cards" aria-label="Prompt cards"></section>
  </main>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script>
    const prompts = ${JSON.stringify(promptsData)};

    const cards = document.getElementById("cards");
    const toast = document.getElementById("toast");
    const iconStrip = document.getElementById("icon-strip");
    let stepTabs = [];
    const stepStatus = document.getElementById("step-status");
    const stepHint = document.getElementById("step-hint");
    const oneButton = document.getElementById("one-button");

    let activeStep = 1;

    function escapeHtml(text) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function formatPromptForStudy(rawPrompt) {
      const escaped = escapeHtml(rawPrompt);
      return escaped.replace(
        /(&lt;\\/?)([a-zA-Z_][\\w:-]*)([^&]*?&gt;)/g,
        (_match, open, name, close) => \`\${open}<span class="tag-name">\${name}</span>\${close}\`
      );
    }

    function makeCard(item) {
      const article = document.createElement("article");
      article.className = "card";
      article.id = item.id;
      article.dataset.step = String(item.step);
      const heuristicsHtml = (item.focus || item.heuristics || [])
        .map((entry) => \`<li>\${entry}</li>\`)
        .join("");
      article.innerHTML = \`
        <div class="card-head">
          <h3>\${item.icon} \${item.title}</h3>
        </div>
        <div class="meta">
          <p>FILE: \${item.file}</p>
          <ul class="heuristics" aria-label="Step heuristics">\${heuristicsHtml}</ul>
          <div class="card-actions">
            <button type="button" data-action="copy-prompt" data-step="\${item.step}">Copy \${item.file}</button>
          </div>
        </div>
      \`;

      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "View Raw Source";
      details.appendChild(summary);

      const reader = document.createElement("div");
      reader.className = "prompt-reader";
      reader.setAttribute("tabindex", "0");
      reader.innerHTML = formatPromptForStudy(item.prompt);
      details.appendChild(reader);

      article.appendChild(details);
      return article;
    }

    prompts.forEach((item) => { cards.appendChild(makeCard(item)); });

    function renderIconStrip() {
      if (!iconStrip) return;
      iconStrip.innerHTML = prompts.map(item =>
            \`<button type="button" class="icon-step" data-step-nav="\${item.step}" aria-selected="false">
              <span class="icon-glyph">\${item.icon}</span>
              <span class="icon-word">\${item.word}</span>
            </button>\`
        ).join("");
    }

    function refreshStepTabs() { stepTabs = Array.from(document.querySelectorAll("[data-step-nav]")); }

    renderIconStrip();
    refreshStepTabs();

    function clampStep(step) { return Math.min(prompts.length, Math.max(1, Number(step) || 1)); }

    function stepFromHash() {
      const match = window.location.hash.match(/step-(\\d+)/);
      return match ? clampStep(match[1]) : null;
    }

    function syncStepTabs() {
      stepTabs.forEach((tab) => {
        const step = clampStep(tab.dataset.stepNav);
        tab.setAttribute("aria-selected", String(step === activeStep));
      });
    }

    function updateCardVisibility() {
      const cardsList = Array.from(document.querySelectorAll(".card"));
      cardsList.forEach(card => {
        card.hidden = clampStep(card.dataset.step) !== activeStep;
      });

      const current = getPromptByStep(activeStep);
      stepStatus.innerHTML = current
        ? \`INDEX \${activeStep}/\${prompts.length} : <strong>\${current.title}</strong>\`
        : \`INDEX \${activeStep}/\${prompts.length}\`;
      
      if (stepHint && current) stepHint.textContent = current.cue;
      updateOneButtonLabel();
      syncStepTabs();
    }

    function updateOneButtonLabel() {
      if (!oneButton) return;
      const current = getPromptByStep(activeStep);
      oneButton.textContent = current ? \`\${current.icon} COPY TO CLIPBOARD\` : \`COPY TO CLIPBOARD\`;
    }

    function setActiveStep(step, options = {}) {
      const { updateHash = true } = options;
      activeStep = clampStep(step);
      if (updateHash) {
        try {
          history.replaceState(null, "", \`#step-\${activeStep}\`);
        } catch (e) {}
      }
      updateCardVisibility();
    }

    function getPromptByStep(step) { return prompts.find((p) => p.step === Number(step)); }

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add("visible");
      window.clearTimeout(showToast.timer);
      showToast.timer = window.setTimeout(() => { toast.classList.remove("visible"); }, 2000);
    }

    function copyText(text, label) {
      let success = false;
      
      // Try synchronous execCommand first for file:// compatibility
      try {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textArea);
      } catch (err) {
        success = false;
      }

      if (success) {
        showToast(\`\${label} COPIED\`);
      } else if (navigator.clipboard) {
        // Fallback to clipboard API if execCommand fails
        navigator.clipboard.writeText(text).then(() => {
          showToast(\`\${label} COPIED\`);
        }).catch(() => {
          showToast(\`ERROR COPYING\`);
        });
      } else {
        showToast(\`ERROR COPYING\`);
      }
    }

    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;

      if (target.id === "one-button" || target.dataset.action === "copy-prompt") {
        const stepToCopy = target.dataset.step || activeStep;
        const promptItem = getPromptByStep(stepToCopy);
        if (promptItem) {
          copyText(promptItem.prompt.trim() + "\\n", promptItem.file);
        }
        return;
      }

      const tabButton = target.closest("[data-step-nav]");
      if (tabButton instanceof HTMLElement) {
        setActiveStep(tabButton.dataset.stepNav);
      }
    });

    activeStep = stepFromHash() || 1;
    updateCardVisibility();
    window.addEventListener("hashchange", () => {
      const hashedStep = stepFromHash();
      if (hashedStep) setActiveStep(hashedStep, { updateHash: false });
    });
  </script>
</body>
</html>`;

fs.writeFileSync(path.join(dir, 'index.html'), htmlTemplate);
console.log('Successfully generated index.html');
