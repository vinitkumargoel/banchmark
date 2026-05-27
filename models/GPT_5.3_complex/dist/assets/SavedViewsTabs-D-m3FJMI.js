import{m as o,w as t}from"./index-BCQtkfjQ.js";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c=o("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);function x({items:r,active:s,onChange:a,onSaveCurrent:n}){return t.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[r.map(e=>t.jsx("button",{type:"button",onClick:()=>a(e.id),className:`rounded-[6px] border px-2 py-1 text-sm ${e.id===s?"border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]":"border-[var(--border-subtle)] text-[var(--text-secondary)]"}`,children:e.name},e.id)),t.jsxs("button",{type:"button",onClick:n,className:"inline-flex items-center gap-1 text-sm text-[var(--text-secondary)]",children:[t.jsx(c,{className:"h-4 w-4"}),"Save current view"]})]})}export{x as S};
