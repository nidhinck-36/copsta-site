<!DOCTYPE html>
<html lang="ml">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="CopsTA is a smart tool built to streamline TA/DA bill calculation and Tour Note generation for Kerala Police. കേരള പോലീസിലെ TA/DA ബിൽ കണക്കുകൂട്ടലും ടൂർ നോട്ടും എളുപ്പത്തിൽ തയ്യാറാക്കാൻ സഹായിക്കുന്ന സ്മാർട്ട് ടൂൾ." />
  <meta name="keywords" content="CopsTA, Kerala Police, TA DA bill calculation, Tour Note generation, Travelling Allowance, nidhinck-36, copsta-releases, കേരള പോലീസ്, TA ബിൽ, ടൂർ നോട്ട്" />
  <meta property="og:title" content="CopsTA — Kerala Police TA/DA Bill & Tour Note Tool" />
  <meta property="og:description" content="CopsTA is a smart tool built to streamline TA/DA bill calculation and Tour Note generation for Kerala Police." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://github.com/nidhinck-36/copsta-releases/latest" />
  <title>CopsTA — Kerala Police TA/DA Bill & Tour Note Tool</title>
  <style>
    :root {
      --bg: #0b1120;
      --card: #131c31;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #38bdf8;
      --accent-dark: #0284c7;
      --border: #1e293b;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Noto Sans Malayalam", system-ui, -apple-system, Arial, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.7;
    }

    .container {
      max-width: 940px;
      margin: 0 auto;
      padding: 0 20px;
    }

    header {
      padding: 64px 0 48px;
      text-align: center;
      border-bottom: 1px solid var(--border);
    }

    .badge {
      display: inline-block;
      background: rgba(56, 189, 248, 0.14);
      color: var(--accent);
      padding: 5px 14px;
      border-radius: 999px;
      font-size: 0.85rem;
      margin-bottom: 16px;
      border: 1px solid rgba(56, 189, 248, 0.3);
    }

    h1 {
      font-size: 2.5rem;
      margin-bottom: 14px;
      letter-spacing: -0.5px;
    }

    .subtitle {
      color: var(--muted);
      max-width: 680px;
      margin: 0 auto 28px;
      font-size: 1.05rem;
    }

    .actions {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn {
      display: inline-block;
      padding: 12px 22px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: 0.2s ease;
    }

    .btn-primary {
      background: var(--accent);
      color: #082f49;
    }

    .btn-primary:hover {
      background: var(--accent-dark);
      color: #fff;
    }

    .btn-secondary {
      background: var(--card);
      color: var(--text);
      border: 1px solid #334155;
    }

    .btn-secondary:hover {
      border-color: var(--accent);
    }

    section {
      padding: 48px 0;
      border-bottom: 1px solid var(--border);
    }

    h2 {
      font-size: 1.5rem;
      margin-bottom: 20px;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px;
    }

    .card {
      background: var(--card);
      border: 1px solid #1e293b;
      border-radius: 12px;
      padding: 22px;
    }

    .card h3 {
      font-size: 1.1rem;
      margin-bottom: 8px;
      color: var(--accent);
    }

    .card p {
      color: var(--muted);
      font-size: 0.95rem;
    }

    .faq-item {
      margin-bottom: 18px;
      background: var(--card);
      border: 1px solid #1e293b;
      border-radius: 10px;
      padding: 16px 20px;
    }

    .faq-item strong {
      display: block;
      margin-bottom: 6px;
      color: var(--text);
    }

    .faq-item span {
      color: var(--muted);
      font-size: 0.95rem;
    }

    footer {
      padding: 28px 0;
      text-align: center;
      color: var(--muted);
      font-size: 0.9rem;
    }

    footer a {
      color: var(--accent);
      text-decoration: none;
    }
  </style>
</head>
<body>
  <header>
    <div class="container">
      <div class="badge">Kerala Police Utility • Latest Release</div>
      <h1>CopsTA</h1>
      <p class="subtitle">
        CopsTA is a smart tool built to streamline TA/DA bill calculation and Tour Note generation for Kerala Police.
      </p>
      <div class="actions">
        <a class="btn btn-primary" href="https://github.com/nidhinck-36/copsta-releases/latest" target="_blank" rel="noopener">Latest Release ഡൗൺലോഡ് ചെയ്യുക</a>
        <a class="btn btn-secondary" href="#features">സവിശേഷതകൾ കാണുക</a>
      </div>
    </div>
  </header>

  <main class="container">
    <section id="features">
      <h2>പ്രധാന സവിശേഷതകൾ (Key Features)</h2>
      <div class="grid">
        <div class="card">
          <h3>TA/DA Bill Calculation</h3>
          <p>യാത്രാബത്ത / ദിനബത്ത കണക്കുകൂട്ടലുകൾ വേഗത്തിലും കൃത്യതയോടെയും പൂർത്തിയാക്കാൻ സഹായിക്കുന്നു.</p>
        </div>
        <div class="card">
          <h3>Tour Note Generation</h3>
          <p>ഡ്യൂട്ടി വിവരങ്ങൾക്കനുസരിച്ച് Tour Note എളുപ്പത്തിൽ തയ്യാറാക്കാൻ സൗകര്യമൊരുക്കുന്നു.</p>
        </div>
        <div class="card">
          <h3>Time-Saving Workflow</h3>
          <p>കേരള പോലീസ് ഉദ്യോഗസ്ഥരുടെ ദൈനംദിന ബിൽ തയ്യാറാക്കൽ ജോലികൾ ലളിതവും വേഗതയേറിയതുമാക്കുന്നു.</p>
        </div>
      </div>
    </section>

    <section id="download">
      <h2>ഡൗൺലോഡ് & അപ്‌ഡേറ്റുകൾ</h2>
      <div class="card">
        <h3>ഏറ്റവും പുതിയ പതിപ്പ് (Latest Release)</h3>
        <p>
          CopsTA-യുടെ ഏറ്റവും പുതിയ റിലീസും ഇൻസ്റ്റാളേഷൻ ഫയലുകളും താഴെയുള്ള ഔദ്യോഗിക GitHub ലിങ്ക് വഴി ലഭ്യമാണ്:
        </p>
        <br />
        <a class="btn btn-primary" href="https://github.com/nidhinck-36/copsta-releases/latest" target="_blank" rel="noopener">Open CopsTA Latest Release</a>
      </div>
    </section>

    <section id="faq">
      <h2>പതിവ് ചോദ്യങ്ങൾ (FAQ)</h2>
      <div class="faq-item">
        <strong>CopsTA എന്തിനാണ് ഉപയോഗിക്കുന്നത്?</strong>
        <span>CopsTA is a smart tool built to streamline TA/DA bill calculation and Tour Note generation for Kerala Police.</span>
      </div>
      <div class="faq-item">
        <strong>ഏറ്റവും പുതിയ അപ്‌ഡേറ്റ് എവിടെനിന്ന് ലഭിക്കും?</strong>
        <span>ഔദ്യോഗിക GitHub റിലീസ് പേജിൽ (<a href="https://github.com/nidhinck-36/copsta-releases/latest" target="_blank" rel="noopener" style="color: var(--accent);">copsta-releases/latest</a>) പുതിയ പതിപ്പുകൾ ലഭ്യമാകും.</span>
      </div>
    </section>
  </main>

  <footer>
    <div class="container">
      <p>© 2026 CopsTA. Hosted on <a href="https://pages.github.com/" target="_blank" rel="noopener">GitHub Pages</a> • <a href="https://github.com/nidhinck-36/copsta-releases/latest" target="_blank" rel="noopener">GitHub Release</a></p>
    </div>
  </footer>
</body>
</html>
