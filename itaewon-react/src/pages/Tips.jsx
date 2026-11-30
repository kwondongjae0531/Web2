import { useState, useEffect } from 'react';
const tips = [['01', 'Transport', '교통', '지하철 6호선 이태원역과 녹사평역을 이용하세요. 티머니 등 교통카드를 준비하고 승하차 때 단말기에 태그하세요. 귀가 전 막차 시간도 확인하세요.', 'Take Subway Line 6 to Itaewon or Noksapyeong. Use a transit card such as Tmoney and tap when entering and leaving. Check your last train before heading home.'], ['02', 'Luggage', '짐 보관', '역내 물품 보관함의 위치, 크기, 요금과 이용 가능 여부를 확인하세요. 화장실 위치는 역 안내도나 방문 시설에 문의하세요.', 'Check locker locations, sizes, fees and availability. Consult station maps or ask venue staff about restrooms.'], ['03', 'Prayer rooms', '기도 공간', '서울중앙성원 방문 전 이용 안내를 확인해 보세요.', 'Check visitor guidance before visiting Seoul Central Mosque.'], ['04', 'Public Wi-Fi', '인터넷', '공공 와이파이 이용 시 네트워크 이름을 확인하세요.', 'Verify the network name before connecting to public Wi-Fi.'], ['05', 'Tax free', '세금 환급', '매장에서 면세 및 환급 가능 여부를 확인하세요.', 'Ask the shop about tax-free purchases and refunds.']];
// Local Essentials — practical advice, not verified facility listings.
tips.push(
    ['06', 'Walking & Hills', '언덕과 산책', '해방촌과 경리단길에는 경사가 있는 골목이 있습니다. 편한 신발을 신고 이동 시간에 여유를 두세요.', 'Some streets in Haebangchon and Gyeongnidan-gil are steep. Wear comfortable shoes and allow extra walking time.'],
    ['07', 'Food & Dietary Needs', '다양한 식문화', '할랄·채식 메뉴나 알레르기 관련 정보는 방문 전 식당에 직접 확인하세요. 지도 검색 결과만으로 판단하지 않는 것이 좋습니다.', 'Ask restaurants directly about halal or vegetarian options and food allergies. Do not rely on map search results alone.'],
    ['08', 'Accessibility', '이동 편의성', '언덕과 계단이 있는 구간이 있으므로 이동 경로를 미리 확인하세요. 엘리베이터, 경사로, 화장실 등 필요한 시설의 이용 가능 여부는 방문 장소에 문의하세요.', 'Check your route in advance for hills and stairs. Contact venues to check the availability of lifts, ramps, accessible restrooms and other facilities.']
);
// Visitor Field Notes — practical advice, without unverified facility listings.
tips.push(
    ['09', 'Rain & Evening', '비 오는 날과 저녁', '비가 오면 경사진 골목이나 계단 대신 카페·실내 공간을 이용해 보세요. 저녁에는 밝은 큰길을 이용하고 귀가 교통편을 미리 확인하세요. 혼잡한 곳에서는 무리하게 이동하지 마세요.', 'On rainy days, choose cafés or indoor venues rather than steep lanes or stairs. After dark, use well-lit main streets and plan your journey home. Avoid forcing your way through crowds.'],
    ['10', 'Payment', '결제와 팁', '카드 결제가 널리 이용되지만 해외 카드 사용 가능 여부는 매장에 확인하세요. 소액 현금도 준비하면 편리합니다. 일반 식당에서는 팁이 의무가 아닙니다.', 'Cards are widely accepted, but check whether a venue accepts your foreign card. Carry some cash as a backup. Tipping is not generally required in restaurants.'],
    ['11', 'Language & Connectivity', '한국어와 통신', '필요한 경우 “화장실이 어디예요?”, “카드 되나요?”라고 물어보세요. 방문할 장소의 한글 주소를 저장하고 eSIM이나 로밍 지원 여부를 확인하세요.', 'Useful phrases: “Hwajangsiri eodiyeyo?” (Where is the restroom?) and “Kadeu doenayo?” (Can I pay by card?). Save destinations in Korean and check eSIM or roaming compatibility.'],
    ['12', 'Emergency & Help', '긴급 상황과 관광 안내', '한국 내 긴급 신고는 경찰 112, 화재·구급 119입니다. 일반 관광 안내와 통역 지원은 1330을 이용하세요. 긴급 상황에서는 1330보다 112 또는 119에 먼저 연락하세요.', 'In Korea, call 112 for police or 119 for fire and ambulance emergencies. For general tourist information and interpretation, call 1330. In an emergency, contact 112 or 119 first.']
);
const fallback = { USD: 0.00072, EUR: 0.00067, JPY: 0.11, CNY: 0.0052 };
function CurrencyCalculator({ lang }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [amount, setAmount] = useState('100000');
    const [currency, setCurrency] = useState('USD');
    const [data, setData] = useState({ rates: fallback, date: '', status: 'loading' });
    const [attempt, setAttempt] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        let active = true;
        const timer = setTimeout(() => controller.abort(), 8000);
        fetch('https://api.frankfurter.dev/v2/rates?base=KRW&quotes=USD,EUR,JPY,CNY', { signal: controller.signal }).then(r => {
            if (!r.ok)
                throw new Error('HTTP error');
            return r.json();
        }).then(rows => {
            const rates = Object.fromEntries(rows.map(r => [r.quote, r.rate]));
            if (!Object.keys(fallback).every(c => Number.isFinite(rates[c]) && rates[c] > 0))
                throw new Error('Missing rates');
            if (active)
                setData({ rates, date: Object.fromEntries(rows.map(r => [r.quote, r.date])), status: 'ready' });
        }).catch(() => {
            if (active)
                setData({ rates: fallback, date: '', status: 'fallback' });
        }).finally(() => clearTimeout(timer));
        return () => {
            active = false;
            clearTimeout(timer);
            controller.abort();
        };
    }, [attempt]);
    const valid = amount !== '' && Number.isFinite(Number(amount)) && Number(amount) >= 0;
    const locale = lang === 'ko' ? 'ko-KR' : 'en-US';
    const format = n => new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n);
    return <div className="currency-panel"><div className="currency-header"><div className="eyebrow">TRAVEL TOOL / 01</div><button className="refresh-rate" onClick={() => {
            setData(d => ({ ...d, status: 'loading' }));
            setAttempt(a => a + 1);
        }} disabled={data.status === 'loading'} aria-label={t('환율 새로고침', 'Refresh rates')}>↻</button></div><h2>Currency calculator.</h2><p>{t('원화를 외화로 간편하게 환산해 보세요.', 'Convert Korean won into another currency.')}</p><div className="currency-fields"><label>KRW<input type="number" min="0" step="any" value={amount} onChange={e => setAmount(e.target.value)}/></label><label>{t('통화', 'Currency')}<select value={currency} onChange={e => setCurrency(e.target.value)}>{Object.keys(fallback).map(c => <option key={c}>{c}</option>)}</select></label></div><div className="currency-result" aria-live="polite">{valid && data.status !== 'loading' ? format(Number(amount) * data.rates[currency]) : '—'}</div><div className="rate-status" role="status"><span className="dot"/>{data.status === 'ready' ? `${t('최신 제공 기준 환율', 'Latest reference rate')} · ${data.date[currency]}` : data.status === 'loading' ? t('환율 불러오는 중...', 'Loading rates...') : t('연결 실패 · 예시 고정 환율 사용', 'Connection failed · illustrative fixed rates')}</div><p className="small muted">{t('일별 기준 환율이며 실제 결제 금액과 다를 수 있습니다.', 'Daily reference rates may differ from actual payment amounts.')} <a href="https://frankfurter.dev/" target="_blank" rel="noreferrer">Frankfurter API ↗</a></p></div>;
}
export default function Tips({ lang }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [openTip, setOpenTip] = useState('01');
    return <section className="shell page"><div className="page-heading"><div className="eyebrow">03 / TRAVEL ESSENTIALS</div><h1 lang="en">Travel <em>smart.</em></h1><p>{t('이태원 여행 전 알아두면 좋은 정보.', 'What to know before visiting Itaewon.')}</p></div><div className="tips-layout"><div className="tips-list">{tips.map(([no, title, ko, desc, en]) => <article key={no} className="tip-row tip-accordion"><h2 className="tip-heading"><button type="button" className="tip-toggle" id={'tip-button-' + no} aria-expanded={openTip === no} aria-controls={'tip-panel-' + no} onClick={() => setOpenTip(current => current === no ? null : no)}><span className="eyebrow">{no}</span><span className="tip-label"><span>{title}</span>{lang === 'ko' && <small>{ko}</small>}</span><span className="tip-symbol" aria-hidden="true">{openTip === no ? '−' : '+'}</span></button></h2><div id={'tip-panel-' + no} className="tip-panel" role="region" aria-labelledby={'tip-button-' + no} hidden={openTip !== no}><p>{t(desc, en)}</p></div></article>)}</div><CurrencyCalculator lang={lang}/></div></section>;
}
