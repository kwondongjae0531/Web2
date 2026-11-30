// Normalize both Korean and English names; keep search independent of UI language.
export function normalizeSearch(value) {
    return String(value ?? '').normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, '');
}
const aliases = {
    'sights-1': '녹사평역 남산타워 N Seoul Tower Namsan Noksapyeong',
    'sights-2': '경리단 Gyeongridan Gyeongnidangil',
    'sights-3': '이태원 앤티크 가구거리 Itaewon Antique Furniture Street',
    'sights-4': '해방촌 신흥 시장 Haebangchon Shinheung Market',
    'sights-5': '현대카드 현대 카드 Hyundai Card Music Library',
    'sights-6': '남산 소월길 Sowol Road Namsan',
    'dining-6': '카페 커피 cafe coffee brunch',
};
export function matchesPlace(place, query) {
    const raw = String(query ?? '').trim();
    if (!raw) return true;
    const terms = raw.split(/\s+/u).map(normalizeSearch).filter(Boolean);
    if (!terms.length) return false;
    const text = normalizeSearch([place.title, place.name, place.description, place.en, aliases[place.id]].join(' '));
    return text.includes(normalizeSearch(raw)) || terms.every(term => text.includes(term));
}
