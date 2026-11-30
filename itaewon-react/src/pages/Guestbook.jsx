import { useEffect, useState } from 'react';
const key = 'itaewon-react-reviews';
function readReviews() {
    try {
        const saved = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(saved) ? saved.filter(r => r && typeof r.id === 'string' && typeof r.name === 'string' && typeof r.message === 'string' && typeof r.date === 'string') : [];
    }
    catch {
        return [];
    }
}
export default function Guestbook({ lang }) {
    const t = (ko, en) => lang === 'ko' ? ko : en;
    const [reviews, setReviews] = useState(readReviews);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [sort, setSort] = useState('new');
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(reviews));
        }
        catch { /* browser storage unavailable */ }
    }, [reviews]);
    function submit(e) {
        e.preventDefault();
        if (!name.trim() || !message.trim())
            return;
        setReviews(old => [{ id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, name: name.trim(), message: message.trim(), date: new Date().toLocaleDateString('ko-KR') }, ...old]);
        setName('');
        setMessage('');
    }
    const ordered = sort === 'new' ? reviews : [...reviews].reverse();
    return <section className="shell page"><div className="page-heading"><div className="eyebrow">04 / NOTES FROM THE CITY</div><h1 lang="en">Leave a <em>trace.</em></h1><p>{t('당신이 만난 이태원의 이야기를 남겨주세요.', 'Share a memory from your visit to Itaewon.')}</p></div><div className="guest-layout"><form className="guest-form" onSubmit={submit}><div className="eyebrow">YOUR FIELD NOTES / 01</div><h2>Write a note.</h2><label>{t('이름', 'Name')}<input required maxLength={40} value={name} onChange={e => setName(e.target.value)} placeholder={t('이름을 입력하세요', 'Your name')}/></label><label>{t('메시지', 'Message')}<textarea required maxLength={500} value={message} onChange={e => setMessage(e.target.value)} placeholder={t('어떤 이태원을 만나셨나요?', 'What did you discover in Itaewon?')} rows={6}/></label><span className="small muted">{message.length}/500</span><button className="solid-button" type="submit" disabled={!name.trim() || !message.trim()}>{t('방명록 남기기', 'Post a note')} <span>↗</span></button><p className="small muted">{t('방명록은 현재 브라우저에만 저장됩니다.', 'Notes are stored only in this browser.')}</p></form><div><div className="review-heading"><h2>Visitor notes.</h2><span className="eyebrow">{lang === 'ko' ? `${reviews.length}개` : `${reviews.length} ${reviews.length === 1 ? 'NOTE' : 'NOTES'}`}</span></div>{reviews.length > 0 && <div className="review-sort"><label>{t('정렬', 'Sort')} <select value={sort} onChange={e => setSort(e.target.value)}><option value="new">{t('최신순', 'Newest')}</option><option value="old">{t('오래된순', 'Oldest')}</option></select></label></div>}{ordered.length ? ordered.map(r => <article className="review" key={r.id}><div className="review-top"><div className="review-author"><span className="avatar">{r.name.slice(0, 1).toUpperCase()}</span><strong>{r.name}</strong></div><span className="small muted">{r.date}</span></div><p>{r.message}</p><button className="delete-button" onClick={() => {
                if (window.confirm(t('이 방명록을 삭제할까요?', 'Delete this note?')))
                    setReviews(old => old.filter(x => x.id !== r.id));
            }}>{t('삭제', 'Delete')}</button></article>) : <div className="empty editorial-empty"><span className="empty-kicker" lang="en">VISITOR NOTES</span><p className="empty-title" lang="en">Every visit, a story.</p><p className="empty-message">{t('아직 작성된 방명록이 없어요. 첫 번째 이야기를 남겨주세요.', 'No notes yet. Be the first to share a memory.')}</p></div>}</div></div></section>;
}
