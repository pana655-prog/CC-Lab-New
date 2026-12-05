function setup() {
	
	createCanvas(400,400).parent("project1-canvas");
	
}

function draw() {
	
	noStroke();
	
	//sky
	background(180, 220, 255);
	
	//tree
fill(60, 95, 60);
   for (let x = 0; x < 400; x += 40) {

push();
  translate(x + 10, 240);
  rotate(PI/12);
  triangle(0, 0, -20, -110, 20, 0);
pop();
}
	
	//building
fill(130, 135, 130);
	
   rect(20, 205, 70, 40);
   rect(310, 200, 70, 45);
	
fill(100, 105, 100);
	
   rect(70, 185, 50, 60);
   rect(260, 170, 50, 75);

	 // roof
  fill(70);
	//1
beginShape();
	vertex(20,205)
	vertex(40,192)
	vertex(70,192)
	vertex(70,205)
endShape(CLOSE);
	//4
beginShape();
	vertex(310,200)
	vertex(310,190)
	vertex(370,190)
	vertex(380,200)
endShape(CLOSE);	
	//2
beginShape();
	vertex(70,185)
	vertex(85,175)
	vertex(255,175)
	vertex(255,185)
endShape(CLOSE);	
	//3
beginShape();
	vertex(310,170)
	vertex(300,160)
	vertex(280,160)
	vertex(280,170)
endShape(CLOSE);

	   //fence
	for (let x = 0; x < 120; x += 10) {
   rect(x, 225, 4, 20);
	}
	
	for (let x = 290; x < 400; x += 10) {
   rect(x, 225, 4, 20);
	}

	rect(0,225,120,4)	
	rect(280,225,120,4)
	
	//stone pillars
fill(255, 255, 255);
	
   rect(120, 145, 160, 110);
	
	//arch
   rect(120, 145, 160, 20);
	
   ellipse(200, 145, 160, 60);

   //entrance
	
fill(180, 220, 255)
	
	rect(140, 165, 120, 90);
   ellipse(200, 165, 120, 40);
	
blendMode(MULTIPLY);
	
	//gate
fill(60, 95, 60);
	
   rect(140, 195, 120, 60);
	
   //line
	for (let x = 140; x < 260; x += 10) {
   rect(x, 195, 4, 60);
	}
	
blendMode(BLEND);
	
   //road
fill(100, 105, 100);
	
beginShape();
	
   vertex(0, 400);
   vertex(400, 400);
   vertex(280, 250);
   vertex(120, 250);

endShape(CLOSE);

	 //slightly lighter center
fill(125, 127, 123, 100);

beginShape();

  vertex(100, 400);
  vertex(300, 400);

  vertex(255, 250);
  vertex(145, 250);

endShape(CLOSE);


  //road line
  fill(190, 190, 180, 80);

beginShape();

  vertex(194, 400);
  vertex(206, 400);

  vertex(202, 250);
  vertex(198, 250);

endShape(CLOSE);
	
   //Text
fill(50, 55, 55);

   textAlign(CENTER, CENTER);
   textSize(16);
   text("호  국       요  람", 200, 135);

	//military emblem
push();

translate(200, 130);

fill(50, 100, 200);
   ellipse(0, 0, 20, 20);

pop();
	
}
