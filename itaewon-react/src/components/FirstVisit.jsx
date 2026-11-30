import { useState } from 'react';
import { Link } from 'react-router-dom';
import { places } from '../data';
const routes = [
    { id: 'short', time: '02 HOURS', title: 'A Short Escape.', ko: '가벼운 골목 산책', en: 'A relaxed neighborhood walk', start: ['녹사평역 2번 출구', 'Noksapyeong Station · Exit 2'], ids: ['sights-1', 'sights-2', 'dining-6'], tip: ['산책과 카페 휴식을 중심으로.', 'A walk followed by a café break.'] },
    { id: 'half', time: '04 HOURS', title: 'Half a Day.', ko: '취향을 발견하는 오후', en: 'An afternoon of discoveries', start: ['이태원역 4번 출구', 'Itaewon Station · Exit 4'], ids: ['sights-3', 'sights-5', 'dining-1'], tip: ['뮤직 라이브러리의 관람 조건과 운영시간은 방문 전 확인하세요.', 'Check Music Library admission rules and hours before visiting.'] },
    { id: 'day', time: 'FULL DAY', title: 'From Day to Night.', ko: '낮부터 밤까지', en: 'A day of streets, food and music', start: ['녹사평역 2번 출구', 'Noksapyeong Station · Exit 2'], ids: ['sights-1', 'sights-2', 'sights-4', 'sights-3', 'dining-1', 'nightlife-1'], tip: ['해방촌의 경사와 이동 시간을 고려하고, 저녁 공연 일정은 미리 확인하세요.', 'Allow time for hillside walks and check evening performance schedules.'] }
];
// Example time budgets: stops plus walking, queues and flexible breaks.
const routeBudgets = {
    short: { stays: [15, 45, 40], reserve: 20, total: 120 },
    half: { stays: [55, 55, 75], reserve: 55, total: 240 },
    day: { stays: [20, 60, 60, 50, 80, 70], reserve: 140, total: 480 }
};
const byId = id => places.find(p => p.id === id);
export default function FirstVisit({ lang }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [plan, setPlan] = useState(() => {
        try {
            const stored = JSON.parse(localStorage.getItem('itaewon-plan') || '[]');
            return Array.isArray(stored) ? stored : [];
        }
        catch { return []; }
    });
    const [error, setError] = useState(false);
    const [selectedId, setSelectedId] = useState('short');
    const route = routes.find(option => option.id === selectedId) ?? routes[0];
    const budget = routeBudgets[route.id];
    const minutes = value => t(`${value}분`, `${value} min`);
    const alreadyAdded = route.ids.every(id => plan.includes(id));
    const timeLabels = { short: ['2시간', '2 Hours'], half: ['4시간', '4 Hours'], day: ['하루', 'Full Day'] };
    function addRoute(route) {
        try {
            const raw = localStorage.getItem('itaewon-plan');
            const old = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(old))
                throw new Error('Invalid saved plan');
            const merged = [...new Set([...old, ...route.ids])].filter(id => byId(id));
            localStorage.setItem('itaewon-plan', JSON.stringify(merged));
            setError(false);
            setPlan(merged);
        }
        catch {
            setError(true);
        }
    }
    return <section id="first-visit" className="first-visit" aria-labelledby="first-visit-title">
    <div className="first-visit-intro">
      <div><div className="eyebrow">02 / THE FIRST VISIT</div><h2 id="first-visit-title">First time <em>in Itaewon?</em></h2><p>{t('교통과 도보 이동부터 알아보세요.', 'Start with transit and walking tips.')}</p></div>
      <div className="first-visit-basics">
        <div><span className="eyebrow">01 / ARRIVAL</span><h3>Getting here.</h3><p>{t('지하철 6호선 녹사평역 2번 출구는 경리단길·해방촌, 이태원역 4번 출구는 앤틱 가구 거리 방문에 편리해요.', 'Take subway Line 6: Noksapyeong Exit 2 for Gyeongnidan and Haebangchon, or Itaewon Exit 4 for Antique Street.')}</p><Link className="text-link" to="/tips">{t('여행 준비 정보', 'Travel essentials')} ↗</Link></div>
        <div><span className="eyebrow">02 / ON FOOT</span><h3>Your first walk.</h3><p>{t('해방촌과 경리단길은 경사가 있는 구간도 있어요. 편한 신발을 신고, 골목마다 여유를 두고 걸어보세요.', 'Some streets are steep. Wear comfortable shoes and allow time to explore.')}</p><Link className="text-link" to="/journey#map">{t('명소 지도 보기', 'Explore the map')} ↗</Link></div>
      </div>
    </div>
    <div className="first-route-heading"><div className="eyebrow">03 / CHOOSE YOUR TIME</div><h3>A few hours in Itaewon.</h3><p>{t('머무는 시간에 맞춰 여행 코스를 선택해 보세요.', 'Choose an itinerary that suits your time.')}</p></div>
    <div className="first-route-tabs" role="group" aria-label={t('여행 시간 선택', 'Choose your travel time')}>
      {routes.map(option => <button key={option.id} type="button" aria-pressed={option.id === selectedId} onClick={() => { setSelectedId(option.id); setError(false); }}>{t(...timeLabels[option.id])}</button>)}
    </div>
    <article className="first-route-panel" aria-labelledby="selected-route-title">
      <div className="first-route-copy">
        <div className="eyebrow">{route.time}</div>
        <h4 id="selected-route-title">{route.title}</h4>
        <p className="first-route-sub">{t(route.ko, route.en)}</p>
        <p className="first-route-start">{t('출발', 'Start')} · {t(...route.start)}</p>
        <p className="route-budget-total">{t('도보 중심', 'Mostly on foot')} · {t(`약 ${budget.total / 60}시간`, `About ${budget.total / 60} hours`)}</p>
      </div>
      <div className="first-route-steps">
        <ol>{route.ids.map((id, index) => {
          const p = byId(id);
          return p ? <li key={id}><span className="route-stop-name">{t(p.name, p.title)}</span><span className="route-stop-time">{minutes(budget.stays[index])}</span></li> : null;
        })}</ol>
        <p className="route-budget-reserve">{t('이동·대기·여유 시간', 'Walking, waiting and buffer time')} · {minutes(budget.reserve)}</p>
        <p className="first-route-tip">{t(...route.tip)}</p>
        <button type="button" className={`solid-button first-route-add${alreadyAdded ? ' is-added' : ''}`} disabled={alreadyAdded} onClick={() => addRoute(route)}>{alreadyAdded ? t('여행 코스에 추가되었습니다', 'Added to your journey') : t('나의 여행에 추가', 'Add to my journey')} <span aria-hidden="true">{alreadyAdded ? '✓' : '↗'}</span></button>
        <div className="first-route-feedback" role="status">{alreadyAdded && <Link className="text-link" to="/journey#planner">{t('나의 여행에서 확인하기', 'View my itinerary')} ↗</Link>}</div>
        {error && <p role="alert">{t('여행 일정을 저장하지 못했습니다. 브라우저 저장 설정을 확인해 주세요.', 'Could not save the itinerary. Check browser storage settings.')}</p>}
      </div>
    </article>
    <p className="first-visit-note">{t('시간은 실제 측정값이 아닌 예시입니다. 지도와 영업시간을 확인하세요. 기존 여행 일정은 유지됩니다.', 'Times are estimates, not measured routes. Check maps and opening hours. Existing stops are kept.')}</p>
    <details className="first-visit-sources">
      <summary>{t('이용 안내 및 출처', 'Notes and sources')}</summary>
      <p>{t('시간은 식사와 휴식을 포함한 예시입니다. 실제 경로는 지도에서 확인하세요. 음식·문화는 특정 매장이 아닌 테마입니다.', 'Times include suggested breaks and meals. Check actual routes on the map. Food and nightlife are themes, not specific venues.')}</p>
      <div>{t('교통 정보 출처', 'Transport sources')} · <a href="https://english.visitseoul.net/shopping/Gyeongnidangil/ENP041784" target="_blank" rel="noreferrer">Visit Seoul – Gyeongnidan-gil ↗</a> · <a href="https://english.visitseoul.net/shopping/Itaewon-Antique-Furniture-Street/ENP029052" target="_blank" rel="noreferrer">Antique Street ↗</a> · <a href="https://english.visitseoul.net/itaewon/Haebangchon-Shinheung-Market/ENP037951" target="_blank" rel="noreferrer">Shinheung Market ↗</a></div>
    </details>
  </section>;
}
