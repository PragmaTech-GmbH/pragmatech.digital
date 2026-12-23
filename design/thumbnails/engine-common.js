// Shared SVG helpers for the engine thumbnails.
const defs = `<defs>
<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e293b"/><stop offset=".5" stop-color="#475569"/><stop offset="1" stop-color="#1e293b"/></linearGradient>
<linearGradient id="metalDark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0f172a"/><stop offset=".5" stop-color="#334155"/><stop offset="1" stop-color="#0f172a"/></linearGradient>
<linearGradient id="brandg" x1="0" x2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#34d399"/></linearGradient>
<radialGradient id="spark"><stop offset="0" stop-color="#ecfeff"/><stop offset=".35" stop-color="#34d399"/><stop offset="1" stop-color="#34d39900"/></radialGradient>
<radialGradient id="sparkb"><stop offset="0" stop-color="#f0f9ff"/><stop offset=".35" stop-color="#38bdf8"/><stop offset="1" stop-color="#38bdf800"/></radialGradient>
<filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`;
// One cylinder with piston, conrod and crank pin. (x,y) = top-left of the cylinder bore, h = bore height, phase 0..1 piston position.
function cylinder(x, y, w, h, phase, crankY, color="#38bdf8") {
  const pistonH = 34, travel = h - pistonH - 16;
  const py = y + 8 + travel * phase;
  const cx = x + w / 2;
  return `
  <rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="16" fill="url(#metalDark)" stroke="#475569" stroke-width="2"/>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0b1120" stroke="${color}" stroke-width="2.5" opacity=".95"/>
  <ellipse cx="${cx}" cy="${y+16}" rx="${w*0.46}" ry="${Math.max(14, (1-phase)*60+10)}" fill="url(#${color==="#34d399"?"spark":"sparkb"})" opacity="${0.35+ (1-phase)*0.65}"/>
  <line x1="${cx}" y1="${py+pistonH}" x2="${cx}" y2="${crankY}" stroke="#94a3b8" stroke-width="9" stroke-linecap="round"/>
  <rect x="${x+4}" y="${py}" width="${w-8}" height="${pistonH}" rx="7" fill="url(#metal)" stroke="#94a3b8" stroke-width="2"/>
  <line x1="${x+6}" y1="${py+9}" x2="${x+w-6}" y2="${py+9}" stroke="#0b1120" stroke-width="3"/>
  <line x1="${x+6}" y1="${py+17}" x2="${x+w-6}" y2="${py+17}" stroke="#0b1120" stroke-width="3"/>
  <circle cx="${cx}" cy="${crankY}" r="13" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>`;
}
