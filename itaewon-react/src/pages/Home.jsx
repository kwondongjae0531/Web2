import FirstVisit from '../components/FirstVisit';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { photo, responsiveImage } from '../data';
const slides = [['noksapyeong', 'Noksapyeong', '녹사평 육교'], ['antique', 'Antique Street', '앤틱 가구 거리'], ['sinheung', 'Sinheung Market', '신흥시장'], ['music-library', 'Music Library', '뮤직 라이브러리']];
// Category covers are separate from the landmark/detail photographs.
const covers = [
    { title: 'Places', ko: '걷고 싶은 골목과 장면', en: 'Streets worth wandering', category: 'sights', image: 'https://images.unsplash.com/photo-1605656761288-05f68742b776?auto=format&fit=crop&w=1200&q=85', alt: '이태원의 가을 은행나무와 거리 / Autumn street in Itaewon', credit: 'KIBOCK DO', source: 'https://unsplash.com/photos/jI09c-eLMYg' },
    { title: 'Dining', ko: '이태원에서 만나는 다양한 맛', en: 'A taste of the world', category: 'dining', image: 'https://images.unsplash.com/photo-1763867641433-e7d2c0f62361?auto=format&fit=crop&w=1200&q=85', alt: '다채로운 음식이 놓인 식탁 / Colorful gourmet dishes', credit: 'Neon Wang', source: 'https://unsplash.com/photos/rlClfxPYxQM' },
    { title: 'Culture', ko: '음악과 취향이 교차하는 순간', en: 'Music, culture and curiosity', category: 'nightlife', image: 'https://images.unsplash.com/photo-1774514580566-c67d71613769?auto=format&fit=crop&w=1200&q=85', alt: '피아노와 드럼이 있는 재즈 공연 공간 / Jazz stage with piano and drums', credit: 'Neon Wang', source: 'https://unsplash.com/photos/6Amtqr_1TDw' },
];
function CategoryCover({ cover, index, lang }) {
    const [failed, setFailed] = useState(false);
    const [loaded, setLoaded] = useState(false);
    return <Link className="feature-card" to={`/explore?category=${cover.category}`}>
    <div className="feature-image category-cover">
      <div className="cover-fallback" aria-hidden="true"><small>ITAEWON / FIELD GUIDE</small><strong>{cover.title}.</strong></div>
      {!failed && <img src={cover.image} {...responsiveImage(cover.image, '(max-width: 380px) 95vw, (max-width: 650px) 60vw, 420px')} alt={lang === 'ko' ? cover.alt.split(' / ')[0] : cover.alt.split(' / ')[1]} loading="lazy" decoding="async" onLoad={() => setLoaded(true)} onError={() => setFailed(true)}/>}
      {!failed && !loaded && <div className="image-skeleton" aria-hidden="true"/>}
      <span>0{index + 1}</span>
    </div>
    <div className="feature-title"><h3>{cover.title}</h3><span aria-hidden="true">↗</span></div>
    <p>{lang === 'ko' ? cover.ko : cover.en}</p>
  </Link>;
}
export default function Home({ lang }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [failedSlides, setFailedSlides] = useState([]);
    useEffect(() => {
        if (!playing)
            return;
        const timer = setInterval(() => setIndex(i => (i + 1) % slides.length), 5000);
        return () => clearInterval(timer);
    }, [playing]);
    const slide = slides[index];
    return <div className="home shell"><section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="dot"/> SEOUL, SOUTH KOREA / VOL. 01</div><h1 lang="en">A little more<br /><em>Itaewon.</em></h1><p className="hero-ko">{t('익숙한 서울에서 만나는 낯선 세계.', 'A different side of a familiar city.')}</p><p className="hero-description">{t('낮에는 골목을 걷고, 밤에는 새로운 문화를 만나다.', 'Wander the streets by day. Discover new cultures by night.')}<br />{t('이태원의 풍경과 취향을 발견하는 작은 여행 가이드.', 'An independent guide to the neighborhood and its stories.')}</p><Link className="solid-button" to="/explore">{t('이태원 둘러보기', 'Start exploring')} <span>↗</span></Link><div className="hero-index"><span>01 — 04</span><span>THE CITY / THE PEOPLE / THE CULTURE</span></div></div><figure className="hero-photo"><div className="hero-image-wrap">{failedSlides.includes(slide[0]) ? <div className="hero-photo-fallback" role="img" aria-label={t('사진을 불러올 수 없습니다.', 'Photo unavailable.')}><span className="eyebrow">ITAEWON / FIELD NOTES</span><span>{t(slide[2], slide[1])}</span></div> : <img key={slide[0]} className={slide[0] === 'noksapyeong' ? 'hero-noksapyeong' : undefined} src={photo(slide[0])} alt={t(slide[2], slide[1])} fetchPriority="high" decoding="async" onError={() => setFailedSlides(old => [...old, slide[0]])}/> }<span className="photo-tag">FIELD NOTES / 0{index + 1}</span></div><figcaption><span>0{index + 1} / {slide[1].toUpperCase()}</span><span>37° N · SEOUL</span></figcaption><div className="slide-controls"><div className="slide-dots">{slides.map((s, i) => <button key={s[0]} className={i === index ? 'active' : ''} aria-label={t(s[2], s[1])} aria-pressed={i === index} onClick={() => setIndex(i)}/>)}</div><div className="slide-buttons"><button onClick={() => setPlaying(v => !v)} aria-label={playing ? t('자동재생 멈춤', 'Pause slideshow') : t('자동재생', 'Play slideshow')}>{playing ? 'Ⅱ' : '▷'}</button><button onClick={() => setIndex(i => (i + slides.length - 1) % slides.length)} aria-label={t('이전 사진', 'Previous photo')}>←</button><button onClick={() => setIndex(i => (i + 1) % slides.length)} aria-label={t('다음 사진', 'Next photo')}>→</button></div></div></figure></section><section className="feature-section"><div className="section-heading"><div><div className="eyebrow">01 / THE NEIGHBORHOOD EDITION</div><h2>Find your own place.</h2><p>{t('골목, 음식, 문화를 따라 둘러보세요.', 'Explore the neighborhood through its streets, food and culture.')}</p></div><Link to="/explore" className="text-link">{t('전체 장소 보기', 'View all places')} ↗</Link></div><div className="feature-grid">{covers.map((cover, i) => <CategoryCover key={cover.category} cover={cover} index={i} lang={lang}/>)}</div><p className="cover-credit">{t('카테고리 이미지는 여행 분위기를 담은 참고 사진입니다.', 'Category photographs illustrate the travel themes.')} <a href={`${import.meta.env.BASE_URL}photo-credits.txt`} target="_blank" rel="noreferrer">{t('사진 출처', 'Photo credits')} ↗</a></p></section><FirstVisit lang={lang}/><section className="home-bottom"><div><div className="eyebrow">04 / BEFORE YOU GO</div><h2>Make the most of your visit.</h2><p>{t('교통부터 여행 준비까지, 필요한 정보를 한곳에서.', 'Everything you need to prepare for your visit.')}</p></div><Link className="outline-button" to="/tips">{t('여행 정보', 'Travel tips')} ↗</Link></section></div>;
}
