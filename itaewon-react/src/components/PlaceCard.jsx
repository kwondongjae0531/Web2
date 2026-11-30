import { useState } from 'react';
import Heart from './Heart';
import { imageUrl, responsiveImage } from '../data';
export default function PlaceCard({ place, onSelect, lang, saved, toggleSaved, featured = false, showCategory = true }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [imageState, setImageState] = useState('loading');
    return <article className={`place-card ${featured ? 'featured-place' : ''}${showCategory ? '' : ' no-card-meta'}`}>
    <div className="card-visual">
    <button className={`image-button image-${imageState}`} onClick={() => onSelect(place)} aria-label={`${t(place.name, place.title)} ${t('상세 보기', 'details')}`}>
    <img src={imageUrl(place)} {...responsiveImage(imageUrl(place), featured ? '(max-width: 650px) 95vw, (max-width: 1000px) 65vw, 800px' : '(max-width: 380px) 95vw, (max-width: 1000px) 48vw, 420px')} alt={t(place.name, place.title)} loading="lazy" decoding="async" onLoad={() => setImageState('ready')} onError={() => setImageState('failed')} hidden={imageState === 'failed'}/>
    {imageState === 'loading' && <span className="image-skeleton" aria-hidden="true"/>}
        {imageState === 'failed' && <span className="image-placeholder">
        {t('이미지를 불러올 수 없습니다.', 'IMAGE UNAVAILABLE')}
        </span>}
    {featured && <span className="editor-pick">EDITOR’S PICK</span>}
    <span className="card-arrow" aria-hidden="true">↗</span>
    </button>
    <button className={`heart-button ${saved ? 'is-saved' : ''}`} aria-pressed={saved} aria-label={`${t(place.name, place.title)} ${saved ? t('저장 해제', 'remove from saved') : t('저장', 'save')}`} onClick={() => toggleSaved(place.id)}>
    <Heart filled={saved}/>
    </button>
    </div>
    {showCategory && <div className="card-meta">
    <span>
    {(lang === 'ko' ? { sights: '명소', dining: '음식', nightlife: '문화' } : { sights: 'Places', dining: 'Dining', nightlife: 'Culture' })[place.category]}
    </span>
    </div>}
    <button className="card-title" onClick={() => onSelect(place)}>
    {t(place.name, place.title)}
    </button>
        {lang === 'ko' && <p className="card-name" lang="en">
        {place.title}
        </p>}
    <p className="card-description">
    {t(place.description, place.en)}
    </p>
    </article>;
}
