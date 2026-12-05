let ghostSize;
let eyeSize;
let mouthSize;


function setup() {
  createCanvas(400, 400).parent("project2-canvas");

  ghostSize = random(120, 200);
  eyeSize = random(10, 35);
  mouthSize = random(8, 30);
}

function draw() {
  background(40, 35, 60);

  // mouse control
let x = map(mouseX, 0, 400, 170, 230);
let y = map(mouseY, 0, 400, 170, 230);

  // ghost body
noStroke();
fill(240);

ellipse(x, y, ghostSize, ghostSize * 1.2);

rect(x - ghostSize / 2,y,ghostSize,ghostSize / 2);

  // bottom of the ghost
circle(x - ghostSize / 3,y + ghostSize / 2,ghostSize / 3);

circle(x,y + ghostSize / 2,ghostSize / 3);

circle(x + ghostSize / 3,y + ghostSize / 2,ghostSize / 3);

  // eyes
fill(30);

circle(x - ghostSize / 5,y - 15,eyeSize);

circle(x + ghostSize / 5,y - 15,eyeSize);

  // mouth
ellipse(x,y + 25,mouthSize,mouthSize * 1.3);
}


function mousePressed() {
ghostSize = random(120, 200);
eyeSize = random(10, 35);
mouthSize = random(8, 30);
}