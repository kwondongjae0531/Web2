import { useEffect, useRef, useState } from 'react';
import Heart from './Heart';
import { imageUrl, responsiveImage } from '../data';
const notes = {
    'sights-1': ['맑은 날 남산과 도심을 함께 담기 좋아요.', 'A great view of N Seoul Tower and the city on a clear day.'],
    'sights-2': ['작은 카페와 상점을 따라 골목을 천천히 걸어보세요.', 'Take your time exploring the small cafés and shops.'],
    'sights-3': ['상점마다 다른 빈티지 소품과 가구를 만나보세요.', 'Discover different vintage objects and furniture in each shop.'],
    'sights-4': ['해방촌 골목과 함께 둘러보면 좋아요.', 'Pair your visit with a walk through Haebangchon.'],
    'sights-5': ['방문 전 이용 조건과 운영시간을 확인하세요.', 'Check admission conditions and opening hours before visiting.'],
    'sights-6': ['편한 신발을 신고 여유롭게 산책해 보세요.', 'Bring comfortable shoes for a leisurely walk.'],
};
// Suggested visit lengths, not measured times or current venue conditions.
const visitFacts = {
    'sights-1': [['10–20분', '10–20 min'], ['전망·사진 촬영', 'Views and photography'], ['공공 보행 공간', 'Public walkway']],
    'sights-2': [['30–60분', '30–60 min'], ['골목 산책·카페', 'Side streets and cafés'], ['경사 구간 · 매장별 요금 별도', 'Hills; individual venues charge separately']],
    'sights-3': [['30–60분', '30–60 min'], ['빈티지 상점 구경', 'Browse vintage shops'], ['매장별 운영시간 확인', 'Check individual shop hours']],
    'sights-4': [['30–60분', '30–60 min'], ['시장 산책·식사', 'Market stroll and food'], ['매장별 휴무·영업시간 확인', 'Check individual opening days and hours']],
    'sights-5': [['30–60분', '30–60 min'], ['음악·디자인 감상', 'Music and design'], ['공간별 입장 조건 확인', 'Check admission rules for each space']],
    'sights-6': [['30–60분', '30–60 min'], ['남산 자락 산책', 'Walk along the slopes of Namsan'], ['경사·계단과 날씨 확인', 'Check slopes, steps and weather']]
};
// Dining and nightlife entries describe themes, not specific businesses.
const searchTerms = {
    'dining-1': '세계 요리 음식점', 'dining-2': '퓨전 한식',
    'dining-3': '중동 음식점 케밥', 'dining-4': '텍사스 바비큐',
    'dining-5': '피자 수제맥주', 'dining-6': '브런치 카페',
    'nightlife-1': '재즈바 라이브 공연', 'nightlife-2': '라운지',
    'nightlife-3': '수제맥주 펍',
};
export default function PlaceModal({ place, onClose, lang, saved, toggleSaved }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const ref = useRef(null);
    const closeTimer = useRef(null);
    const [closing, setClosing] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);
    const [mapOpen, setMapOpen] = useState(false); // Local Essentials
    function closeAnimated() {
        if (closeTimer.current !== null)
            return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            onClose();
            return;
        }
        setClosing(true);
        closeTimer.current = setTimeout(onClose, 160);
    }
    useEffect(() => {
        const dialog = ref.current;
        if (!dialog.open)
            dialog.showModal();
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            clearTimeout(closeTimer.current);
            closeTimer.current = null;
            dialog.close();
            document.body.style.overflow = previous;
        };
    }, []);
    const isSight = place.category === 'sights';
    const isDining = place.category === 'dining';
    const category = isSight ? t('명소', 'Places') : isDining ? t('음식', 'Dining') : t('문화', 'Culture');
    const facts = visitFacts[place.id] || (isDining
        ? [['40–90분', '40–90 min'], ['식사 또는 카페 휴식', 'Meal or café break'], ['메뉴·가격·식이 조건 확인', 'Check menu, prices and dietary needs']]
        : [['60–90분', '60–90 min'], ['저녁 여가', 'Evening leisure'], ['공연·예약·이용 조건 확인', 'Check events, reservations and entry rules']]);
    const labels = [[ '추천 체류', 'Suggested stay' ], ['방문 목적', 'Good for'], ['방문 전 확인', 'Before visiting']];
    const note = notes[place.id] || (isDining
        ? ['방문 전 검색 결과에서 메뉴와 영업시간을 확인하세요.', 'Check menus and opening hours before visiting.']
        : ['방문 전 공연 일정과 이용 조건을 확인하세요.', 'Check event schedules and entry conditions before visiting.']);
    const mapLabel = isSight ? t('지도에서 보기', 'Find on map') : isDining ? t('주변 음식점 찾기', 'Find restaurants') : t('관련 공간 찾기', 'Find venues');
    const query = `서울 용산구 이태원 ${searchTerms[place.id] || place.name}`;
    const googleQuery = lang === 'en' ? `${place.title}, Itaewon, Yongsan, Seoul, South Korea` : query;
    const mapOptions = [
        { label: t('네이버 지도', 'NAVER Map'), href: `https://map.naver.com/p/search/${encodeURIComponent(query)}` },
        { label: t('카카오맵', 'KakaoMap'), href: `https://map.kakao.com/link/search/${encodeURIComponent(query)}` },
        { label: 'Google Maps', href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(googleQuery)}` }
    ];
    return <dialog ref={ref} className={`place-dialog ${closing ? 'is-closing' : ''}`} onCancel={e => {
            e.preventDefault();
            closeAnimated();
        }} onClick={e => {
            if (e.target === e.currentTarget)
                closeAnimated();
        }} aria-labelledby="modal-heading" aria-describedby="modal-description">
    <div className="dialog-content">
      <button className="close-dialog" onClick={closeAnimated} aria-label={t('닫기', 'Close')} autoFocus>×</button>
      <div className="dialog-media">{imageFailed ? <div className="dialog-image-fallback">{t('이미지를 불러올 수 없습니다.', 'Image unavailable.')}</div> : <img src={imageUrl(place)} {...responsiveImage(imageUrl(place), '(max-width: 650px) 90vw, 450px')} alt={t(place.name, place.title)} decoding="async" onError={() => setImageFailed(true)}/>}</div>
      <div className="dialog-text">
        <div className="eyebrow">{category} / FIELD GUIDE</div>
        <h2 id="modal-heading" lang={lang}>{t(place.name, place.title)}</h2>
        {lang === 'ko' && <p className="card-name" lang="en">{place.title}</p>}
        <p id="modal-description" className="dialog-description">{t(place.description, place.en)}</p>
        <dl className="visitor-facts">
          {facts.map((fact, i) => <div key={i}><dt>{t(...labels[i])}</dt><dd>{t(...fact)}</dd></div>)}
        </dl>
        <div className="detail-note"><span className="eyebrow">{t('방문 팁', 'VISIT NOTE')}</span><p>{t(...note)}</p></div>
        <div className="dialog-actions">
          <button type="button" className="solid-button map-choice-toggle" aria-expanded={mapOpen} aria-controls="modal-map-options" onClick={() => setMapOpen(open => !open)}>{mapLabel}<span aria-hidden="true">{mapOpen ? '⌃' : '⌄'}</span></button>
          <button className="outline-button" aria-pressed={saved} onClick={() => toggleSaved(place.id)}><Heart filled={saved}/>{saved ? t('저장됨', 'Saved') : t('저장하기', 'Save')}</button>
        </div>
        <div className="modal-map-options" id="modal-map-options" hidden={!mapOpen}>
          {mapOptions.map(option => <a key={option.label} href={option.href} target="_blank" rel="noopener noreferrer" onClick={() => setMapOpen(false)}>{option.label}<span aria-hidden="true">↗</span><span className="local-visually-hidden">{t(' (새 탭)', ' (opens in a new tab)')}</span></a>)}
        </div>
        {!isSight && <p className="dialog-disclaimer">{t('특정 업체 정보가 아닌 카테고리 소개입니다.', 'A category guide, not a listing for a specific business.')}</p>}
        {!place.local && <p className="dialog-disclaimer">{t('이미지는 참고 사진입니다.', 'Illustrative photograph.')}</p>}
      </div>
    </div>
  </dialog>;
}
