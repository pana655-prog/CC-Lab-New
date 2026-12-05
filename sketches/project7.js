let cat;
let scene = 1;
let chests = [];
let people = [];
let fishCount = 0;
let finished = false;
let message = "";
let messageTime = 0;

function setup() {
  createCanvas(600, 400).parent("project7-canvas");
  textFont("Arial");
  resetGame();
}

function draw() {
  // Scene selection
  switch (scene) {
    case 1: drawCity(); break;
    case 2: drawPark(); break;
    case 3: drawHome(); break;
  }

  if (!finished) cat.move();

  // Enter subway
  if (scene === 1 && dist(cat.x, cat.y, 300, 185) < 30) {
    scene = 2;
    cat.x = 70; cat.y = 330;
    showMessage("A new city. A new beginning.");
  }

  // Overcome challenges
  if (scene === 2) {
    for (let chest of chests) {
      if (!chest.open && dist(cat.x, cat.y, chest.x, chest.y) < 35) {
        chest.open = true;
        fishCount++;
        showMessage(chest.words);
      }
    }

    // Busy people
    for (let p of people) {
      p.x += p.speed;
      if (p.x < 60 || p.x > 540) p.speed *= -1;

      if (dist(cat.x, cat.y, p.x, p.y) < 28) {
        cat.x = 70; cat.y = 330;
        showMessage("The city moves so fast!");
      }
    }

    // Exit after all challenges
    if (fishCount === 3 && cat.x > 535 && cat.y < 260) {
      scene = 3;
      cat.x = 70; cat.y = 330;
      showMessage("I'm finally finding my place in this city.");
    }
  }

  // Reach the bed
  if (scene === 3 && dist(cat.x, cat.y, 440, 330) < 40) {
    finished = true;
  }

  if (finished) {
    drawSleepingCat();
    drawEnding();
  } else {
    cat.display();
    if (scene === 1) drawSuitcase();
  }

  if (messageTime > 0 && !finished) {
    drawMessage();
    messageTime--;
  }
}

// CAT

class Cat {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.dir = 1;
    this.moving = false;
    this.frame = 0;
    this.t = 0;
  }

  move() {
    this.moving = false;

    if (keyIsDown(LEFT_ARROW)) {
      this.x -= 3; this.dir = -1; this.moving = true;
    }
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += 3; this.dir = 1; this.moving = true;
    }
    if (keyIsDown(UP_ARROW)) {
      this.y -= 3; this.moving = true;
    }
    if (keyIsDown(DOWN_ARROW)) {
      this.y += 3; this.moving = true;
    }

    this.x = constrain(this.x, 45, 565);
    this.y = constrain(this.y, 110, 385);

    if (this.moving) {
      this.t++;
      if (this.t % 12 === 0) this.frame = 1 - this.frame;
    } else {
      this.frame = 0;
      this.t = 0;
    }
  }

  display() {
    let line = color(90, 55, 40);
    let fur = color(235, 195, 145);
    let cream = color(252, 235, 210);
    let pink = color(245, 165, 165);

    push();
    translate(this.x, this.y);
    scale(this.dir * 0.8, 0.8);

    // Tail
    noFill();
    strokeCap(ROUND);
    stroke(line); strokeWeight(15);
    bezier(-38, -28, -68, -26, -68, -58, -52, -60);
    stroke(fur); strokeWeight(10);
    bezier(-38, -28, -68, -26, -68, -58, -52, -60);

    // Legs
    stroke(line);
    strokeWeight(2.5);

    let legX = [-30, -14, 14, 30];
    let group = [0, 1, 1, 0];

    for (let i = 0; i < 4; i++) {
      let swing = 0;
      let lift = 0;

      if (this.moving && group[i] === this.frame) {
        swing = 5;
        lift = 4;
      } else if (this.moving) {
        swing = -5;
      }

      fill(fur);
      rect(legX[i] + swing - 7, -16 - lift, 14, 16, 5);
      fill(cream);
      rect(legX[i] + swing - 7, -7 - lift, 14, 7, 0, 0, 5, 5);
    }

    // Body
    fill(fur);
    ellipse(-1, -32, 85, 50);
    noStroke();

    // Ears
    stroke(line); fill(fur);
    triangle(6, -66, 8, -90, 26, -79);
    triangle(60, -66, 58, -90, 40, -79);
    noStroke(); fill(pink);
    triangle(11, -71, 12, -84, 22, -78);
    triangle(55, -71, 54, -84, 44, -78);

    // Head
    stroke(line); fill(fur);
    ellipse(33, -56, 62, 50);
    noStroke(); fill(cream);
    ellipse(33, -45, 30, 20);

    // Eyes
    fill(40, 25, 25);
    circle(20, -55, 14);
    circle(46, -55, 14);
    fill(255);
    circle(22, -58, 4.5);
    circle(48, -58, 4.5);

    // Nose and mouth
    fill(pink);
    triangle(30, -50, 36, -50, 33, -46);
    noFill(); stroke(line); strokeWeight(1.5);
    arc(30, -45, 6, 6, 0, PI);
    arc(36, -45, 6, 6, 0, PI);

    pop();
  }
}

// SUITCASE

function drawSuitcase() {
  push();
  translate(cat.x, cat.y);
  scale(cat.dir * 0.8, 0.8);

  // Handle
  noFill(); stroke(90, 55, 80); strokeWeight(3);
  line(0, -38, 0, -60);
  line(0, -60, 12, -60);
  line(12, -60, 12, -45);

  // Suitcase body
  strokeWeight(2.5);
  fill(185, 135, 175);
  rect(-14, -43, 32, 38, 5);

  // Decoration
  noStroke(); fill(225, 185, 205);
  rect(-7, -39, 5, 30, 2);

  // Lock
  fill(255, 215, 145);
  rect(7, -25, 6, 8, 2);

  // Wheels
  fill(75, 55, 75);
  circle(-7, -3, 7);
  circle(12, -3, 7);
  pop();
}

// SCENE 1 - NEW YORK CITY

function drawCity() {
  background(185, 165, 195);
  noStroke();

  // Buildings
  fill(125, 100, 145);
  rect(0, 0, 180, 180);
  rect(420, 0, 180, 180);
  fill(100, 80, 125);
  rect(0, 0, 180, 18);
  rect(420, 0, 180, 18);

  // Windows
  fill(255, 215, 140);
  for (let x of [25, 80, 135, 445, 500, 555]) {
    for (let y of [40, 90, 140]) {
      rect(x, y, 28, 25, 3);
    }
  }

  // Sidewalk
  fill(205, 185, 195);
  rect(0, 180, 600, 220);
  stroke(175, 155, 170);
  strokeWeight(1);
  for (let x = 0; x < 600; x += 40) line(x, 180, x, 400);
  for (let y = 180; y < 400; y += 40) line(0, y, 600, y);
  noStroke();

  // Subway entrance
  fill(55, 75, 95);
  rect(225, 75, 150, 115, 8);
  fill(30, 40, 60);
  rect(240, 115, 120, 75);

  // Stairs
  fill(85, 95, 115);
  for (let y of [155, 168, 181]) rect(245, y, 110, 7);

  // Railings
  stroke(70, 110, 115);
  strokeWeight(7);
  line(220, 82, 220, 192);
  line(380, 82, 380, 192);
  noStroke();

  // Subway sign
  fill(255); textAlign(CENTER); textSize(20);
  text("Subway", 300, 105);
  fill(235, 100, 75);
  circle(270, 132, 22);
  fill(80, 130, 220);
  circle(300, 132, 22);
  circle(330, 132, 22);
  fill(255); textSize(12);
  text("A", 270, 136);
  text("C", 300, 136);
  text("E", 330, 136);

  // Fountain
  fill(100, 145, 190);
  ellipse(485, 325, 155, 90);
  fill(145, 200, 235);
  ellipse(485, 320, 130, 70);
  fill(220, 225, 235);
  ellipse(485, 315, 45, 25);
  stroke(165, 220, 255); strokeWeight(5);
  line(485, 310, 485, 275);
  noStroke();

  drawTitle("Lost in the City", "Find the subway entrance!");
}

// SCENE 2 - GROWING IN NEW YORK

function drawPark() {
  background(150, 195, 135);

  // Walking path
  noFill();
  stroke(215, 190, 160); strokeWeight(65);
  bezier(0, 350, 180, 280, 320, 130, 600, 70);
  stroke(235, 215, 185); strokeWeight(48);
  bezier(0, 350, 180, 280, 320, 130, 600, 70);
  noStroke();

  // Pond
  fill(90, 150, 195);
  ellipse(565, 350, 140, 100);
  fill(135, 195, 225);
  ellipse(565, 350, 115, 80);

  // Trees
  drawTree(80, 180);
  drawTree(490, 170);
  drawTree(75, 390);

  // Challenge chests
  for (let chest of chests) drawChest(chest);

  // Busy people
  for (let p of people) drawPerson(p);

  // Exit
  if (fishCount === 3) {
    fill(255, 225, 140);
    rect(530, 180, 65, 45, 8);
    fill(65); textAlign(CENTER); textSize(14);
    text("EXIT", 562, 207);
  }

  drawTitle("Growing in New York", "Overcome 3 challenges!");

  // Growth counter
  fill(255, 245, 230);
  rect(465, 15, 115, 35, 15);
  fill(65); textAlign(CENTER); textSize(16);
  text("Growth " + fishCount + "/3", 522, 38);
}

// MOVING PEOPLE

function drawPerson(p) {
  push();
  translate(p.x, p.y);
  scale(1.5);
  noStroke();

  // Legs
  fill(55, 55, 80);
  rect(-8, 15, 6, 15, 2);
  rect(2, 15, 6, 15, 2);

  // Body
  fill(75, 95, 155);
  rect(-11, -8, 22, 25, 5);
  rect(-15, -5, 5, 18, 3);
  rect(10, -5, 5, 18, 3);

  // Head
  fill(240, 190, 155);
  circle(0, -18, 19);

  // Hair
  fill(75, 55, 60);
  arc(0, -21, 20, 18, PI, TWO_PI);
  pop();
}

// CHALLENGE CHESTS

function drawChest(c) {
  push();
  translate(c.x, c.y);
  noStroke();

  // Shadow
  fill(60, 50, 70, 40);
  ellipse(0, 20, 55, 12);

  // Chest
  fill(110, 70, 95);
  rect(-23, -5, 46, 28, 4);
  fill(235, 180, 85);
  rect(-23, 5, 46, 5);

  if (!c.open) {
    fill(135, 85, 110);
    rect(-23, -20, 46, 20, 5);
    fill(255, 210, 100);
    rect(-5, -5, 10, 12, 2);
  } else {
    fill(135, 85, 110);
    rect(-23, -35, 46, 15, 4);

    // Heart represents growth
    fill(245, 145, 165);
    textAlign(CENTER); textSize(23);
    text("♥", 0, -13);
  }

  // Challenge name
  fill(255, 245, 235);
  rect(-43, -58, 86, 20, 10);
  fill(90, 65, 80);
  textAlign(CENTER); textSize(11);
  text(c.open ? c.growth : c.name, 0, -44);

  pop();
}

// SCENE 3 - HOME

function drawHome() {
  background(240, 200, 185);
  noStroke();

  // Wooden floor
  fill(185, 130, 110);
  rect(0, 290, 600, 110);
  stroke(160, 110, 95); strokeWeight(1);
  for (let x = 0; x < 600; x += 50) line(x, 290, x, 400);
  noStroke();

  // Rug
  fill(225, 170, 160);
  ellipse(350, 350, 400, 85);

  // Window
  fill(130, 95, 110);
  rect(175, 65, 250, 170, 8);
  fill(65, 65, 115);
  rect(185, 75, 230, 150);

  // Moon
  fill(255, 225, 165);
  circle(365, 110, 35);

  // City skyline
  fill(45, 50, 95);
  rect(195, 165, 50, 60);
  rect(255, 145, 55, 80);
  rect(320, 160, 45, 65);
  rect(375, 175, 35, 50);

  // Building windows
  fill(255, 210, 130);

  // Building 1
  for (let y = 180; y < 220; y += 15) {
    rect(205, y, 5, 7);
    rect(225, y, 5, 7);
  }

  // Building 2
  for (let y = 160; y < 220; y += 15) {
    rect(265, y, 5, 7);
    rect(285, y, 5, 7);
  }

  // Building 3
  for (let y = 175; y < 220; y += 15) {
    rect(330, y, 5, 7);
    rect(350, y, 5, 7);
  }

  // Building 4
  for (let y = 190; y < 220; y += 15) rect(385, y, 5, 7);

  // Curtains
  fill(215, 145, 150);
  rect(165, 65, 25, 175, 6);
  rect(410, 65, 25, 175, 6);

  // String lights
  stroke(125, 90, 95); strokeWeight(2);
  line(185, 80, 415, 80);
  noStroke();
  for (let x = 200; x <= 400; x += 40) {
    fill(255, 220, 145);
    circle(x, 85, 10);
  }

  // Lamp and cabinet
  noStroke();

  // Cabinet
  fill(130, 85, 75);
  rect(480, 235, 65, 55);

  // Warm glow
  fill(255, 220, 145, 55);
  circle(510, 220, 95);

  // Lampshade
  fill(255, 220, 145);
  quad(490, 200, 530, 200, 540, 235, 480, 235);

  // Cat bed
  fill(175, 100, 125);
  ellipse(440, 345, 170, 70);
  fill(255, 205, 215);
  ellipse(440, 335, 140, 45);

  drawTitle("Finding Home", "Walk to your cozy bed!");
}

// SLEEPING CAT

function drawSleepingCat() {
  push();
  translate(440, 335);
  scale(0.8);

  let fur = color(235, 195, 145);
  let cream = color(252, 235, 210);
  let line = color(90, 55, 40);
  let pink = color(245, 165, 165);

  stroke(line);
  strokeWeight(2.5);

  // Curled tail
  noFill(); strokeWeight(13);
  arc(-37, -16, 35, 32, HALF_PI, PI + HALF_PI);
  stroke(fur); strokeWeight(9);
  arc(-37, -16, 35, 32, HALF_PI, PI + HALF_PI);

  // Body
  stroke(line); strokeWeight(2.5);
  fill(fur);
  ellipse(-8, -12, 90, 40);

  // Paws
  fill(cream);
  ellipse(-12, 0, 20, 10);
  ellipse(8, 0, 20, 10);

  // Ears
  fill(fur);
  triangle(9, -33, 11, -55, 25, -42);
  triangle(51, -33, 49, -55, 35, -42);
  fill(pink);
  triangle(13, -38, 14, -49, 21, -42);
  triangle(47, -38, 46, -49, 39, -42);

  // Head
  fill(fur);
  ellipse(30, -22, 50, 42);

  // Cream muzzle
  noStroke(); fill(cream);
  ellipse(30, -12, 30, 18);

  // Closed eyes
  noFill(); stroke(line); strokeWeight(2);
  arc(20, -25, 10, 6, 0, PI);
  arc(40, -25, 10, 6, 0, PI);

  // Pink nose
  noStroke(); fill(pink);
  triangle(27, -17, 33, -17, 30, -13);

  // Mouth
  noFill(); stroke(line); strokeWeight(1.5);
  arc(27, -12, 6, 5, 0, PI);
  arc(33, -12, 6, 5, 0, PI);

  pop();
}

// TREES

function drawTree(x, y) {
  noStroke();
  fill(115, 80, 65);
  rect(x - 8, y - 35, 16, 65);
  fill(80, 145, 95);
  circle(x - 20, y - 35, 55);
  circle(x + 20, y - 35, 55);
  fill(100, 170, 110);
  circle(x, y - 55, 65);
}

// TITLE

function drawTitle(title, subtitle) {
  noStroke();
  fill(255, 245, 235, 235);
  rect(15, 15, 310, 65, 12);
  fill(65, 55, 75);
  textAlign(LEFT); textSize(19);
  text(title, 30, 42);
  textSize(12);
  text(subtitle, 30, 64);
}

// STORY MESSAGES

function showMessage(words) {
  message = words;
  messageTime = 180;
}

function drawMessage() {
  noStroke();
  fill(255, 245, 235, 245);
  rect(115, 335, 370, 45, 12);
  fill(85, 60, 75);
  textAlign(CENTER); textSize(14);
  text(message, 300, 362);
}

// ENDING

function drawEnding() {
  noStroke();
  fill(255, 240, 225, 245);
  rect(130, 85, 340, 175, 15);
  fill(75, 55, 75);
  textAlign(CENTER);

  textSize(24);
  text("Home at Last!", 300, 135);
  textSize(15);
  text("The city hasn't changed. But I have.", 300, 170);

  // Play Again button
  fill(225, 125, 145);
  rect(220, 195, 160, 45, 10);
  fill(255); textSize(17);
  text("Play Again", 300, 223);
}

// RESTART

function mousePressed() {
  if (finished &&
      mouseX > 220 && mouseX < 380 &&
      mouseY > 195 && mouseY < 240) {
    resetGame();
  }
}

function keyPressed(event) {
  if ([LEFT_ARROW, RIGHT_ARROW, UP_ARROW, DOWN_ARROW].includes(event.key)) {
    return false;
  }
}

function resetGame() {
  scene = 1;
  fishCount = 0;
  finished = false;
  messageTime = 0;

  cat = new Cat(100, 300);

  chests = [
    { x: 140, y: 245, open: false, name: "Loneliness",
      growth: "Connection", words: "I can make new friends!" },
    { x: 320, y: 155, open: false, name: "Fear",
      growth: "Courage", words: "I am braver than I think!" },
    { x: 420, y: 275, open: false, name: "Stress",
      growth: "Balance", words: "One step at a time!" }
  ];

  people = [
    { x: 100, y: 270, speed: 1.2 },
    { x: 470, y: 210, speed: -1 }
  ];
}