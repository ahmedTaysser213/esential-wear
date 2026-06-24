let x = 0;
let y = 0;
let locked = false;
let z = 0;
let u = 0;

document.getElementById("datePicker").style.display = "none";

document.getElementById("please").onclick = function() {
    if (locked) return;

    document.getElementById("please").src = "anime-bocchi.webp";

    x++;

    if (x > 2) {
        document.getElementById("heads").textContent = "BRUH CMON";
    }
};

document.getElementById("yes").onclick = function() {

    // 💥 BOOM ON SUBMIT
    if (document.getElementById("yes").textContent === "Submit") {

        document.getElementById("heads").textContent = "💥 SYSTEM OVERLOAD 💥";

        // This triggers the CSS shake animation!
        document.body.classList.add("explosion");

        document.getElementById("container").style.transform = "scale(0.2) rotate(10deg)";
        document.getElementById("container").style.opacity = "0";

        const boom = document.createElement("div");
        boom.textContent = "💥 BOOM 💥";
        boom.style.position = "fixed";
        boom.style.top = "50%";
        boom.style.left = "50%";
        boom.style.transform = "translate(-50%, -50%)";
        boom.style.fontSize = "4rem";
        boom.style.color = "red";
        boom.style.zIndex = "9999";

        document.body.appendChild(boom);

        setTimeout(() => {
            boom.remove();
        }, 1500);

        return;
    }

    document.getElementById("heads").textContent = "OH U ACTUALLY SAID YES :O";
    document.getElementById("please").src = "dess.gif";
    document.getElementById("no").style.display = "none";
    document.getElementById("yes").textContent = "Sure i did bbg";

    u++;

    if (u >= 2) {
        document.getElementById("heads").textContent = "CHOOSE A DATE!!!";
        document.getElementById("please").style.display = "none";
        document.getElementById("datePicker").style.display = "block";
        document.getElementById("yes").textContent = "Submit";
    }
};

document.getElementById("no").onclick = function() {
    if (locked) return;

    y++;

    if (y >= 1) {
        document.getElementById("no").textContent = "i knew u hated me :c";
    }

    if (y >= 2) {
        document.body.style.backgroundColor = "red";
        document.getElementById("container").style.background = "rgb(255, 0, 0)";
        document.getElementById("please").src = "yandere-anime.gif";

        document.getElementById("no").textContent = "i will find you";

        document.getElementById("no").onclick = function() {
            window.open("https://www.google.com/maps/place/Lisbon,+Portugal/@38.7440505,-9.2421375,12z/data=!3m1!4b1!4m6!3m5!1s0xd19331a61e4f33b:0x400ebbde49036d0!8m2!3d38.7222524!4d-9.1393366!16zL20vMDRsbGI?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D");
        };

        document.getElementById("heads").textContent = "i will find you";

        document.getElementById("yes").textContent = "say sorry.";
        document.getElementById("yes").style.backgroundColor = "black";
        document.getElementById("no").style.backgroundColor = "black";

        document.getElementById("heads").style.fontSize = "80px";

        locked = true;

        // "Say sorry" reset logic
        document.getElementById("yes").onclick = function() {
            document.getElementById("heads").style.fontSize = "28px";
            document.getElementById("heads").textContent = "goodboy. now would u go on a date with me :3";

            document.getElementById("please").src = "please.gif";
            document.getElementById("container").style.background = "rgba(252, 222, 255, 0.85)";

            document.getElementById("yes").textContent = "Yes";
            document.getElementById("no").textContent = "No";

            // NO button hover evade logic
            document.getElementById("no").onmouseover = function() {
                z++;

                const noBtn = document.getElementById("no");
                const container = document.getElementById("container");

                const maxX = container.clientWidth - noBtn.offsetWidth;
                const maxY = container.clientHeight - noBtn.offsetHeight;

                noBtn.style.backgroundColor = "red";
                noBtn.style.position = "absolute";

                noBtn.style.left = Math.random() * maxX + "px";
                noBtn.style.top = Math.random() * maxY + "px";

                if (z >= 4) {
                    document.getElementById("heads").textContent = "i give up :c";
                    document.getElementById("no").style.display = "none";
                    document.getElementById("yes").style.display = "none";
                    document.getElementById("please").src = "anime-bocchi.webp";
                }
            };
        };
    }
};