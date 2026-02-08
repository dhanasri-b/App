function login() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user !== "" && pass !== "") {
        localStorage.setItem("loggedIn", "true");
        showDashboard();
    } else {
        alert("Enter username and password");
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    document.getElementById("dashboardPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

function showDashboard() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboardPage").style.display = "block";
    loadPage("home");
}

function loadPage(page) {
    var content = document.getElementById("content");

    if (page === "home") {
        content.innerHTML =
        '<div class="section">' +
        '<h2>Dashboard Overview</h2>' +
        '<p>Track your entrepreneurship learning and growth</p>' +
        '<div class="stats">' +
        '<div class="stat">Ideas Explored: 6</div>' +
        '<div class="stat">Skills Learned: 8</div>' +
        '<div class="stat">Level: Intermediate</div>' +
        '</div></div>';
    }

    if (page === "ideas") {
        content.innerHTML =
        '<div class="section">' +
        '<h2>Startup Ideas</h2>' +
        '<div class="cards">' +
        '<div class="card">E-commerce Startup</div>' +
        '<div class="card">Agri Business</div>' +
        '<div class="card">EdTech Platform</div>' +
        '<div class="card">Social Impact Startup</div>' +
        '</div></div>';
    }

    if (page === "skills") {
        content.innerHTML =
        '<div class="section">' +
        '<h2>Entrepreneurial Skills</h2>' +
        '<ul>' +
        '<li>Leadership</li>' +
        '<li>Marketing Strategy</li>' +
        '<li>Financial Planning</li>' +
        '<li>Risk Management</li>' +
        '<li>Problem Solving</li>' +
        '</ul></div>';
    }

    if (page === "progress") {
        content.innerHTML =
        '<div class="section">' +
        '<h2>Our Progress</h2>' +
        '<div class="progress-box">' +
        '<div class="progress-label">Idea Development – 70%</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:70%"></div></div>' +
        '</div>' +
        '<div class="progress-box">' +
        '<div class="progress-label">Skills Growth – 65%</div>' +
        '<div class="progress-bar"><div class="progress-fill" style="width:65%"></div></div>' +
        '</div>' +
        '</div>';
    }
}

if (localStorage.getItem("loggedIn")) {
    showDashboard();
}
