import { useState } from 'react';
import { photo, places } from '../data';
const courses = [
    { title: 'A Slow Morning.', ko: '여유로운 아침 산책', image: 'sowol', stops: ['sights-1', 'sights-2', 'sights-6'], notes: [['남산을 바라보며 사진 한 장.', 'Take in the Namsan skyline.'], ['골목을 걷고 카페를 찾아보세요.', 'Wander the alleys and find a café.'], ['나무 사이에서 잠시 쉬어가세요.', 'Finish with a quiet walk.']] },
    { title: 'An Afternoon of Taste.', ko: '취향을 발견하는 오후', image: 'antique', stops: ['sights-3', 'sights-5', 'sights-4'], notes: [['빈티지 가구와 소품을 구경하세요.', 'Browse vintage furniture and objects.'], ['방문 조건을 확인하고 음악을 즐겨보세요.', 'Check admission before enjoying the music.'], ['해방촌의 시장과 작은 가게를 둘러보세요.', 'Explore the market and small shops.']] },
    { title: 'After Dark.', ko: '이태원의 밤', image: 'jazz', stops: ['dining-1', 'nightlife-1', 'nightlife-2'], notes: [['취향에 맞는 세계 요리 식당을 찾아보세요.', 'Find a restaurant serving global cuisine.'], ['공연 일정을 확인하고 라이브 음악을 즐겨보세요.', 'Check schedules for live music.'], ['분위기에 맞는 라운지를 찾아보세요.', 'Find a lounge that suits your mood.']] },
];
export default function Courses({ lang, onSelect }) {
    const [open, setOpen] = useState(null);
    const t = (ko, en) => lang === 'ko' ? ko : en;
    return <section className="courses-section" id="courses" aria-labelledby="courses-heading">
    <div className="section-heading">
    <div>
    <div className="eyebrow">FIELD GUIDE / 03 ROUTES</div>
    <h2 id="courses-heading">The art of wandering.</h2>
    <p>
    {t('취향과 시간대에 맞춰 골라보는 세 가지 여행 테마.', 'Three itineraries for different moods and moments.')}
    </p>
    </div>
    <span className="eyebrow">THE LOCAL EDIT</span>
    </div>
    <div className="courses-grid">
        {courses.map((course, i) => <article className={`course-card ${open === i ? 'course-open' : ''}`} key={course.title}>
      <button className="course-toggle" onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`course-${i}`}>
        <div className="course-image">
        <img src={photo(course.image)} alt={t(course.ko, course.title)} loading="lazy"/>
        <span>0{i + 1} / JOURNEY</span>
        </div>
        <div className="course-title">
        <div>
        <h3>
        {course.title}
        </h3>
        <p>
        {t(course.ko, ['A quiet morning walk', 'An afternoon of discoveries', 'A night in Itaewon'][i])}
        </p>
        </div>
        <span className="course-plus">
        {open === i ? '−' : '+'}
        </span>
        </div>
      </button>
      <div className="course-details" id={`course-${i}`} hidden={open !== i}>
            <ol>
                {course.stops.map((id, j) => {
                    const place = places.find(p => p.id === id);
                    return <li key={id}>
                    <span className="stop-index">0{j + 1}</span>
                    <div>
                    <button onClick={() => onSelect(place)}>{t(place.name, place.title)} ↗</button>
                    <p>
                    {t(...course.notes[j])}
                    </p>
                    </div>
                    </li>;
                })}
            </ol>
            </div>
    </article>)}
    </div>
    <p className="course-disclaimer">
    {t('추천 테마 예시입니다. 실제 이동 경로, 영업시간 및 입장 조건은 방문 전에 확인해 주세요.', 'Illustrative itineraries. Check routes, opening hours and admission before visiting.')}
    </p>
  </section>;
}
