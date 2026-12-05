function setup() {
  createCanvas(600, 600).parent("project3-canvas");
}

function draw() {

  // Background
  for (let y = 0; y < height; y++) {
    let c = lerpColor(
      color(170, 190, 230),
      color(255, 190, 190),
      y / height
    );
    stroke(c);
    line(0, y, width, y);
  }

  // Time
  let s = second();

  // Ice
  let iceWidth = 220;
  let iceHeight;

  // Melting
  if (s < 30) {
    iceHeight = map(s, 0, 30, 220, 110);
  } else {
    iceHeight = map(s, 30, 59, 110, 0);
  }

  // Keep the bottom of the ice in the same place
  let bottom = 440;
  let iceY = bottom - iceHeight / 2;

  // Water gets bigger as ice melts
  let waterWidth = map(s, 0, 59, 40, 400);

  // White Ground
  noStroke();
  fill(255, 220, 230, 70);
  ellipse(300, 455, 470, 70);

  // Water
  fill(130, 200, 240, 110);
  ellipse(300, 445, waterWidth, 35);

  // Ice
  rectMode(CENTER);
  stroke(255, 255, 255, 170);
  strokeWeight(3);
  fill(170, 220, 255, 170);

  rect(300, iceY, iceWidth, iceHeight, 25);

  // Pink reflection
  noStroke();
  fill(255, 170, 210, 55);
  rect(330, iceY, 60, iceHeight * 0.8, 15);

  // White highlight
  fill(255, 255, 255, 100);
  rect(250, iceY, 15, iceHeight * 0.6, 10);

  // Text
  fill(255);
  textAlign(CENTER);

  textSize(28);
  text("MELTING TIME", 300, 55);

  textSize(14);
  text("time disappears as the ice melts", 300, 82);

  textSize(18);
  text(s + " sec", 300, 545);
}