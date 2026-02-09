
function setup() {
    createCanvas(512, 512);
    frameRate(50);
    noFill();
}

function draw() {
    background(27, 19, 28);

    // background
    stroke(0);
    var standardDeviation = 400;
    for (var i = 0; i < 5000; i++) {
        var backDist = randomGaussian(0, standardDeviation);
        var b = createVector(backDist, random(-height, height));
        point(b.x, b.y);
    }

    // 3/4 yellow circle
    stroke(243, 250, 115, 100);
    translate(width / 10, height / 10);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(0, 1), random(0, 1)) * width) / 10;
        var angle = random(2, PI * 2);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
// turquoise negative space 1/4
stroke(61, 255, 190);
    translate(width / 0, height / 0);
    for (var i = 0; i < 5000; i++) {
        var cirDist = (max(random(10, 1), random(0, 1)) * width) / 9;
        var angle = random(0, PI * 1);
        var c = createVector(cos(angle), sin(angle));
        c.mult(cirDist);
        point(c.x, c.y);
    }
    // top line
    stroke(240, 34, 7);
    for (var i = 0; i < 500; i++) {
        var lineX = random(10, 350);
        var lineY = random(20 - 10, 20 + 10);
        point(lineX, lineY);
    }

    // bottom line
    for (var i = 0; i < 2000; i++) {
        var lineX = random(80, 50);
        var lineY = random(320 - 10, 320 + 100);
        point(lineX, lineY);
    }

    // left & right lines
    for (var i = 0; i < 1000; i++) {
        var leftLineX = random(60 - 100, 90 + 10);
        var leftLineY = max(random(10, 330), random(10, 330));
        point(leftLineX, leftLineY);

        var rightLineX = random(340 - 10, 380 + 10);
        var rightLineY = max(random(10, 330), random(10, 330));
        point(rightLineX, rightLineY);
    }

    // square purple
    stroke(200, 115, 250);
    for (var i = 0; i < 5000; i++) {
        var sqX = random(100, 250);
        var sqY = random(80, 230);
        push();
        rotate(-PI / 5);
        point(sqX, sqY);
        pop();
    }

    // square shadow cyan
    stroke(157, 245, 242);
    for (var i = 0; i < 5000; i++) {
        var sqBX = min(random(100, 250), random(100, 250));
        var sqBY = max(random(80, 230), random(80, 230));
        push();
        rotate(-PI / 5);
        point(sqBX, sqBY);
        pop();
    }

    // wave turquoise
    push();
    stroke(157, 245, 242);
    translate(0, height / 2 + 10);
    var amp = 20;
    for (var i = 0; i < 2000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 8) * amp;
        waveY += random(-15, 15);
        point(waveX, waveY);
    }
    pop();

    // wave pink
    push();
    stroke(245, 130, 224);
    translate(0, height / 2);
    var amp = 20;
    for (var i = 0; i < 5000; i++) {
        var waveX = random(0, width);
        var waveY = cos((waveX / width) * PI * 6) * amp;
        waveY += random(-15, 15);
        point(waveX, waveY);
    }
    pop();
}
