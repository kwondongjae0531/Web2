# ITAEWON.

*Seoul City Guide — A little more Itaewon.*

익숙한 서울에서 만나는 낯선 세계.

![ITAEWON 홈 화면](docs/preview/home.jpg)

## 01 / About

이태원의 골목과 음식, 문화를 소개하는 React 기반 여행 가이드입니다. 1학기 웹프로그래밍기초 수업에서 제작한 홈페이지를 바탕으로, 장소 탐색부터 개인 여행 일정 구성까지 자연스럽게 이어지도록 재구현했습니다.

아이보리, 차콜, 올리브 색상과 세리프 타이포그래피를 활용해 독립 여행 매거진의 분위기를 담았으며, 국내 방문객과 외국인 관광객이 편리하게 이용할 수 있도록 구성했습니다.

## 02 / Features

| Page | Description |
| --- | --- |
| Home | 이태원 소개, 첫 방문 안내, 2시간·4시간·하루 추천 코스 |
| Explore | 15개 장소·테마 탐색, 검색, 카테고리 필터, 즐겨찾기, 상세 정보 |
| My Journey | 명소 지도, 개인 여행 일정 추가·편집 및 복사 |
| Travel Tips | 교통·결제·방문 안내, 환율 계산기 |
| Guestbook | 방문 후기 작성 및 삭제 |

모든 페이지는 한국어·영어 전환, 라이트·다크모드 및 반응형 화면을 지원합니다. 즐겨찾기, 여행 일정, 방명록은 LocalStorage를 사용해 현재 브라우저에 저장합니다.

## 03 / Design

사진과 타이포그래피를 중심으로 정보를 구성하고, 제한된 색상과 일정한 여백을 사용해 화면의 일관성을 유지했습니다.

![다크모드 둘러보기 화면](docs/preview/explore-dark.jpg)

<img src="docs/preview/mobile.jpg" alt="모바일 홈 화면" width="280">

*Dark mode & responsive layout*

## 04 / Tech Stack

- React · JavaScript (JSX)
- React Router (HashRouter) · Vite
- CSS · LocalStorage
- OpenStreetMap · Frankfurter API

함수형 컴포넌트와 React Hooks를 사용해 페이지, 공통 UI 및 상태 관리를 구성했습니다.

## 05 / Getting Started

Node.js와 npm이 설치된 환경에서 실행할 수 있습니다.

```bash
git clone https://github.com/kwondongjae0531/Web2.git
cd Web2/itaewon-react
npm install
npm run dev
```

터미널에 표시된 로컬 주소로 접속하면 됩니다. 외부 지도, 이미지, 환율 정보는 인터넷 연결이 필요할 수 있습니다.

```bash
npm run build
```

위 명령어로 배포용 빌드 파일을 생성할 수 있습니다.

## 06 / References

- [사진 출처](public/photo-credits.txt) · [여행 정보 참고 자료](public/travel-info-sources.txt)
- [OpenStreetMap](https://www.openstreetmap.org/copyright) · [Frankfurter](https://frankfurter.dev/)

---

한국폴리텍대학 정수캠퍼스 · 인공지능소프트웨어과  
웹프로그래밍활용 기말 프로젝트
