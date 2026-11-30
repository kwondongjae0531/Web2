import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { places } from '../data';
import { matchesPlace } from '../search';
import PlaceCard from '../components/PlaceCard';
import PlaceModal from '../components/PlaceModal';
import Courses from '../components/Courses';
import Heart from '../components/Heart';
const categories = [['all', '전체', 'All'], ['sights', '명소', 'Places'], ['dining', '음식', 'Dining'], ['nightlife', '문화', 'Culture'], ['saved', '저장한 장소', 'Saved']];
export default function Explore({ lang, saved, toggleSaved }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [params, setParams] = useSearchParams();
    const category = categories.some(c => c[0] === params.get('category')) ? params.get('category') : 'all';
    const [query, setQuery] = useState('');
    const [selected, setSelected] = useState(null);
    const editorial = category === 'all' && !query.trim();
    const ordered = [...places.filter(p => p.category === 'sights'), ...places.filter(p => p.category !== 'sights')];
    const filtered = ordered.filter(p => (category === 'all' || category === 'saved' && saved.includes(p.id) || p.category === category) && matchesPlace(p, query));
    return <section className="shell page explore-page"><div className="page-heading"><div className="eyebrow">01 / DISCOVER THE CITY</div><h1 lang="en">Explore <em>Itaewon.</em></h1><p>{t('골목, 음식 그리고 문화. 이태원을 발견해 보세요.', 'Streets, food and culture. Discover Itaewon.')}</p></div><div className="filter-bar"><div className="filter-tabs" role="group" aria-label={t('카테고리', 'Categories')}>{categories.map(c => <button key={c[0]} className={category === c[0] ? 'active' : ''} aria-pressed={category === c[0]} onClick={() => {
                setQuery('');
                setParams(c[0] === 'all' ? {} : { category: c[0] });
            }}>{c[0] === 'saved' && <Heart size={13}/>}{t(c[1], c[2])}{c[0] === 'saved' ? ` (${saved.length})` : ''}</button>)}</div><div className="search-field"><span aria-hidden="true">⌕</span><input type="search" enterKeyHint="search" autoComplete="off" aria-label={t('장소 검색', 'Search places')} placeholder={t('장소 검색...', 'Search places...')} value={query} onChange={e => setQuery(e.target.value)}/>{query && <button className="clear-search" onClick={() => setQuery('')} aria-label={t('검색어 지우기', 'Clear search')}>×</button>}</div></div><div className="explore-summary"><div className="result-count" aria-live="polite"><span>{t(`총 ${filtered.length}개 장소`, `${filtered.length} ${filtered.length === 1 ? 'place' : 'places'}`)}</span></div><div className="explore-actions"><Link to="/journey#map">{t('지도 보기', 'Map view')} ↗</Link><Link to="/journey#planner">{t('나만의 코스', 'My itinerary')} ↗</Link></div></div>{filtered.length ? <div className={`places-grid ${editorial ? 'editorial-grid' : ''}`}>{filtered.map((place, i) => <PlaceCard key={place.id} featured={editorial && i === 0} showCategory={false} place={place} lang={lang} onSelect={setSelected} saved={saved.includes(place.id)} toggleSaved={toggleSaved}/>)}</div> : <div className="empty editorial-empty"><span className="empty-kicker" lang="en">{category === 'saved' && !saved.length ? 'YOUR COLLECTION' : 'DISCOVER THE CITY'}</span><p className="empty-title" lang="en">{category === 'saved' && !saved.length ? 'Keep what you love.' : 'Nothing found.'}</p><p className="empty-message">{category === 'saved' && !saved.length ? t('아직 저장한 장소가 없어요. 마음에 드는 장소의 하트를 눌러보세요.', 'No saved places yet. Tap the heart on places you love.') : t('검색 결과가 없어요. 다른 장소 이름이나 검색어로 찾아보세요.', 'No matching places. Try another name or keyword.')}</p><button type="button" className="outline-button" onClick={() => {
                setQuery('');
                setParams({});
            }}>{category === 'saved' && !saved.length ? t('장소 둘러보기', 'Explore places') : t('전체 보기', 'View all')} ↗</button></div>}{editorial && <Courses lang={lang} onSelect={setSelected}/>} {selected && <PlaceModal place={selected} lang={lang} saved={saved.includes(selected.id)} toggleSaved={toggleSaved} onClose={() => setSelected(null)}/>}</section>;
}
