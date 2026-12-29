export type SearchPost = { title: string; category: string; excerpt: string; href: string };
export const normalizeText = (value: string) => value.toLowerCase().normalize('NFD').replace(/ł/g, 'l').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim();
export const topics = [
 { id: 'start', pl: 'Start i zakres', en: 'Start & scope', words: /wbs|smart|zakres|scope|assumption|zalozen|tailoring|opa|organizational process/ },
 { id: 'schedule', pl: 'Harmonogram', en: 'Schedule', words: /pert|cpm|harmonogram|schedule|rolling wave|fali toczacej|little/ },
 { id: 'cost', pl: 'Koszty', en: 'Cost', words: /evm|earned value|finans|financial|bcr|rezerw|reserve|budzet|budget/ },
 { id: 'risk', pl: 'Ryzyko i zmiany', en: 'Risk & change', words: /ryzyk|risk|change|zmian|adkar|cynefin|stace/ },
 { id: 'team', pl: 'Zespół i komunikacja', en: 'Team & communication', words: /zespol|team|komunik|communicat|konflikt|conflict|stakeholder|interesariusz|raci|ram |motywa|motivat|przywod|leadership|power|wladzy|tuckman|coaching|mbti|mcclelland|herzberg|pink|fist|spor|dispute|wspolzaleznosci|interdependence/ },
 { id: 'quality', pl: 'Jakość i procesy', en: 'Quality & processes', words: /lean|pareto|ishikawa|kaizen|kanban|5s|poka|just.in.time|wartosci|stream|refactor/ }
];
export function filterPosts<T extends SearchPost>(posts: T[], query: string, topic: string): T[] {
 const terms = normalizeText(query).split(' ').filter(Boolean);
 const selected = topics.find(item => item.id === topic);
 return posts.map((post, index) => {
  const title = normalizeText(post.title), category = normalizeText(post.category), text = normalizeText(post.excerpt + ' ' + post.href);
  if (selected && !selected.words.test(title + ' ' + category + ' ' + text)) return { post, score: -1, index };
  const scores = terms.map(term => title.includes(term) ? 8 : category.includes(term) ? 5 : text.includes(term) ? 2 : 0);
  return { post, score: scores.some(score => score === 0) ? -1 : scores.reduce<number>((a,b) => a+b, 0), index };
 }).filter(item => item.score >= 0).sort((a,b) => b.score-a.score || a.index-b.index).map(item => item.post);
}
