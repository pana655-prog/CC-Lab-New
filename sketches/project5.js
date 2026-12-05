let move = 0;
let speed = 0.01;

function setup() {
  createCanvas(600, 600).parent("project5-canvas");
}

function draw() {
  // Sky
  background(185, 178, 220);

  // Sun
  noStroke();
  fill(250, 175, 150);
  circle(300, 270, 340);

  // Animation
  move += speed;

  if (move > 2) {
    speed = -0.01;
  } else if (move < -2) {
    speed = 0.01;
  }

  // Three layers of hills
  for (let layer = 0; layer < 3; layer++) {

    let startY = 350 + layer * 60;
    let hillHeight = 20 + layer * 20;

    // Hill background
    noStroke();
    fill(175, 145, 195);

    beginShape();

    for (let x = 0; x <= 600; x += 5) {
      let y = startY
        + sin(x * 0.012 + layer * 2 + move) * hillHeight
        + sin(x * 0.025 + layer * 3) * 12;

      vertex(x, y);
    }

    vertex(600, 600);
    vertex(0, 600);
    endShape(CLOSE);

    // Repeating colorful lines
    for (let i = 0; i < 100; i++) {

      if (i % 2 == 0) {
        stroke(110, 85, 165);
      } else {
        stroke(250, 165, 155);
      }

      strokeWeight(1.2);
      noFill();

      beginShape();

      // Nested for loop
      for (let x = 0; x <= 600; x += 5) {

        let y = startY + i * 2
          + sin(x * 0.012 + layer * 2 + move) * hillHeight
          + sin(x * 0.025 + layer * 3) * 12;

        vertex(x, y);
      }

      endShape();
    }
  }
}
