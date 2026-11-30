export const places = [
    {
        "id": "dining-1",
        "category": "dining",
        "title": "Global Cuisines",
        "name": "세계 요리",
        "en": "Different culinary traditions in one neighborhood.",
        "description": "한 동네에서 만나는 세계의 다양한 식탁.",
        "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=60",
        "local": false
    },
    {
        "id": "dining-2",
        "category": "dining",
        "title": "Fusion Korean",
        "name": "퓨전 한식",
        "en": "A fresh take on familiar Korean flavors.",
        "description": "익숙한 한식에 더해진 새로운 감각.",
        "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=500&q=60",
        "local": false
    },
    {
        "id": "dining-3",
        "category": "dining",
        "title": "Middle Eastern",
        "name": "중동 요리",
        "en": "Middle Eastern flavors, from kebab to hummus.",
        "description": "케밥과 후무스로 만나는 중동의 풍미.",
        "image": "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=500&q=60",
        "local": false
    },
    {
        "id": "dining-4",
        "category": "dining",
        "title": "Texas-style BBQ",
        "name": "텍사스 바비큐",
        "en": "Slow-cooked meat and deep smoky flavors.",
        "description": "천천히 익힌 고기와 깊은 훈연 향.",
        "image": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=500&q=60",
        "local": false
    },
    {
        "id": "dining-5",
        "category": "dining",
        "title": "Pizza & Craft Beer",
        "name": "피자와 수제 맥주",
        "en": "A slice of pizza and a craft beer.",
        "description": "피자 한 조각과 수제 맥주가 있는 저녁.",
        "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=60",
        "local": false
    },
    {
        "id": "dining-6",
        "category": "dining",
        "title": "Brunch & Dessert",
        "name": "브런치와 디저트",
        "en": "A slow moment in a neighborhood café.",
        "description": "골목의 작은 카페에서 즐기는 느긋한 시간.",
        "image": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=60",
        "local": false
    },
    {
        "id": "sights-1",
        "category": "sights",
        "title": "Noksapyeong Bridge",
        "name": "녹사평 육교",
        "en": "A city skyline framed by Namsan.",
        "description": "남산과 도심을 한눈에 담는 산책의 시작.",
        "image": "noksapyeong.webp",
        "local": true
    },
    {
        "id": "sights-2",
        "category": "sights",
        "title": "Gyeongnidan-gil",
        "name": "경리단길",
        "en": "A walk past small shops and cafés.",
        "description": "작은 상점과 카페를 따라 걷는 골목.",
        "image": "gyeongnidan.webp",
        "local": true
    },
    {
        "id": "sights-3",
        "category": "sights",
        "title": "Antique Street",
        "name": "앤틱 가구 거리",
        "en": "A street of antique furniture and vintage objects.",
        "description": "오래된 가구와 빈티지 오브제를 만나는 거리.",
        "image": "antique.webp",
        "local": true
    },
    {
        "id": "sights-4",
        "category": "sights",
        "title": "Sinheung Market",
        "name": "신흥시장",
        "en": "Where an old market meets new tastes.",
        "description": "오래된 시장과 새로운 취향이 교차하는 곳.",
        "image": "sinheung.webp",
        "local": true
    },
    {
        "id": "sights-5",
        "category": "sights",
        "title": "Music Library",
        "name": "뮤직 라이브러리",
        "en": "A space for records, music and design.",
        "description": "LP와 음악, 그리고 디자인이 어우러지는 공간.",
        "image": "music-library.webp",
        "local": true
    },
    {
        "id": "sights-6",
        "category": "sights",
        "title": "Sowol-ro Path",
        "name": "소월로 산책길",
        "en": "A slower pace along the slopes of Namsan.",
        "description": "남산 자락에서 잠시 속도를 늦추는 길.",
        "image": "sowol.webp",
        "local": true
    },
    {
        "id": "nightlife-1",
        "category": "nightlife",
        "title": "Jazz Bars & Live Music",
        "name": "재즈바와 라이브 음악",
        "en": "A night accompanied by live music.",
        "description": "라이브 음악과 함께 깊어지는 이태원의 밤.",
        "image": "jazz.webp",
        "local": true
    },
    {
        "id": "nightlife-2",
        "category": "nightlife",
        "title": "Global Lounges",
        "name": "글로벌 라운지",
        "en": "An evening where different cultures meet.",
        "description": "서로 다른 취향과 문화가 만나는 밤.",
        "image": "lounge.webp",
        "local": true
    },
    {
        "id": "nightlife-3",
        "category": "nightlife",
        "title": "Craft Pubs",
        "name": "수제 맥주 펍",
        "en": "A moment to discover different craft beers.",
        "description": "다양한 수제 맥주를 발견하는 시간.",
        "image": "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=500&q=60",
        "local": false
    }
];
export const imageUrl = (place) => place.local ? `${import.meta.env.BASE_URL}images/${place.image}` : place.image;
// Request the same Unsplash photograph at a width suited to the screen.
export function responsiveImage(src, sizes) {
    if (!src.startsWith('https://images.unsplash.com/')) return {};
    const variants = [480, 800, 1200].map(width => {
        const url = new URL(src);
        url.searchParams.set('w', String(width));
        return `${url.href} ${width}w`;
    });
    return { srcSet: variants.join(', '), sizes };
}
export const photo = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;
