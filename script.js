const API_KEY = 'mxXS0fxkiTgk4kfMCPEGCpjn1cGuHSX24Sz2fdOc';
const TODAY = '2015-09-08'; // 제공된 데이터 날짜 기준 (현재 날짜를 쓰려면 new Date() 사용)

// 탭 전환 함수
function openTab(tabName) {
    const contents = document.getElementsByClassName('tab-content');
    const buttons = document.getElementsByClassName('tab-button');

    for (let content of contents) content.classList.remove('active');
    for (let btn of buttons) btn.classList.remove('active');

    document.getElementById(tabName).classList.add('active');
    event.currentTarget.classList.add('active');
}

// 1. 소행성 데이터 가져오기
async function fetchAsteroids() {
    const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${TODAY}&api_key=${API_KEY}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        const asteroids = data.near_earth_objects[TODAY];

        // 총 개수 표시
        document.getElementById('total-count').innerText = data.element_count;

        let maxSpeed = 0;
        const listContainer = document.getElementById('asteroid-list');

        asteroids.forEach(neo => {
            // 최고 속도 계산
            const speed = parseFloat(neo.close_approach_data[0].relative_velocity.kilometers_per_hour);
            if (speed > maxSpeed) maxSpeed = speed;

            // 소행성 카드 생성
            const card = document.createElement('div');
            card.className = `asteroid-card ${neo.is_potentially_hazardous_asteroid ? 'hazardous' : ''}`;
            
            card.innerHTML = `
                <h3>${neo.name} ${neo.is_potentially_hazardous_asteroid ? '⚠️ 위험' : ''}</h3>
                <p>📏 크기: 약 ${neo.estimated_diameter.meters.estimated_diameter_max.toFixed(2)}m</p>
                <p>🛣️ 지구와의 거리: ${parseFloat(neo.close_approach_data[0].miss_distance.kilometers).toLocaleString()} km</p>
            `;
            listContainer.appendChild(card);
        });

        document.getElementById('max-velocity').innerText = Math.floor(maxSpeed).toLocaleString();

    } catch (error) {
        console.error("소행성 데이터를 불러오는데 실패했습니다.", error);
    }
}

// 2. 오늘의 우주사진(APOD) 가져오기
async function fetchAPOD() {
    // APOD 데이터 날짜는 2026-04-06 예시 데이터 기준
    const url = `https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=2026-04-06`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        document.getElementById('apod-title').innerText = data.title;
        document.getElementById('apod-date').innerText = data.date;
        document.getElementById('apod-explanation').innerText = data.explanation;
        document.getElementById('apod-image').src = data.url;
        document.getElementById('apod-link').href = data.hdurl || data.url;

    } catch (error) {
        console.error("APOD 데이터를 불러오는데 실패했습니다.", error);
    }
}

// 페이지 로드 시 실행
fetchAsteroids();
fetchAPOD();