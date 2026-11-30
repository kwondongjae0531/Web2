import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Tips from './pages/Tips';
import Journey from './pages/Journey';
import Guestbook from './pages/Guestbook';
import './App.css';
import Heart from './components/Heart';
import { places } from './data';
function getPreference(key) {
    try {
        return localStorage.getItem(key);
    }
    catch {
        return null;
    }
}
function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    }
    catch { /* browser storage unavailable */ }
}
function readSaved() {
    try {
        const a = JSON.parse(localStorage.getItem('itaewon-saved') || '[]');
        return Array.isArray(a) ? [...new Set(a)].filter(id => places.some(p => p.id === id)) : [];
    }
    catch {
        return [];
    }
}
function Header({ dark, toggleTheme, lang, setLang, saved }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [menuOpen, setMenuOpen] = useState(false);
    return <header className="site-header" onKeyDown={e => { if (e.key === 'Escape' && menuOpen) { setMenuOpen(false); e.currentTarget.querySelector('.mobile-menu-toggle')?.focus(); } }}><div className="header-inner"><Link className="brand" to="/" onClick={() => setMenuOpen(false)}>ITAEWON<span>.</span><small>SEOUL CITY GUIDE / EST. 2026</small></Link><nav id="main-navigation" className={menuOpen ? 'mobile-open' : ''} aria-label={t('주 메뉴', 'Main navigation')}>{[['/', t('홈', 'Home')], ['/explore', t('둘러보기', 'Explore')], ['/journey', t('나의 여행', 'My Journey')], ['/tips', t('여행 정보', 'Travel Tips')], ['/guestbook', t('방명록', 'Guestbook')]].map(([path, label]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}</nav><div className="header-tools"><Link className="saved-link" to="/explore?category=saved" onClick={() => setMenuOpen(false)} aria-label={t('즐겨찾기', 'Saved places')}><Heart size={22}/> <span>{saved.length}</span></Link><div className="language-toggle" role="group" aria-label={t('언어 선택', 'Language')}><button className={lang === 'ko' ? 'active' : ''} aria-pressed={lang === 'ko'} onClick={() => setLang('ko')}>KR</button><button className={lang === 'en' ? 'active' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button></div><button className="theme-button" aria-pressed={dark} onClick={toggleTheme} aria-label={dark ? t('라이트 모드', 'Light mode') : t('다크 모드', 'Dark mode')}>{dark ? '☀' : '☾'}</button><button type="button" className="mobile-menu-toggle" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? t('메뉴 닫기', 'Close menu') : t('메뉴 열기', 'Open menu')} onClick={() => setMenuOpen(v => !v)}><span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button></div></div></header>;
}
function Footer({ lang }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    return <footer className="site-footer editorial-footer"><div className="shell">
    <div className="footer-top"><div><div className="eyebrow">SEOUL / THE NEIGHBORHOOD EDITION</div><h2>An independent city guide.</h2><p>{t('서울의 또 다른 얼굴, 이태원.', 'A different side of Seoul.')}</p></div><nav className="footer-nav" aria-label={t('하단 메뉴', 'Footer navigation')}>{[['/', t('홈', 'Home')], ['/explore', t('둘러보기', 'Explore')], ['/journey', t('나의 여행', 'My Journey')], ['/tips', t('여행 정보', 'Travel tips')], ['/guestbook', t('방명록', 'Guestbook')]].map(([to, label]) => <Link key={to} to={to}>{label} <span>↗</span></Link>)}</nav></div>
    <Link className="footer-wordmark" to="/" aria-label={t('홈으로', 'Home')}>ITAEWON<span>.</span></Link>
    <div className="footer-bottom"><span>© 2026 ITAEWON. / WEB PROGRAMMING PROJECT</span><button onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>{t('맨 위로', 'Back to top')} ↑</button></div>
  </div></footer>;
}
function BackToTop({ lang }) {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const update = () => setVisible(window.scrollY > 500);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);
    return visible && <button className="back-top" aria-label={lang === 'ko' ? '맨 위로' : 'Back to top'} onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>↑</button>;
}
function ScrollToTop() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        const titles = {
            '/': 'ITAEWON. — Seoul City Guide',
            '/explore': 'Explore — ITAEWON.',
            '/journey': 'My Journey — ITAEWON.',
            '/tips': 'Travel Tips — ITAEWON.',
            '/guestbook': 'Guestbook — ITAEWON.'
        };
        const route = pathname.toLowerCase().replace(/\/+$/, '') || '/';
        document.title = Object.hasOwn(titles, route) ? titles[route] : 'Page not found — ITAEWON.';
    }, [pathname]);
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            const target = ['#courses', '#map', '#planner', '#first-visit'].includes(hash)
                ? document.getElementById(hash.slice(1)) : null;
            const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
            const top = target ? Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 20) : 0;
            window.scrollTo({ top, behavior: 'instant' });
        });
        return () => cancelAnimationFrame(frame);
    }, [pathname, hash]);
    return null;
}
export default function App() {
    const [dark, setDark] = useState(() => getPreference('itaewon-theme') === 'dark');
    const [lang, setLang] = useState(() => getPreference('itaewon-lang') === 'en' ? 'en' : 'ko');
    const [saved, setSaved] = useState(readSaved);
    const [notice, setNotice] = useState(null);
    useEffect(() => {
        if (!notice)
            return;
        const timer = setTimeout(() => setNotice(null), 2300);
        return () => clearTimeout(timer);
    }, [notice]);
    useEffect(() => {
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        savePreference('itaewon-theme', dark ? 'dark' : 'light');
    }, [dark]);
    useEffect(() => {
        document.documentElement.lang = lang;
        savePreference('itaewon-lang', lang);
    }, [lang]);
    useEffect(() => {
        savePreference('itaewon-saved', JSON.stringify(saved));
    }, [saved]);
    const toggleSaved = id => {
        const removing = saved.includes(id);
        setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
        setNotice({ id, removing });
    };
    const noticePlace = notice && places.find(p => p.id === notice.id);
    return <><button type="button" className="skip-to-content" onClick={() => { document.getElementById('main-content')?.focus({preventScroll: true}); window.scrollTo({top: 0, behavior: 'instant'}); }}>{lang === 'ko' ? '본문 바로가기' : 'Skip to content'}</button><ScrollToTop /><Header dark={dark} toggleTheme={() => setDark(v => !v)} lang={lang} setLang={setLang} saved={saved}/><main id="main-content" tabIndex={-1}><Routes><Route path="/" element={<Home lang={lang}/>}/><Route path="/explore" element={<Explore lang={lang} saved={saved} toggleSaved={toggleSaved}/>}/><Route path="/journey" element={<Journey lang={lang} saved={saved} toggleSaved={toggleSaved}/>}/><Route path="/tips" element={<Tips lang={lang}/>}/><Route path="/guestbook" element={<Guestbook lang={lang}/>}/><Route path="*" element={<section className="shell page"><h1>{lang === 'ko' ? '페이지를 찾을 수 없어요.' : 'Page not found.'}</h1><Link to="/">{lang === 'ko' ? '홈으로 돌아가기' : 'Return home'} →</Link></section>}/></Routes></main><Footer lang={lang}/><BackToTop lang={lang}/>{noticePlace && <div className="save-toast" role="status"><Heart filled={!notice.removing}/><div><strong>{lang === 'ko' ? noticePlace.name : noticePlace.title}</strong><span>{lang === 'ko' ? (notice.removing ? '저장 해제했어요.' : '저장한 장소에 추가했어요.') : (notice.removing ? 'Removed from saved.' : 'Added to your collection.')}</span></div><button onClick={() => setNotice(null)} aria-label={lang === 'ko' ? '닫기' : 'Close'}>×</button></div>}</>;
}
