function setup() {
  createCanvas(400, 600).parent("project4-canvas");
  noLoop();
}

function draw() {
  background(255);

  drawJellyfish(200, 390);
  drawPigeon(200, 300);
  drawCat(200, 125);
}

// Jellyfish legs
function drawJellyfish(x, y) {
  noFill();
  strokeWeight(15);
  strokeCap(ROUND);

  stroke(160, 200, 245, 180);
  bezier(x-60,y, x-120,y+60, x-20,y+110, x-85,y+180);
  bezier(x,y, x-35,y+70, x+40,y+130, x,y+180);
  bezier(x+60,y, x+120,y+60, x+20,y+110, x+85,y+180);  
	
  stroke(190, 175, 240, 180);
  bezier(x+30,y, x+75,y+70, x-10,y+120, x+40,y+180);
  bezier(x-30,y, x-75,y+70, x+10,y+120, x-40,y+180);
}

// Pigeon body
function drawPigeon(x, y) {
  stroke(65);
  strokeWeight(2);

// Gray body
  fill(160, 165, 170);
  ellipse(x, y, 170, 240);

// Light chest
  noStroke();
  fill(215, 215, 215);
  ellipse(x, y+5, 105, 200);

// Left wing
  stroke(65);
  strokeWeight(2);
  fill(120, 125, 135);
  ellipse(x-95, y-10, 85, 180);

// Right wing
  ellipse(x+95, y-10, 85, 180);

// Wing stripes
  stroke(65);
  strokeWeight(12);
  line(x-120,y-20,x-75,y+15);
  line(x-125,y+25,x-80,y+60);

  line(x+120,y-20,x+75,y+15);
  line(x+125,y+25,x+80,y+60);
}

// Cat head
function drawCat(x, y) {
  stroke(70);
  strokeWeight(3);
  fill(248, 215, 170);

// Ears
  triangle(x-80,y-30,x-70,y-110,x-15,y-65);
  triangle(x+80,y-30,x+70,y-110,x+15,y-65);

// Pink parts
  noStroke();
  fill(215, 120, 145);
  triangle(x-65,y-45,x-65,y-95,x-30,y-65);
  triangle(x+65,y-45,x+65,y-95,x+30,y-65);

// Face
  stroke(70);
  strokeWeight(3);
  fill(248, 215, 170);
  ellipse(x, y, 195, 170);

// Eyes
  noStroke();
  fill(0);
  ellipse(x-38,y,23,28);
  ellipse(x+38,y,23,28);

// Nose
  fill(215,120,145);
  triangle(x-10,y+28,x+10,y+28,x,y+39);

// Mouth
  stroke(50);
  strokeWeight(3);
  line(x,y+39,x,y+46);
  noFill();
  arc(x-8,y+46,16,12,0,PI);
  arc(x+8,y+46,16,12,0,PI);

// |||
  line(x-20,y-55,x-15,y-40);
  line(x,y-60,x,y-42);
  line(x+20,y-55,x+15,y-40);

// Whiskers
  strokeWeight(1.5);
  line(x-65,y+25,x-120,y+15);
  line(x-65,y+35,x-120,y+35);
  line(x-65,y+45,x-110,y+60);

  line(x+65,y+25,x+120,y+15);
  line(x+65,y+35,x+120,y+35);
  line(x+65,y+45,x+110,y+60);
}
