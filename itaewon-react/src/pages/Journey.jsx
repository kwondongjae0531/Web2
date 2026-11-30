import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { places, imageUrl } from '../data';
import PlaceModal from '../components/PlaceModal';
const landmarks = places.filter(p => p.category === 'sights');
const coordinates = { 'sights-1': [37.53483097, 126.9870294], 'sights-2': [37.53997, 126.99201], 'sights-4': [37.545324, 126.985086], 'sights-5': [37.53664, 127.00071] };
const mapLink = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('서울 용산구 ' + p.name)}`;
const readPlan = () => {
    try {
        const list = JSON.parse(localStorage.getItem('itaewon-plan') || '[]');
        return Array.isArray(list) ? [...new Set(list)].filter(id => places.some(p => p.id === id)) : [];
    }
    catch {
        return [];
    }
};
export default function Journey({ lang, saved, toggleSaved }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [plan, setPlan] = useState(readPlan), [focus, setFocus] = useState('sights-1'), [selected, setSelected] = useState(null);
    const [mapEnabled, setMapEnabled] = useState(false);
    const [copyResult, setCopyResult] = useState(null); // Local Essentials
    const planText = [t('나의 이태원 여행', 'My Itaewon itinerary'), '', ...plan.map((id, i) => {
        const place = places.find(p => p.id === id);
        return `${i + 1}. ${t(place.name, place.title)}`;
    })].join('\n');
    const currentCopy = copyResult?.text === planText ? copyResult.status : null;
    async function copyPlan() {
        if (!plan.length) return;
        try {
            if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
            await navigator.clipboard.writeText(planText);
            setCopyResult({text: planText, status: 'copied'});
        } catch {
            setCopyResult({text: planText, status: 'manual'});
        }
    }
    useEffect(() => {
        try {
            localStorage.setItem('itaewon-plan', JSON.stringify(plan));
        }
        catch { /* local storage unavailable */ }
    }, [plan]);
    const focused = landmarks.find(p => p.id === focus), coord = coordinates[focus];
    const bbox = coord ? [coord[1] - .009, coord[0] - .006, coord[1] + .009, coord[0] + .006] : [126.977, 37.530, 127.009, 37.549];
    const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox.join('%2C')}&layer=mapnik${coord ? `&marker=${coord.join('%2C')}` : ''}`;
    const collection = places.filter(p => saved.includes(p.id));
    function move(index, delta) {
        setPlan(old => {
            const next = [...old];
            const target = index + delta;
            if (target < 0 || target >= next.length)
                return old;
            [next[index], next[target]] = [next[target], next[index]];
            return next;
        });
    }
    const add = id => setPlan(old => old.includes(id) ? old : [...old, id]);
    return <section className="shell page journey-page"><div className="page-heading"><div className="eyebrow">02 / YOUR FIELD GUIDE</div><h1 lang="en">Make it <em>yours.</em></h1><p>{t('취향에 맞는 장소와 하루를 계획해 보세요.', 'Find your places and plan your day.')}</p></div>
 <section id="map" className="journey-section"><div className="section-heading"><div><div className="eyebrow">01 / THE NEIGHBORHOOD MAP</div><h2>A sense of place.</h2><p>{t('명소를 선택하면 지도와 장소 정보를 확인할 수 있어요.', 'Select a landmark to explore its location.')}</p></div></div><div className="map-layout"><div className="map-panel">{mapEnabled ? <iframe key={focus} src={mapSrc} title={t('이태원 지도', 'Itaewon map')} loading="lazy" referrerPolicy="no-referrer"/> : <div className="map-cover map-preview"><div className="map-preview-content"><svg className="map-preview-icon" width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M24 5a13 13 0 0 0-13 13c0 10 13 24 13 24s13-14 13-24A13 13 0 0 0 24 5Z"/><circle cx="24" cy="18" r="4.5"/></svg><span className="eyebrow">SEOUL / YONGSAN</span><h3>{t('이태원 지도', 'Itaewon map')}</h3><button className="solid-button" onClick={() => setMapEnabled(true)}>{t('지도 불러오기', 'Load map')} ↗</button></div></div>}<div className="map-caption"><span>{!mapEnabled ? t('지도를 불러오면 위치를 확인할 수 있어요.', 'Load the map to view locations.') : coord ? t('선택한 장소의 참고 위치', 'Approximate location of selected place') : t('이태원 일대 지도 · 정확한 위치는 외부 검색', 'Area overview · use external search for exact location')}</span><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a></div></div><div className="map-list">{landmarks.map((p, i) => <div className={`map-item ${focus === p.id ? 'chosen' : ''}`} key={p.id}><button className="map-select" aria-pressed={focus === p.id} onClick={() => {
                setFocus(p.id);
                setMapEnabled(true);
            }}><span className="eyebrow">0{i + 1}</span><span>{t(p.name, p.title)}<small>{t(p.title, p.name)}</small></span></button><a className="map-external" title={t('Google 지도에서 검색', 'Search in Google Maps')} href={mapLink(p)} target="_blank" rel="noreferrer" aria-label={`${t(p.name, p.title)} ${t('지도 검색', 'map search')}`}>↗</a></div>)}<button className="outline-button" onClick={() => setSelected(focused)}>{t('선택한 장소 상세 보기', 'View selected place')} ↗</button></div></div></section>
 <section id="planner" className="journey-section"><div className="section-heading"><div><div className="eyebrow">02 / PERSONAL ITINERARY</div><h2>Your own little route.</h2><p>{t('저장한 장소를 추가하고 방문 순서를 직접 정해 보세요.', 'Add your saved places and arrange them in your preferred order.')}</p></div><Link className="text-link" to="/explore?category=saved">{t('저장한 장소', 'Saved places')} ↗</Link></div><div className="planner-layout"><div className="planner-collection"><h3>{t('저장한 장소', 'Saved places')} <span>{collection.length}</span></h3>{collection.length ? collection.map(p => <div className="planner-item" key={p.id}><img src={imageUrl(p)} alt="" loading="lazy"/><button className="planner-name" onClick={() => setSelected(p)}>{t(p.name, p.title)}</button><button className="plan-add" disabled={plan.includes(p.id)} onClick={() => add(p.id)} aria-label={`${t(p.name, p.title)} ${t('일정 추가', 'add to itinerary')}`}>{plan.includes(p.id) ? '✓' : '+'}</button></div>) : <div className="empty editorial-empty"><span className="empty-kicker" lang="en">YOUR COLLECTION</span><p className="empty-title" lang="en">Places to keep.</p><p className="empty-message">{t('하트를 눌러 가보고 싶은 장소를 저장해 보세요.', 'Save places with the heart button.')}</p><Link className="text-link" to="/explore">{t('장소 둘러보기', 'Explore places')} ↗</Link></div>}</div><div className="planner-board"><div className="itinerary-copy-heading"><h3>{t('나의 여행 코스', 'My itinerary')} <span>{plan.length}</span></h3><button type="button" className="itinerary-copy-button" disabled={!plan.length} onClick={copyPlan}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{currentCopy === 'copied' ? <path d="m5 12 4 4 10-10"/> : <><rect x="8" y="8" width="12" height="12" rx="1"/><path d="M16 8V4H4v12h4"/></>}</svg>{currentCopy === 'copied' ? t('복사됨', 'Copied') : t('일정 복사', 'Copy itinerary')}</button></div><span className="local-visually-hidden" role="status">{currentCopy === 'copied' ? t('여행 일정이 복사되었습니다.', 'Itinerary copied.') : ''}</span>{currentCopy === 'manual' && <div className="itinerary-copy-fallback"><label htmlFor="itinerary-copy-text">{t('자동 복사가 제한되어 있어요. 아래 내용을 직접 복사해 주세요.', 'Automatic copying is unavailable. Copy the text below.')}</label><textarea id="itinerary-copy-text" readOnly rows={4} value={planText} onFocus={e => e.target.select()}/><button type="button" className="text-link" onClick={() => setCopyResult(null)}>{t('닫기', 'Close')}</button></div>}{plan.length ? <ol className="plan-list">{plan.map((id, i) => {
                const p = places.find(x => x.id === id);
                return <li key={id}><span className="eyebrow">{String(i + 1).padStart(2, '0')}</span><button className="planner-name" onClick={() => setSelected(p)}>{t(p.name, p.title)}</button><div className="plan-actions"><button disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${t(p.name, p.title)}: ${t('위로 이동', 'Move up')}`}>↑</button><button disabled={i === plan.length - 1} onClick={() => move(i, 1)} aria-label={`${t(p.name, p.title)}: ${t('아래로 이동', 'Move down')}`}>↓</button><button onClick={() => setPlan(old => old.filter(x => x !== id))} aria-label={`${t(p.name, p.title)}: ${t('코스에서 삭제', 'Remove stop')}`}>×</button></div></li>;
            })}</ol> : <div className="empty editorial-empty"><span className="empty-kicker" lang="en">PERSONAL ITINERARY</span><p className="empty-title" lang="en">A day of your own.</p><p className="empty-message">{t('저장한 장소를 추가하거나 추천 코스로 하루를 시작해 보세요.', 'Add saved places or start with a suggested route.')}</p><Link className="text-link" to="/#first-visit">{t('추천 코스 보기', 'Suggested routes')} ↗</Link></div>}{plan.length > 0 && <button className="text-link plan-clear" onClick={() => {
                if (window.confirm(t('여행 코스를 비울까요?', 'Clear your itinerary?')))
                    setPlan([]);
            }}>{t('코스 비우기', 'Clear itinerary')}</button>}<p className="small muted">{t('방문 순서는 현재 브라우저에 저장됩니다. 실제 이동 경로와 소요시간은 지도에서 확인하세요.', 'Your itinerary is saved in this browser. Check actual routes and travel times on a map.')}</p></div></div></section>
 {selected && <PlaceModal place={selected} onClose={() => setSelected(null)} lang={lang} saved={saved.includes(selected.id)} toggleSaved={toggleSaved}/>}</section>;
}
