const routes = {
    "/": "<h2>home..</h2><p>SPA</p>",
    "/about": "<h2>hi</h2><p>History API로 만든 첫 페이지입니다.</p>",
    "404": "<h2>⚠️ error</h2><p>길을 잃으셨나요? 페이지를 찾을 수 없어요.</p>"
};

const render = (path) => {
    const root = document.getElementById("root");
    root.innerHTML = routes[path] || routes["404"];
};

// 버튼 클릭 시 호출될 함수
window.route = (path) => {
    window.history.pushState({}, "", path);
    render(path);
};

// 뒤로가기 버튼을 눌렀을 때 실행
window.onpopstate = () => {
    render(window.location.pathname);
};

// 제일 처음 페이지를 열었을 때 현재 주소에 맞는 화면
render(window.location.pathname);