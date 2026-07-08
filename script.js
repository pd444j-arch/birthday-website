function createFlower(){
    const flower = document.createElement("span");

    flower.innerText = "🌸";
    flower.style.position = "fixed";
    flower.style.top = "-50px";
    flower.style.left = Math.random() * 100 + "vw";
    flower.style.fontSize = "30px";
    flower.style.zIndex = "9999";
    flower.style.pointerEvents = "none";

    document.body.appendChild(flower);

    flower.animate(
        [
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: "translateY(110vh) rotate(360deg)", opacity: 0 }
        ],
        {
            duration: 6000,
            easing: "linear"
        }
    );

    setTimeout(function(){
        flower.remove();
    }, 6000);
}

setInterval(createFlower, 800);



function createConfetti(){
    for(let i = 0; i < 30; i++){
        const confetti = document.createElement("span");

        confetti.innerText = "🎉";
        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-40px";
        confetti.style.fontSize = "25px";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: "translateY(100vh) rotate(360deg)", opacity: 0 }
            ],
            {
                duration: 3000,
                easing: "ease-out"
            }
        );

        setTimeout(function(){
            confetti.remove();
        }, 3000);
    }
}



const cake = document.querySelector(".cake");
const wishMessage = document.querySelector("#wish-message");

if(cake){
    cake.addEventListener("click", function(){
        cake.classList.add("cake-pop");

        if(wishMessage){
            wishMessage.style.display = "block";
        }

        createConfetti();

        setTimeout(function(){
            cake.classList.remove("cake-pop");
        }, 600);
    });
}



const fireworksButton = document.querySelector("#fireworks-btn");
const canvas = document.querySelector("#fireworks-canvas");

if(canvas){
    const ctx = canvas.getContext("2d");

    function resizeCanvas(){
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawFirework(x, y){
        const colors = ["#ff4d88", "#ffd166", "#ffffff", "#ff77aa", "#9b5de5"];

        for(let i = 0; i < 45; i++){
            const particle = document.createElement("span");

            particle.innerText = "✦";
            particle.style.position = "fixed";
            particle.style.left = x + "px";
            particle.style.top = y + "px";
            particle.style.color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.fontSize = "22px";
            particle.style.zIndex = "9999";
            particle.style.pointerEvents = "none";

            document.body.appendChild(particle);

            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 180 + 60;
            const moveX = Math.cos(angle) * distance;
            const moveY = Math.sin(angle) * distance;

            particle.animate(
                [
                    { transform: "translate(0,0) scale(1)", opacity: 1 },
                    { transform: `translate(${moveX}px, ${moveY}px) scale(0)`, opacity: 0 }
                ],
                {
                    duration: 1600,
                    easing: "ease-out"
                }
            );

            setTimeout(function(){
                particle.remove();
            }, 1600);
        }
    }

    function startFireworks(){
        for(let i = 0; i < 8; i++){
            setTimeout(function(){
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight * 0.65;

                drawFirework(x, y);
            }, i * 500);
        }
    }

    if(fireworksButton){
        fireworksButton.addEventListener("click", function(){
            startFireworks();
        });
    }
}
function launchFireworks(){
    for(let burst = 0; burst < 8; burst++){

        setTimeout(function(){

            const centerX = Math.random() * window.innerWidth;
            const centerY = Math.random() * window.innerHeight * 0.6;

            for(let i = 0; i < 70; i++){
                const firework = document.createElement("span");

                firework.innerText = "✦";
                firework.style.position = "fixed";
                firework.style.left = centerX + "px";
                firework.style.top = centerY + "px";
                firework.style.fontSize = "25px";
                firework.style.color = ["#ff4d88", "#ffd166", "#ffffff", "#9b5de5", "#00f5d4"][Math.floor(Math.random() * 5)];
                firework.style.zIndex = "99999";
                firework.style.pointerEvents = "none";

                document.body.appendChild(firework);

                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 220 + 80;

                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;

                firework.animate(
                    [
                        { transform:"translate(0,0) scale(1)", opacity:1 },
                        { transform:`translate(${x}px, ${y}px) scale(0)`, opacity:0 }
                    ],
                    {
                        duration:1800,
                        easing:"ease-out"
                    }
                );

                setTimeout(function(){
                    firework.remove();
                }, 1800);
            }

        }, burst * 400);
    }
}
function openFireworksPage(){
    const fireworksPage = document.querySelector("#fireworks-page");

    if(fireworksPage){
        fireworksPage.scrollIntoView({
            behavior:"smooth"
        });

        setTimeout(function(){
            launchFireworks();
        }, 800);

        setTimeout(function(){
            launchFireworks();
        }, 1800);

        setTimeout(function(){
            launchFireworks();
        }, 2800);
    }
}
function openFireworksPage(){
    const fireworksPage = document.querySelector("#fireworks-page");

    if(fireworksPage){
        fireworksPage.style.display = "flex";

        setTimeout(function(){
            launchFireworks();
        }, 500);

        setTimeout(function(){
            launchFireworks();
        }, 1500);

        setTimeout(function(){
            launchFireworks();
        }, 2500);

        setTimeout(function(){
            launchFireworks();
        }, 3500);
    }
}
function closeFireworksPage(){
    const fireworksPage = document.querySelector("#fireworks-page");

    if(fireworksPage){
        fireworksPage.style.display = "none";
    }
}
let fireworksTimer;

function openFireworksPage(){
    const fireworksPage = document.querySelector("#fireworks-page");

    if(fireworksPage){
        fireworksPage.style.display = "flex";

        launchFireworks();

        clearInterval(fireworksTimer);

        fireworksTimer = setInterval(function(){
            launchFireworks();
        }, 1200);
    }
}

function closeFireworksPage(){
    const fireworksPage = document.querySelector("#fireworks-page");

    if(fireworksPage){
        fireworksPage.style.display = "none";
        clearInterval(fireworksTimer);
    }
}