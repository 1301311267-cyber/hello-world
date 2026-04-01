console.log("script started");

function start() {
    console.log("click");
    console.log(Math.random() * window.innerWidth);
    createCircle();
}

function createCircle() {
    // create a div for the circle 
    let circle = document.createElement("div");

    // set some text and styles
    circle.innerText = "1";
    circle.style.width = "115px";
    circle.style.height = "115px";
    circle.style.backgroundColor = "white";
    circle.style.borderRadius = "30px";
    circle.style.textAlign = "center";
    circle.style.alignContent = "center";
    circle.style.color = "darkpink";
    circle.style.fontSize = "30px";
    // Position circle randomly using absolute
    circle.style.position = "absolute";
    circle.style.left = getRandomX() + "px";
    circle.style.top = getRandomY() + "px";

    // Add to the page
    document.body.appendChild(circle);
}

function getRandomX() {
    let randX = Math.random() * (window.innerWidth - 100);
    return randX;
}

function getRandomY() {
    let randY = Math.random() * (window.innerHeight - 100);
    return randY;
}