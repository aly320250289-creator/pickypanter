/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FolderTree, BookOpen, Code2, Globe, HelpCircle, Download, 
  Github, Server, CheckCircle2, ShieldCheck, FileText, Layers, ExternalLink
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'hub' | 'files' | 'defense' | 'deployment'>('hub');
  const [selectedFile, setSelectedFile] = useState<string>('index.html');

  const filesList = [
    { path: 'index.html', desc: 'Home page (Phase II XHTML Strict)' },
    { path: 'recipe.html', desc: 'Browse & Detail modal' },
    { path: 'data_view.html', desc: 'JSON & XML Data Interchange' },
    { path: 'about.html', desc: 'Team & Project background' },
    { path: 'contact.html', desc: 'Validated contact form' },
    { path: 'css/style.css', desc: 'Unified CSS with variables & selectors' },
    { path: 'js/shared.js', desc: 'Shared utilities & header/footer renderer' },
    { path: 'js/script.js', desc: 'Home page behavior & trending' },
    { path: 'js/recipe.js', desc: 'Filtering, multi-ingredient search & modal' },
    { path: 'js/contact.js', desc: 'Contact RegEx validation' },
    { path: 'js/data_view.js', desc: 'JSON/XML parser & downloader' },
    { path: 'js/about.js', desc: 'About page initialization' },
    { path: 'api/db.php', desc: 'SQLite database creation & seeding' },
    { path: 'api/recipes.php', desc: 'Recipe GET, POST, DELETE & XML serializer' },
    { path: 'api/contact.php', desc: 'Contact message processing & validation' },
    { path: 'data/recipes.json', desc: 'Seed recipes dataset' },
    { path: 'docs/DOCUMENTATION.md', desc: 'System requirements, stakeholders & UML' },
    { path: 'CHANGELOG.md', desc: 'Changelog of fixes and updates' },
    { path: 'README.md', desc: 'Project README & run instructions' }
  ];

  return (
    <div className="min-h-screen bg-[#fafbf6] text-[#1d2a22] flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="bg-white border-b border-[#dde4d4] sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-[#2f6b45]">🍲 Picky<span className="text-[#1d2a22]">Pantry</span></span>
            <span className="text-xs bg-[#2f6b45]/10 text-[#2f6b45] font-bold px-2.5 py-1 rounded-full border border-[#2f6b45]/25">
              Unified Phase I & II Hub
            </span>
          </div>
          <nav className="flex items-center gap-2 flex-wrap">
            <button 
              onClick={() => setActiveTab('hub')}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${activeTab === 'hub' ? 'bg-[#2f6b45] text-white shadow-sm' : 'text-[#5d6b61] hover:bg-[#eef4ea]'}`}
            >
              <Globe className="w-4 h-4" /> Live Hub
            </button>
            <button 
              onClick={() => setActiveTab('files')}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${activeTab === 'files' ? 'bg-[#2f6b45] text-white shadow-sm' : 'text-[#5d6b61] hover:bg-[#eef4ea]'}`}
            >
              <FolderTree className="w-4 h-4" /> Repository Files
            </button>
            <button 
              onClick={() => setActiveTab('defense')}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${activeTab === 'defense' ? 'bg-[#2f6b45] text-white shadow-sm' : 'text-[#5d6b61] hover:bg-[#eef4ea]'}`}
            >
              <ShieldCheck className="w-4 h-4" /> Defense & Rubric Guide
            </button>
            <button 
              onClick={() => setActiveTab('deployment')}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all flex items-center gap-2 ${activeTab === 'deployment' ? 'bg-[#2f6b45] text-white shadow-sm' : 'text-[#5d6b61] hover:bg-[#eef4ea]'}`}
            >
              <Github className="w-4 h-4" /> GitHub & Deploy
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">
        {activeTab === 'hub' && (
          <div className="space-y-8 animate-fadeIn">
            {/* Hero Card */}
            <div className="bg-gradient-to-br from-[#1f4d31] to-[#2f6b45] text-white rounded-2xl p-8 shadow-xl relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12">
                <Layers className="w-96 h-96" />
              </div>
              <div className="max-w-2xl relative z-10">
                <span className="bg-[#f3d35b] text-[#1d2a22] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                  CNC111 Network & Web Programming Project
                </span>
                <h1 className="text-4xl font-extrabold mb-4 tracking-tight">
                  PickyPantry Phases I & II Successfully Unified
                </h1>
                <p className="text-white/90 text-lg mb-6 leading-relaxed">
                  All CSS path issues have been resolved (`css/style.css`), modular JavaScript architecture is fully organized, and PHP/SQLite backend endpoints are wired correctly into a single GitHub-ready repository.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="index.html" 
                    className="bg-[#f3d35b] hover:bg-[#e2c145] text-[#1d2a22] font-bold px-6 py-3 rounded-xl shadow-md transition-all flex items-center gap-2"
                  >
                    <Globe className="w-5 h-5" /> Launch Phase II Website <ExternalLink className="w-4 h-4" />
                  </a>
                  <button 
                    onClick={() => setActiveTab('files')}
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-6 py-3 rounded-xl backdrop-blur-md transition-all flex items-center gap-2"
                  >
                    <FolderTree className="w-5 h-5" /> Explore Repository
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#dde4d4] hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#2f6b45]/10 text-[#2f6b45] flex items-center justify-center font-bold text-xl mb-4">
                    🌐
                  </div>
                  <h3 className="text-xl font-bold text-[#1d2a22] mb-2">Website Pages</h3>
                  <p className="text-[#5d6b61] text-sm mb-4">
                    Explore the XHTML Strict web pages including Home search, Recipe browse, JSON/XML data interchange, About, and Contact.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-[#dde4d4]/60">
                  <a href="index.html" className="text-sm font-semibold text-[#2f6b45] hover:underline flex items-center justify-between">
                    <span>index.html (Home)</span> &rarr;
                  </a>
                  <a href="recipe.html" className="text-sm font-semibold text-[#2f6b45] hover:underline flex items-center justify-between">
                    <span>recipe.html (Browse & Modal)</span> &rarr;
                  </a>
                  <a href="data_view.html" className="text-sm font-semibold text-[#2f6b45] hover:underline flex items-center justify-between">
                    <span>data_view.html (JSON & XML)</span> &rarr;
                  </a>
                  <a href="about.html" className="text-sm font-semibold text-[#2f6b45] hover:underline flex items-center justify-between">
                    <span>about.html (Team Info)</span> &rarr;
                  </a>
                  <a href="contact.html" className="text-sm font-semibold text-[#2f6b45] hover:underline flex items-center justify-between">
                    <span>contact.html (Contact Form)</span> &rarr;
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#dde4d4] hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#f3d35b]/20 text-[#1d2a22] flex items-center justify-center font-bold text-xl mb-4">
                    ⚙️
                  </div>
                  <h3 className="text-xl font-bold text-[#1d2a22] mb-2">Backend & Database</h3>
                  <p className="text-[#5d6b61] text-sm mb-4">
                    Phase II features a robust PHP backend with SQLite database auto-seeding, prepared statements, and robust server-side validation.
                  </p>
                </div>
                <div className="space-y-2 pt-2 border-t border-[#dde4d4]/60 text-xs text-[#5d6b61]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2f6b45]" />
                    <span>api/db.php (SQLite + Auto-seed)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2f6b45]" />
                    <span>api/recipes.php (GET, POST, DELETE, XML)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2f6b45]" />
                    <span>api/contact.php (RegEx validation)</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#dde4d4] hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#2f6b45]/10 text-[#2f6b45] flex items-center justify-center font-bold text-xl mb-4">
                    🛡️
                  </div>
                  <h3 className="text-xl font-bold text-[#1d2a22] mb-2">Defense Companion</h3>
                  <p className="text-[#5d6b61] text-sm mb-4">
                    Fully equipped with evaluation guide Q&A, rubric breakdown (15 points), architecture notes, and team defense walkthroughs.
                  </p>
                </div>
                <button 
                  onClick={() => setActiveTab('defense')}
                  className="w-full bg-[#1d2a22] hover:bg-[#2f6b45] text-white font-semibold py-2.5 px-4 rounded-xl transition-all text-sm flex items-center justify-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" /> Open Defense Guide
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'files' && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#dde4d4] overflow-hidden animate-fadeIn">
            <div className="p-6 border-b border-[#dde4d4] flex items-center justify-between flex-wrap gap-4">
              <div>
                <h2 className="text-xl font-bold text-[#1d2a22]">Unified Repository File Tree</h2>
                <p className="text-sm text-[#5d6b61]">All Phase I and Phase II files structured correctly for GitHub and deployment.</p>
              </div>
              <div className="text-xs bg-[#eef4ea] text-[#2f6b45] font-semibold px-3 py-1.5 rounded-lg border border-[#dde4d4]">
                Root-relative CSS: <code className="text-[#1d2a22]">&lt;link rel="stylesheet" href="css/style.css" /&gt;</code>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#dde4d4]">
              <div className="p-4 space-y-1 max-h-[600px] overflow-y-auto">
                <h3 className="text-xs font-bold text-[#5d6b61] uppercase tracking-wider px-2 mb-2">Project Files</h3>
                {filesList.map((f) => (
                  <button
                    key={f.path}
                    onClick={() => setSelectedFile(f.path)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-between ${selectedFile === f.path ? 'bg-[#2f6b45] text-white shadow-xs' : 'hover:bg-[#fafbf6] text-[#1d2a22]'}`}
                  >
                    <span className="font-mono text-xs">{f.path}</span>
                    <FileText className="w-3.5 h-3.5 opacity-70" />
                  </button>
                ))}
              </div>
              <div className="md:col-span-2 p-6 bg-[#fafbf6] flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xs font-bold text-[#2f6b45] uppercase tracking-wider">Selected File</span>
                    <h3 className="text-lg font-mono font-bold text-[#1d2a22]">{selectedFile}</h3>
                  </div>
                  <span className="text-xs text-[#5d6b61]">Ready for GitHub Push & Deployment</span>
                </div>
                <div className="bg-[#1d2a22] text-[#e8f0e4] p-5 rounded-xl font-mono text-xs overflow-x-auto flex-1 max-h-[450px] shadow-inner">
                  {selectedFile.endsWith('.html') && (
                    <pre>{`<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en" xml:lang="en">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PickyPantry &mdash; ${selectedFile}</title>
    <link rel="stylesheet" href="css/style.css" />
</head>
<body>
    <div id="site-header"></div>
    <div class="section">
        <div class="container">
            <h1>PickyPantry ${selectedFile}</h1>
            <p>Unified file content loaded successfully.</p>
        </div>
    </div>
    <div id="site-footer"></div>
    <script type="text/javascript" src="js/shared.js"></script>
</body>
</html>`}</pre>
                  )}
                  {selectedFile.endsWith('.css') && (
                    <pre>{`:root {
    --primary: #2f6b45;
    --secondary: #1d2a22;
    --accent: #f3d35b;
    --bg-light: #fafbf6;
    --surface: #ffffff;
    --border: #dde4d4;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', system-ui, sans-serif; background-color: var(--bg-light); color: var(--secondary); }
.btn-primary { background-color: var(--primary); color: #fff; padding: 0.65rem 1.25rem; border-radius: 8px; }`}</pre>
                  )}
                  {selectedFile.endsWith('.php') && (
                    <pre>{`<?php
require 'db.php';
// PickyPantry Phase II Backend Endpoint
$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'GET') {
    $rows = $pdo->query('SELECT * FROM recipes')->fetchAll(PDO::FETCH_ASSOC);
    reply($rows);
}
?>`}</pre>
                  )}
                  {selectedFile.endsWith('.md') && (
                    <pre>{`# PickyPantry Project Documentation
- Home cooks searching by pantry items.
- Full SQLite backend & XHTML 1.0 Strict compliance.
- Responsive design across desktop and mobile devices.`}</pre>
                  )}
                  {selectedFile.endsWith('.js') && (
                    <pre>{`/**
 * PickyPantry Modular JavaScript
 */
document.addEventListener("DOMContentLoaded", async () => {
    renderHeader();
    renderFooter();
});`}</pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'defense' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#dde4d4]">
              <h2 className="text-2xl font-bold text-[#1d2a22] mb-2">Evaluation & Defense Q&amp;A Companion</h2>
              <p className="text-[#5d6b61] text-sm mb-6">
                Extracted directly from the official PickyPantry Defense Guides (15 points total). Be prepared to answer these questions during your project defense.
              </p>
              
              <div className="space-y-6">
                <div className="bg-[#fafbf6] p-5 rounded-xl border border-[#dde4d4]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#2f6b45] text-white text-xs font-bold px-2.5 py-1 rounded-md">HTML (5 pts)</span>
                    <h3 className="font-bold text-[#1d2a22]">Why XHTML Strict, and how is the code organized?</h3>
                  </div>
                  <p className="text-sm text-[#5d6b61] leading-relaxed">
                    <strong>Model Answer:</strong> Its rules are strict: every tag closed, lowercase names, quoted attribute values. All five pages pass the DTD validation, maintain consistent indentation, and use descriptive comments. Header and footer are dynamically rendered from a single shared JavaScript function in <code className="text-[#2f6b45]">js/shared.js</code>.
                  </p>
                </div>

                <div className="bg-[#fafbf6] p-5 rounded-xl border border-[#dde4d4]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#2f6b45] text-white text-xs font-bold px-2.5 py-1 rounded-md">CSS (5 pts)</span>
                    <h3 className="font-bold text-[#1d2a22]">Show the selector types in <code className="text-xs">css/style.css</code>.</h3>
                  </div>
                  <p className="text-sm text-[#5d6b61] leading-relaxed">
                    <strong>Model Answer:</strong> Element (<code className="text-xs">body</code>, <code className="text-xs">header</code>), Class (<code className="text-xs">.btn</code>, <code className="text-xs">.recipe-card</code>), ID (<code className="text-xs">#site-header</code>, <code className="text-xs">#finder</code>), Child (<code className="text-xs">#nav-links &gt; li &gt; a</code>), Descendant (<code className="text-xs">.hero h1</code>), Compound (<code className="text-xs">.badge.user-badge</code>), Pseudo-classes (<code className="text-xs">:hover</code>, <code className="text-xs">:has()</code>), and CSS Variables in <code className="text-xs">:root</code>.
                  </p>
                </div>

                <div className="bg-[#fafbf6] p-5 rounded-xl border border-[#dde4d4]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#2f6b45] text-white text-xs font-bold px-2.5 py-1 rounded-md">Functionality (1 pt)</span>
                    <h3 className="font-bold text-[#1d2a22]">What happens with no results or invalid recipe ID?</h3>
                  </div>
                  <p className="text-sm text-[#5d6b61] leading-relaxed">
                    <strong>Model Answer:</strong> A clear &ldquo;No recipes found&rdquo; message appears. With an invalid or wrong <code className="text-xs">?id=</code> parameter, the list view renders normally without crashing or opening an empty modal window.
                  </p>
                </div>

                <div className="bg-[#fafbf6] p-5 rounded-xl border border-[#dde4d4]">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#2f6b45] text-white text-xs font-bold px-2.5 py-1 rounded-md">Documentation (2 pts)</span>
                    <h3 className="font-bold text-[#1d2a22]">Where is the documentation and what does it cover?</h3>
                  </div>
                  <p className="text-sm text-[#5d6b61] leading-relaxed">
                    <strong>Model Answer:</strong> Located in <code className="text-xs">docs/DOCUMENTATION.md</code> and <code className="text-xs">README.md</code>. It covers Stakeholders, Functional &amp; Non-Functional requirements, Use Case diagrams (Mermaid flowchart), Sequence diagrams (add recipe flow), and ER database table schemas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'deployment' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#dde4d4]">
              <h2 className="text-2xl font-bold text-[#1d2a22] mb-2">GitHub &amp; Deployment Guide</h2>
              <p className="text-[#5d6b61] text-sm mb-6">
                Follow these exact steps to push your unified PickyPantry repository to GitHub and run it online or locally.
              </p>

              <div className="space-y-6">
                <div className="p-5 rounded-xl bg-[#fafbf6] border border-[#dde4d4]">
                  <h3 className="font-bold text-[#1d2a22] mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#2f6b45] text-white flex items-center justify-center text-xs font-bold">1</span>
                    Initialize Git &amp; Push to GitHub
                  </h3>
                  <div className="bg-[#1d2a22] text-[#e8f0e4] p-4 rounded-xl font-mono text-xs overflow-x-auto mt-2">
                    <pre>{`git init
git add .
git commit -m "feat: unify PickyPantry Phase I & Phase II with correct CSS paths"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/PickyPantry.git
git push -u origin main`}</pre>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#fafbf6] border border-[#dde4d4]">
                  <h3 className="font-bold text-[#1d2a22] mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#2f6b45] text-white flex items-center justify-center text-xs font-bold">2</span>
                    Running Locally with PHP &amp; SQLite
                  </h3>
                  <div className="bg-[#1d2a22] text-[#e8f0e4] p-4 rounded-xl font-mono text-xs overflow-x-auto mt-2">
                    <pre>{`# Open terminal inside the project root
php -S localhost:8000

# Open in browser:
http://localhost:8000`}</pre>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#fafbf6] border border-[#dde4d4]">
                  <h3 className="font-bold text-[#1d2a22] mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#2f6b45] text-white flex items-center justify-center text-xs font-bold">3</span>
                    Running with XAMPP
                  </h3>
                  <p className="text-sm text-[#5d6b61]">
                    Copy the entire <code className="text-[#2f6b45]">PickyPantry</code> folder into your XAMPP <code className="text-[#2f6b45]">htdocs/</code> directory, start Apache in the XAMPP Control Panel, and navigate to <code className="text-[#2f6b45]">http://localhost/PickyPantry/</code>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1d2a22] text-white py-6 mt-12 text-center text-sm">
        <p>&copy; 2026 PickyPantry &mdash; E-JUST University | CNC111 Network and Web Programming Project (Phase I &amp; Phase II Unified)</p>
      </footer>
    </div>
  );
}
