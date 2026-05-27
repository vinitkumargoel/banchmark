#!/usr/bin/env python3
"""Generate a self-contained benchmark publishing page (index.html).

Single refined "Workbench" layout: file tree + markdown viewer + LLM agent
panel. Restrained, monochrome, single-accent. Embeds START.md, PROPMT.md and
tasks/*.md, and scans ../banchmark for one folder per agent. Agent outputs are
listed as metadata cards only -- the builds themselves are NOT rendered.
"""
import os, json

ROOT = os.path.dirname(os.path.abspath(__file__))
BENCH = os.path.normpath(os.path.join(ROOT, "..", "banchmark"))
OUT = os.path.join(ROOT, "index.html")

FILE_PATHS = ["START.md", "PROPMT.md", "tasks/README.md"]
task_files = sorted(
    f for f in os.listdir(os.path.join(ROOT, "tasks"))
    if f.endswith(".md") and f != "README.md"
)
FILE_PATHS += [f"tasks/{f}" for f in task_files]

files = {}
for rel in FILE_PATHS:
    p = os.path.join(ROOT, rel)
    if os.path.exists(p):
        with open(p, "r", encoding="utf-8") as fh:
            files[rel] = fh.read()

META = {
    "deepseek_v4_flash":            ("DeepSeek V4 Flash", "DeepSeek", "baseline"),
    "deepseek_v4_flash_complex":    ("DeepSeek V4 Flash", "DeepSeek", "complex"),
    "deepseek_v4_flash_complex_v2": ("DeepSeek V4 Flash", "DeepSeek", "complex v2"),
    "deepseek_v4_pro_complex_v2":   ("DeepSeek V4 Pro",   "DeepSeek", "complex v2"),
    "gemini_auto_complex":          ("Gemini (auto)",     "Google",   "complex"),
    "gemma4:31b":                   ("Gemma 4 · 31B",     "Google",   "local"),
    "GPT_5.3_complex":              ("GPT-5.3",           "OpenAI",   "complex"),
    "GPT_5.3_spark_complex":        ("GPT-5.3 Spark",     "OpenAI",   "complex"),
    "GPT_5.4_complex":              ("GPT-5.4",           "OpenAI",   "complex"),
    "GPT_5.4_mini_complex":         ("GPT-5.4 Mini",      "OpenAI",   "complex"),
    "GPT_5.5_complex":              ("GPT-5.5",           "OpenAI",   "complex"),
    "minimax_m2.5":                 ("MiniMax M2.5",      "MiniMax",  "—"),
    "opus_4.7_complex":             ("Claude Opus 4.7",   "Anthropic","complex"),
    "qwen3.6:35b":                  ("Qwen 3.6 · 35B",    "Alibaba",  "local"),
    "sonnet_4.6_complex":           ("Claude Sonnet 4.6", "Anthropic","complex"),
}
PRUNE = {"node_modules", ".git", "dist", ".next", ".turbo", ".cache", ".vite"}


def count_files(path):
    n = 0
    for root, dirs, fs in os.walk(path):
        dirs[:] = [d for d in dirs if d not in PRUNE]
        n += sum(1 for f in fs if not f.startswith("."))
    return n


def detect_output(agent_dir, entries):
    for cand in ("helixgrc", "ledgerops"):
        if cand in entries and os.path.isdir(os.path.join(agent_dir, cand)):
            return cand
    if "index.html" in entries and os.path.isdir(os.path.join(agent_dir, "src")):
        return "."
    for e in entries:
        p = os.path.join(agent_dir, e)
        if os.path.isdir(p) and e not in ({"tasks"} | PRUNE | {".claude"}):
            return e
    return None


agents = []
if os.path.isdir(BENCH):
    for name in sorted(os.listdir(BENCH)):
        full = os.path.join(BENCH, name)
        if not os.path.isdir(full):
            continue
        key = name.strip()
        display, provider, variant = META.get(key, (key, "Unknown", "—"))
        entries = os.listdir(full)
        out = detect_output(full, entries)
        if out is None:
            file_count, status, out_label = 0, "empty", "—"
        else:
            target = full if out == "." else os.path.join(full, out)
            file_count = count_files(target)
            status = "complete" if file_count > 8 else "partial"
            out_label = "(root)/" if out == "." else f"{out}/"
        agents.append({
            "id": key, "folder": name, "name": display, "provider": provider,
            "variant": variant, "output": out_label, "files": file_count, "status": status,
        })

files_json = json.dumps(files, ensure_ascii=False).replace("</", "<\\/")
agents_json = json.dumps(agents, ensure_ascii=False).replace("</", "<\\/")

TEMPLATE = r"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HelixGRC Benchmark — Agent Workbench</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Spectral:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<style>
:root{
  --font-sans:"IBM Plex Sans",ui-sans-serif,system-ui,-apple-system,sans-serif;
  --font-serif:"Spectral","Iowan Old Style","Charter",Georgia,serif;
  --font-mono:"IBM Plex Mono",ui-monospace,"SF Mono",Menlo,monospace;

  --paper:#f6f7f9; --surface:#ffffff; --surface-2:#eef0f3; --surface-3:#e6e9ef;
  --ink:#16181d; --ink-2:#454c58; --ink-3:#868d9b; --ink-4:#b3b9c4;
  --line:#e9ebf0; --line-2:#dadee5; --line-strong:#c5cbd4;

  --accent:#8a2d2b; --accent-2:#a23a35; --sel:#edeff3; --sel-line:#cfd4dd;
  --ring:#3a4a63; --shadow:0 1px 2px rgba(20,24,33,.05);

  --code:#5a4e6b;            /* muted plum for code/ids, single quiet hue */
}
html[data-theme="dark"]{
  --paper:#0b0d11; --surface:#13151a; --surface-2:#191c23; --surface-3:#222732;
  --ink:#edeff4; --ink-2:#a3abb8; --ink-3:#6f7785; --ink-4:#4f5765;
  --line:#202531; --line-2:#2d3340; --line-strong:#3d4452;

  --accent:#cf7d6e; --accent-2:#dc8b7c; --sel:#1b1f28; --sel-line:#333a47;
  --ring:#9fb2cc; --shadow:0 1px 2px rgba(0,0,0,.45);
  --code:#b7a7cc;
}
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font-sans);
  font-size:13px;line-height:1.5;-webkit-font-smoothing:antialiased;
  font-feature-settings:"tnum";letter-spacing:-.003em}
button{font-family:inherit;color:inherit;cursor:pointer;border:0;background:none}
::selection{background:var(--sel)}
:focus-visible{outline:1.5px solid var(--ring);outline-offset:1px;border-radius:3px}
.mono{font-family:var(--font-mono);font-variant-numeric:tabular-nums}
.ovl{font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:var(--ink-3);font-weight:500}
.app{display:flex;flex-direction:column;height:100vh;overflow:hidden}
.rule{height:2px;flex:0 0 2px;background:var(--accent)}

/* ---------------- topbar ---------------- */
.topbar{display:flex;align-items:center;gap:16px;height:58px;flex:0 0 58px;
  padding:0 20px;background:var(--surface);border-bottom:1px solid var(--line-2)}
.brand{display:flex;align-items:center;gap:12px}
.brand .glyph{width:26px;height:26px;color:var(--accent)}
.brand .glyph svg{width:26px;height:26px}
.brand .txt{display:flex;flex-direction:column;line-height:1.1}
.brand .mark{font-family:var(--font-serif);font-weight:600;font-size:18px;letter-spacing:-.01em}
.brand .mark b{color:var(--accent);font-weight:600}
.brand .sub{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-3);margin-top:2px}
.topmeta{margin-left:auto;display:flex;align-items:center;gap:18px}
.topmeta .stat{font-family:var(--font-mono);font-size:11px;color:var(--ink-3)}
.topmeta .stat b{color:var(--ink-2);font-weight:500}
.iconbtn{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;
  border:1px solid var(--line-2);color:var(--ink-2);transition:.14s}
.iconbtn:hover{background:var(--surface-2);color:var(--ink);border-color:var(--line-strong)}
.iconbtn svg{width:16px;height:16px}

/* ---------------- layout ---------------- */
.stage{flex:1;min-height:0;display:grid;
  grid-template-columns:260px minmax(0,1fr) 340px;background:var(--surface)}
.col{display:flex;flex-direction:column;min-height:0;min-width:0}
.panehead{display:flex;align-items:center;height:44px;flex:0 0 44px;padding:0 16px;
  border-bottom:1px solid var(--line);gap:8px}
.panehead .badge{margin-left:auto;font-family:var(--font-mono);font-size:10px;color:var(--ink-3)}

/* ---------------- tree ---------------- */
.tree-col{background:var(--surface-2);border-right:1px solid var(--line-2)}
.tree{flex:1;overflow:auto;list-style:none;margin:0;padding:10px 10px 20px}
.tree li{list-style:none}
.row{position:relative;display:flex;align-items:center;gap:9px;width:100%;padding:7px 10px;
  border-radius:6px;font-size:13px;color:var(--ink-2);text-align:left;transition:background .1s,color .1s}
.row:hover{background:var(--surface-3);color:var(--ink)}
.row .ic{width:15px;height:15px;flex:0 0 15px;color:var(--ink-3)}
.row .ic svg{width:15px;height:15px;display:block}
.row.file.active{background:var(--surface);color:var(--ink);font-weight:500;box-shadow:var(--shadow)}
.row.file.active::before{content:"";position:absolute;left:-10px;top:7px;bottom:7px;width:2px;
  background:var(--accent)}
.row.file.active .ic{color:var(--accent)}
.row .chev{width:13px;height:13px;color:var(--ink-4);transition:transform .14s}
.row .chev.open{transform:rotate(90deg)}
.row .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .sz{font-family:var(--font-mono);font-size:9.5px;color:var(--ink-4);opacity:0;transition:.12s}
.row:hover .sz{opacity:1}
.children{list-style:none;margin:2px 0 4px 13px;padding-left:9px;border-left:1px solid var(--line-2)}
.treefoot{flex:0 0 auto;padding:12px 16px;border-top:1px solid var(--line-2);
  font-family:var(--font-mono);font-size:10px;color:var(--ink-3);letter-spacing:.02em}

/* ---------------- editor ---------------- */
.editor{background:var(--surface);min-width:0;border-right:1px solid var(--line-2)}
.editor .panehead{padding-right:12px}
.tab{display:inline-flex;align-items:center;gap:9px;font-size:13px;color:var(--ink)}
.tab .tnm{font-family:var(--font-mono);font-size:12.5px}
.tab .tdot{width:6px;height:6px;border-radius:50%;background:var(--accent)}
.tab-actions{margin-left:auto;display:flex;align-items:center;gap:10px}
.seg{display:flex;border:1px solid var(--line-2);border-radius:7px;overflow:hidden}
.seg button{padding:6px 14px;font-size:11.5px;color:var(--ink-3);transition:.12s}
.seg button:hover{color:var(--ink)}
.seg button.active{background:var(--ink);color:var(--surface)}
.seg button+button{border-left:1px solid var(--line-2)}
.linkbtn{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--ink-3);
  padding:6px 8px;border-radius:6px;transition:.12s}
.linkbtn:hover{color:var(--ink);background:var(--surface-2)}
.linkbtn.done{color:var(--accent)}
.linkbtn svg{width:13px;height:13px}
.subbar{display:flex;align-items:center;height:32px;flex:0 0 32px;padding:0 18px;
  border-bottom:1px solid var(--line);font-family:var(--font-mono);font-size:10.5px;color:var(--ink-3)}
.subbar .sep{margin:0 7px;color:var(--ink-4)}
.subbar .meta{margin-left:auto;display:flex;gap:16px}
.editor-body{flex:1;min-height:0;overflow:auto}

.src{display:grid;grid-template-columns:auto 1fr;min-height:100%}
.gutter{font-family:var(--font-mono);font-size:12px;line-height:1.75;text-align:right;
  color:var(--ink-4);padding:20px 16px 64px;user-select:none;white-space:pre;
  border-right:1px solid var(--line)}
.code{font-family:var(--font-mono);font-size:12.5px;line-height:1.75;color:var(--ink-2);
  padding:20px 24px 64px;white-space:pre;tab-size:2;overflow-x:auto}
.code .mk{color:var(--ink-4)}
.code .hd{color:var(--ink);font-weight:600}
.code .dim{color:var(--ink-3)}
.code .cd{color:var(--code)}

/* rendered markdown */
.md{max-width:74ch;margin:0 auto;padding:44px 8px 96px;color:var(--ink);font-size:14.5px;line-height:1.78}
.md h1,.md h2,.md h3,.md h4{font-family:var(--font-serif);font-weight:600;line-height:1.24;
  letter-spacing:-.012em;margin:1.9em 0 .55em}
.md h1{font-size:31px;margin-top:.1em;padding-bottom:.34em;border-bottom:1px solid var(--line-2)}
.md h1::after{content:"";display:block;width:46px;height:2px;background:var(--accent);margin-top:.34em}
.md h2{font-size:21px;padding-bottom:.2em;border-bottom:1px solid var(--line)}
.md h3{font-size:16.5px}.md h4{font-size:14px;color:var(--ink-2)}
.md p{margin:.85em 0}
.md a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--line-strong);
  text-underline-offset:2px}
.md a:hover{text-decoration-color:var(--accent)}
.md strong{font-weight:600}
.md em{font-style:italic}
.md code{font-family:var(--font-mono);font-size:.85em;background:var(--surface-2);
  border:1px solid var(--line-2);padding:.08em .4em;border-radius:4px;color:var(--code)}
.md pre.cb{background:var(--surface-2);border:1px solid var(--line-2);border-radius:8px;
  padding:15px 17px;overflow-x:auto;margin:1.15em 0}
.md pre.cb code{background:none;border:0;padding:0;color:var(--ink-2);font-size:12.5px;line-height:1.62}
.md ul,.md ol{margin:.7em 0;padding-left:1.45em}
.md li{margin:.34em 0}.md li::marker{color:var(--ink-4)}
.md blockquote{margin:1.15em 0;padding:.45em 1.1em;border-left:2px solid var(--accent);
  color:var(--ink-2)}
.md blockquote p{margin:.3em 0}
.md hr{border:0;border-top:1px solid var(--line-2);margin:2.2em 0}
.md table{border-collapse:collapse;width:100%;margin:1.3em 0;font-size:12.5px;border:1px solid var(--line-2)}
.md th{text-align:left;font-weight:500;padding:9px 13px;border-bottom:1px solid var(--line-2);
  background:var(--surface-2);font-size:10px;letter-spacing:.07em;text-transform:uppercase;color:var(--ink-3)}
.md td{padding:9px 13px;border-bottom:1px solid var(--line);vertical-align:top;color:var(--ink-2)}
.md tbody tr:last-child td{border-bottom:0}
.md td code,.md th code{font-size:.86em}

/* ---------------- agents ---------------- */
.agents-col{background:var(--surface)}
.agents-sub{padding:11px 16px;border-bottom:1px solid var(--line);
  font-family:var(--font-mono);font-size:10.5px;color:var(--ink-3)}
.agents-sub b{color:var(--ink-2);font-weight:500}
.note{margin:12px 16px 4px;font-size:11px;line-height:1.5;color:var(--ink-3)}
.note b{color:var(--ink-2);font-weight:600}
.agent-scroll{flex:1;min-height:0;overflow:auto;padding:6px 14px 18px}
.grp{margin-top:14px}
.grp:first-child{margin-top:6px}
.grp-h{padding:0 2px 7px;display:flex;align-items:center;gap:8px}
.grp-h .line{flex:1;height:1px;background:var(--line)}
.agent-card{position:relative;display:block;width:100%;text-align:left;padding:13px 15px;
  margin-bottom:8px;background:var(--surface);border:1px solid var(--line-2);border-radius:9px;
  transition:border-color .14s,box-shadow .14s;
  animation:fade .4s ease backwards}
.agent-card:hover{border-color:var(--line-strong);box-shadow:var(--shadow)}
.agent-card.sel{border-color:var(--sel-line);box-shadow:inset 2px 0 0 var(--accent),var(--shadow)}
.ac-top{display:flex;align-items:baseline;gap:8px;margin-bottom:7px}
.ac-name{font-family:var(--font-serif);font-size:16px;font-weight:600;letter-spacing:-.01em;color:var(--ink)}
.status{margin-left:auto;display:inline-flex;align-items:center;gap:6px;
  font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.status i{width:6px;height:6px;border-radius:50%;background:var(--ink-3)}
.status.empty i{background:transparent;box-shadow:inset 0 0 0 1px var(--ink-4)}
.ac-meta{display:flex;align-items:center;gap:8px;font-family:var(--font-mono);font-size:11px;color:var(--ink-3)}
.ac-meta .sep{color:var(--ink-4)}
.ac-meta .files b{color:var(--ink-2);font-weight:500}
.ac-meta .chip{margin-left:auto;font-family:var(--font-sans);font-size:10px;color:var(--ink-3);
  border:1px solid var(--line-2);padding:1px 8px;border-radius:4px}
@keyframes fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.agent-card{animation:none}}

/* ---------------- statusbar ---------------- */
.statusbar{display:flex;align-items:center;gap:18px;height:28px;flex:0 0 28px;padding:0 16px;
  font-family:var(--font-mono);font-size:10.5px;color:var(--ink-3);
  background:var(--surface-2);border-top:1px solid var(--line-2)}
.statusbar b{color:var(--ink-2);font-weight:500}.statusbar .r{margin-left:auto;display:flex;gap:18px}

@media (max-width:1160px){.stage{grid-template-columns:240px minmax(0,1fr)}.agents-col{display:none}}
@media (max-width:760px){.stage{grid-template-columns:1fr}.tree-col{display:none}}
</style>
</head>
<body>
<div class="app">
  <div class="rule"></div>
  <header class="topbar">
    <div class="brand">
      <span class="glyph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
        stroke-width="1.5" stroke-linecap="round"><path d="M6 3c0 6 12 12 12 18M18 3c0 6-12 12-12 18"/>
        <path d="M7 8h10M7 16h10" stroke-width="1.2"/></svg></span>
      <span class="txt"><span class="mark">Helix<b>GRC</b></span>
        <span class="sub">Frontend Agent Benchmark</span></span>
    </div>
    <div class="topmeta" id="topmeta"></div>
  </header>
  <main class="stage" id="stage"></main>
  <footer class="statusbar" id="statusbar"></footer>
</div>

<script id="files-data" type="application/json">__FILES_JSON__</script>
<script id="agents-data" type="application/json">__AGENTS_JSON__</script>
<script>
"use strict";
const FILES=JSON.parse(document.getElementById("files-data").textContent);
const AGENTS=JSON.parse(document.getElementById("agents-data").textContent);
const FILE_ORDER=Object.keys(FILES);
const PROV_ORDER=["Anthropic","OpenAI","Google","DeepSeek","Alibaba","MiniMax","Unknown"];

const state={file:"START.md",view:"source",agent:null,tasksOpen:true,
  theme:localStorage.getItem("bench-theme")||"light"};

const I={
  file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M5 3h9l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/></svg>',
  folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 6l6 6-6 6"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M5 5l1.5 1.5M17.5 17.5L19 19M2 12h2M20 12h2M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8z"/></svg>',
  copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const bytes=s=>{try{return new TextEncoder().encode(s).length;}catch(e){return s.length;}};
const fmtKB=n=>n<1024?n+" B":(n/1024).toFixed(1)+" KB";
const baseName=p=>p.split("/").pop();

/* ---------------- markdown -> html ---------------- */
function inlineMd(s){
  const codes=[];
  s=s.replace(/`([^`]+)`/g,(m,c)=>{codes.push(c);return ""+(codes.length-1)+"";});
  s=esc(s);
  s=s.replace(/\[([^\]]+)\]\(([^)]+)\)/g,(m,t,u)=>
    `<a href="${u.replace(/"/g,"&quot;")}" target="_blank" rel="noopener">${t}</a>`);
  s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  s=s.replace(/(^|[^\\*])\*([^*\n]+)\*/g,"$1<em>$2</em>");
  s=s.replace(/(^|[^A-Za-z0-9_])_([^_\n]+)_/g,"$1<em>$2</em>");
  s=s.replace(/(\d+)/g,(m,i)=>`<code>${esc(codes[+i])}</code>`);
  return s;
}
const splitRow=l=>l.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(c=>c.trim());
function parseList(lines,start){
  const base=lines[start].match(/^(\s*)/)[1].length, ordered=/^\s*\d+\.\s+/.test(lines[start]);
  let html=ordered?"<ol>":"<ul>", i=start;
  while(i<lines.length){
    if(/^\s*$/.test(lines[i])){const nx=lines[i+1];
      if(nx&&/^\s*([-*+]|\d+\.)\s+/.test(nx)&&nx.match(/^(\s*)/)[1].length>=base){i++;continue;} break;}
    const m=lines[i].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    if(!m||m[1].length<base) break;
    if(m[1].length>base){const[sub,ni]=parseList(lines,i);html=html.replace(/<\/li>$/,"")+sub+"</li>";i=ni;continue;}
    html+="<li>"+inlineMd(m[3]);
    const nx=lines[i+1];
    if(nx){const nm=nx.match(/^(\s*)([-*+]|\d+\.)\s+/);if(nm&&nm[1].length>base){const[sub,ni]=parseList(lines,i+1);html+=sub;i=ni-1;}}
    html+="</li>"; i++;
  }
  return [html+(ordered?"</ol>":"</ul>"),i];
}
function mdToHtml(src){
  const lines=src.replace(/\r\n/g,"\n").split("\n"); let html="",i=0;
  const flush=b=>{if(b.length)html+="<p>"+inlineMd(b.join(" "))+"</p>";};
  while(i<lines.length){
    const line=lines[i];
    if(/^\s*```/.test(line)){i++;const code=[];
      while(i<lines.length&&!/^\s*```/.test(lines[i])){code.push(lines[i]);i++;}i++;
      html+='<pre class="cb"><code>'+esc(code.join("\n"))+"</code></pre>";continue;}
    if(/^\s*$/.test(line)){i++;continue;}
    if(/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(line)){html+="<hr>";i++;continue;}
    const h=line.match(/^(#{1,6})\s+(.*)$/);
    if(h){const lv=h[1].length;html+=`<h${lv}>`+inlineMd(h[2].trim())+`</h${lv}>`;i++;continue;}
    if(/^\s*\|.*\|\s*$/.test(line)&&lines[i+1]&&/^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(lines[i+1])&&lines[i+1].includes("-")){
      const head=splitRow(line);i+=2;const rows=[];
      while(i<lines.length&&/^\s*\|.*\|\s*$/.test(lines[i])){rows.push(splitRow(lines[i]));i++;}
      html+="<table><thead><tr>"+head.map(c=>"<th>"+inlineMd(c)+"</th>").join("")+
        "</tr></thead><tbody>"+rows.map(r=>"<tr>"+r.map(c=>"<td>"+inlineMd(c)+"</td>").join("")+"</tr>").join("")+"</tbody></table>";
      continue;}
    if(/^\s*>\s?/.test(line)){const buf=[];
      while(i<lines.length&&/^\s*>\s?/.test(lines[i])){buf.push(lines[i].replace(/^\s*>\s?/,""));i++;}
      html+="<blockquote>"+mdToHtml(buf.join("\n"))+"</blockquote>";continue;}
    if(/^\s*([-*+]|\d+\.)\s+/.test(line)){const[lh,ni]=parseList(lines,i);html+=lh;i=ni;continue;}
    const buf=[];
    while(i<lines.length&&!/^\s*$/.test(lines[i])&&!/^\s*```/.test(lines[i])&&!/^#{1,6}\s/.test(lines[i])&&
      !/^\s*>\s?/.test(lines[i])&&!/^\s*([-*+]|\d+\.)\s+/.test(lines[i])&&!/^\s*\|.*\|\s*$/.test(lines[i])){
      buf.push(lines[i]);i++;}
    flush(buf);
  }
  return html;
}

/* ---------------- quiet two-tone source view ---------------- */
function highlightSource(src){
  let fence=false;
  return src.split("\n").map(raw=>{
    const e=esc(raw);
    if(/^\s*```/.test(raw)){fence=!fence;return `<span class="dim">${e}</span>`;}
    if(fence) return `<span class="dim">${e}</span>`;
    const h=raw.match(/^(\s*)(#{1,6})(\s+)(.*)$/);
    if(h) return esc(h[1])+`<span class="mk">${h[2]}</span>`+h[3]+`<span class="hd">${esc(h[4])}</span>`;
    if(/^\s*([-*_])(?:\s*\1){2,}\s*$/.test(raw)) return `<span class="mk">${e}</span>`;
    if(/^\s*>/.test(raw)) return `<span class="dim">${e}</span>`;
    let out;
    const lm=raw.match(/^(\s*)([-*+]|\d+\.)(\s+)(.*)$/);
    if(lm) out=esc(lm[1])+`<span class="mk">${esc(lm[2])}</span>`+lm[3]+esc(lm[4]);
    else out=e;
    out=out.replace(/\|/g,'<span class="mk">|</span>');
    out=out.replace(/`([^`]+)`/g,'<span class="mk">`</span><span class="cd">$1</span><span class="mk">`</span>');
    return out;
  }).join("\n");
}

/* ---------------- components ---------------- */
function treeHTML(){
  const top=FILE_ORDER.filter(p=>!p.includes("/"));
  const tasks=FILE_ORDER.filter(p=>p.startsWith("tasks/"));
  const fileRow=p=>`<li><button class="row file${state.file===p?" active":""}" data-file="${p}">
      <span class="ic">${I.file}</span><span class="nm">${baseName(p)}</span>
      <span class="sz">${fmtKB(bytes(FILES[p]||""))}</span></button></li>`;
  const open=state.tasksOpen!==false;
  return `<ul class="tree" role="tree">
    ${top.map(fileRow).join("")}
    <li><button class="row" data-folder aria-expanded="${open}">
      <span class="chev${open?" open":""}">${I.chev}</span>
      <span class="ic">${I.folder}</span><span class="nm">tasks</span>
      <span class="sz" style="opacity:1">${tasks.length}</span></button>
      ${open?`<ul class="children">${tasks.map(fileRow).join("")}</ul>`:""}
    </li></ul>`;
}

function editorHTML(){
  const content=FILES[state.file]||"";
  const lines=content.split("\n");
  let body;
  if(state.view==="preview"){ body=`<article class="md">${mdToHtml(content)}</article>`; }
  else{ const g=lines.map((_,i)=>i+1).join("\n");
    body=`<div class="src"><div class="gutter">${g}</div><pre class="code">${highlightSource(content)}</pre></div>`; }
  const parts=state.file.split("/");
  const crumbs=parts.map((p,i)=>i<parts.length-1?`<span>${p}</span><span class="sep">/</span>`:`<span>${p}</span>`).join("");
  return `<section class="col editor">
    <div class="panehead">
      <span class="tab"><span class="tdot"></span><span class="tnm">${baseName(state.file)}</span></span>
      <span class="tab-actions">
        <span class="seg">
          <button data-view="source" class="${state.view==="source"?"active":""}">Source</button>
          <button data-view="preview" class="${state.view==="preview"?"active":""}">Preview</button>
        </span>
        <button class="linkbtn" data-copy>${I.copy}<span>Copy</span></button>
      </span>
    </div>
    <div class="subbar"><span>benchmark_final</span><span class="sep">/</span>${crumbs}
      <span class="meta"><span>${lines.length} lines</span><span>${fmtKB(bytes(content))}</span><span>Markdown</span></span></div>
    <div class="editor-body">${body}</div>
  </section>`;
}

function agentCard(a,idx){
  const sel=state.agent===a.id?" sel":"";
  const st={complete:"complete",partial:"partial",empty:"no output"}[a.status];
  const files=a.status==="empty"?"&mdash;":`<span class="files"><b>${a.files}</b> files</span>`;
  return `<button class="agent-card${sel}" data-agent="${a.id}" style="animation-delay:${idx*18}ms">
    <div class="ac-top"><span class="ac-name">${a.name}</span>
      <span class="status ${a.status}"><i></i>${st}</span></div>
    <div class="ac-meta"><span>${a.output}</span><span class="sep">·</span>${files}
      <span class="chip">${a.variant}</span></div>
  </button>`;
}
function agentsHTML(){
  const groups={};
  AGENTS.forEach(a=>{(groups[a.provider]=groups[a.provider]||[]).push(a);});
  const order=PROV_ORDER.filter(p=>groups[p]).concat(Object.keys(groups).filter(p=>!PROV_ORDER.includes(p)));
  let idx=0, html="";
  order.forEach(prov=>{
    const list=groups[prov].sort((a,b)=>b.files-a.files);
    html+=`<div class="grp"><div class="grp-h"><span class="ovl">${prov}</span><span class="line"></span>
      <span class="ovl">${list.length}</span></div>
      ${list.map(a=>agentCard(a,idx++)).join("")}</div>`;
  });
  return html;
}

function render(){
  const counts=AGENTS.reduce((a,x)=>{a[x.status]=(a[x.status]||0)+1;return a;},{});
  const provN=new Set(AGENTS.map(a=>a.provider)).size;
  document.getElementById("stage").innerHTML=`
    <div class="col tree-col">
      <div class="panehead"><span class="ovl">Specification</span><span class="badge">${FILE_ORDER.length}</span></div>
      ${treeHTML()}
      <div class="treefoot">${FILE_ORDER.length} documents · 1 task suite</div>
    </div>
    ${editorHTML()}
    <aside class="col agents-col">
      <div class="panehead"><span class="ovl">Models Evaluated</span><span class="badge">${AGENTS.length}</span></div>
      <div class="agents-sub"><b>${counts.complete||0}</b> complete · <b>${counts.empty||0}</b> no output · <b>${provN}</b> providers</div>
      <div class="note"><b>Output preview disabled.</b> Each agent's captured output folder is listed.
        Individual builds are not rendered at this stage.</div>
      <div class="agent-scroll">${agentsHTML()}</div>
    </aside>`;

  document.getElementById("topmeta").innerHTML=`
    <span class="stat"><b>${FILE_ORDER.length}</b> documents</span>
    <span class="stat"><b>${AGENTS.length}</b> agents · <b>${provN}</b> providers</span>
    <button class="iconbtn" data-theme-toggle aria-label="Toggle theme">${state.theme==="dark"?I.sun:I.moon}</button>`;

  const c=FILES[state.file]||"";
  const a=state.agent?AGENTS.find(x=>x.id===state.agent):null;
  document.getElementById("statusbar").innerHTML=
    `<b>${state.file}</b><span>${c.split("\n").length} lines</span><span>${fmtKB(bytes(c))}</span>
     <span>${state.view}</span>
     <span class="r">${a?`<span>selected <b>${a.name}</b> · output not rendered</span>`
       :`<span>${AGENTS.length} models benchmarked</span>`}<span>theme <b>${state.theme}</b></span></span>`;
}
function setTheme(t){state.theme=t;document.documentElement.dataset.theme=t;localStorage.setItem("bench-theme",t);render();}

document.addEventListener("click",e=>{
  const f=e.target.closest("[data-file]");if(f){state.file=f.dataset.file;render();return;}
  const fo=e.target.closest("[data-folder]");if(fo){state.tasksOpen=state.tasksOpen===false;render();return;}
  const v=e.target.closest("[data-view]");if(v){state.view=v.dataset.view;render();return;}
  const ag=e.target.closest("[data-agent]");if(ag){state.agent=state.agent===ag.dataset.agent?null:ag.dataset.agent;render();return;}
  const th=e.target.closest("[data-theme-toggle]");if(th){setTheme(state.theme==="dark"?"light":"dark");return;}
  const cp=e.target.closest("[data-copy]");if(cp){
    if(navigator.clipboard) navigator.clipboard.writeText(FILES[state.file]||"");
    cp.classList.add("done");cp.innerHTML=`${I.check}<span>Copied</span>`;
    setTimeout(()=>{cp.classList.remove("done");cp.innerHTML=`${I.copy}<span>Copy</span>`;},1300);return;}
});

document.documentElement.dataset.theme=state.theme;
render();
</script>
</body>
</html>
"""

html_out = TEMPLATE.replace("__FILES_JSON__", files_json).replace("__AGENTS_JSON__", agents_json)
with open(OUT, "w", encoding="utf-8") as fh:
    fh.write(html_out)
print(f"Wrote {OUT}  ({len(files)} files, {len(agents)} agents)")
