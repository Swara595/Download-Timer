let btn = document.querySelector("button");
let inner = document.querySelector(".inner");
let h2 = document.querySelector("h2");
let grow = 0;
btn.addEventListener("click", () => {
    let num = 50 + Math.floor(Math.random() * 50);
    let int = setInterval(function () {
        grow++;
        h2.innerHTML = grow + "%";
        inner.style.width = grow + "%";

    }, num);

    setTimeout(function () {
        clearInterval(int);
        btn.innerHTML = "Downloaded";
        btn.style.opacity = "0.8";
        btn.style.pointerEvents = "none";
    }, num * 100);

    console.log(`Downloaded in ${num/10} seconds`);
});