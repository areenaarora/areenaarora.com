/** The portfolio and its archive share the existing editorial CSV. */
export type WorkRow = { headline: string; publication: string; date: string; url: string; type: string; role: string; summary: string; pdf: string; stacks: string[]; raw: Record<string, string> };
export function parseWorkCSV(text: string): WorkRow[] {
 const records: string[][] = []; let cells: string[] = [], cell = '', quoted = false;
 for (let i = 0; i < text.length; i++) {
  const c = text[i];
  if (c === '"') { if (quoted && text[i + 1] === '"') { cell += '"'; i++; } else quoted = !quoted; }
  else if (c === ',' && !quoted) { cells.push(cell); cell = ''; }
  else if ((c === '\n' || c === '\r') && !quoted) { if (c === '\r' && text[i + 1] === '\n') i++; cells.push(cell); if (cells.some(Boolean)) records.push(cells); cells = []; cell = ''; }
  else cell += c;
 }
 cells.push(cell); if (cells.some(Boolean)) records.push(cells);
 const headers = (records.shift() ?? []).map(h => h.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_'));
 return records.map(c => { const raw = Object.fromEntries(headers.map((h,i) => [h,(c[i] ?? '').trim()]));
  return {headline:raw.headline,publication:raw.publication,date:raw.date,url:raw.url,type:raw.project_type,role:raw.role,summary:raw.summary,pdf:raw.download_pdf,stacks:(raw.tech_stack ?? '').split(/[;,/]+/).map(s=>s.trim()).filter(s=>s && !/^(n|a|na|n\.a\.|none|-)$/i.test(s)),raw}; });
}
/** Presentation choices only: editorial text and credits always come from the CSV. */
export const selections = [
 {id:'delimitation',name:'Delimitation',label:'Politics / redrawing constituencies',match:'delimitation-bill-decoded'},
 {id:'el-nino',name:'El Niño',label:'Climate / a game of trade-offs',match:'el-nino-india-monsoon'},
 {id:'voyager',name:'Voyager',label:'Space / an interactive journey',match:'nasa-voyager-i'},
 {id:'myanmar',name:'Scam factories',label:'Investigation / mapping a network',match:'digital-arrest-india'},
 {id:'heat',name:'Taking on the heat',label:'Everyday life / beyond the forecast',match:'heat-stress-in-chennai'}
];
