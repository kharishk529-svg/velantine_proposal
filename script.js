function accepted() {
    document.body.innerHTML = `
        <div style="text-align:center; color:white;">
            <h1>YAYYYY!!! 💖🥰</h1>
            <p style="font-size:1.3rem;">
                You just made my heart the happiest! ❤️
            </p>
        </div>
    `;
}

function moveNo() {
    let no = document.getElementById("no");
    no.style.position = "absolute";
    no.style.left = Math.random() * (window.innerWidth - 100) + "px";
    no.style.top = Math.random() * (window.innerHeight - 50) + "px";
}

// Floating hearts
for (let i = 0; i < 20; i++) {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 4) + "s";
    document.body.appendChild(heart);
}
