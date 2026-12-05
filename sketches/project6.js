// 0 Habit, 1 Schedule, 2 Food, 3 Other

 let timeData = [
   // Day 1
   {day:1, time:"8:10", reason:1, urgency:4, necessary:true},
   {day:1, time:"8:35", reason:1, urgency:5, necessary:true},
   {day:1, time:"8:41", reason:1, urgency:4, necessary:false},
   {day:1, time:"8:58", reason:1, urgency:4, necessary:true},
   {day:1, time:"9:45", reason:2, urgency:2, necessary:false},
   {day:1, time:"10:25", reason:1, urgency:3, necessary:true},
   {day:1, time:"11:38", reason:1, urgency:2, necessary:true},
   {day:1, time:"12:20", reason:2, urgency:1, necessary:false},
   {day:1, time:"13:45", reason:1, urgency:1, necessary:true},
   {day:1, time:"14:05", reason:1, urgency:2, necessary:true},

   // Day 2
   {day:2, time:"11:30", reason:3, urgency:2, necessary:true},
   {day:2, time:"11:58", reason:0, urgency:1, necessary:false},
   {day:2, time:"12:50", reason:2, urgency:2, necessary:false},
   {day:2, time:"13:20", reason:0, urgency:1, necessary:false},
   {day:2, time:"14:50", reason:0, urgency:1, necessary:false},
   {day:2, time:"15:20", reason:0, urgency:1, necessary:false},
   {day:2, time:"16:50", reason:2, urgency:2, necessary:true},
   {day:2, time:"18:30", reason:2, urgency:3, necessary:true},
   {day:2, time:"18:58", reason:2, urgency:4, necessary:true},
   {day:2, time:"19:03", reason:2, urgency:1, necessary:false},

   // Day 3
   {day:3, time:"9:45", reason:0, urgency:2, necessary:false},
   {day:3, time:"10:20", reason:3, urgency:3, necessary:false},
   {day:3, time:"10:32", reason:1, urgency:1, necessary:false},
   {day:3, time:"11:40", reason:3, urgency:2, necessary:false},
   {day:3, time:"11:58", reason:2, urgency:3, necessary:false},
   {day:3, time:"12:32", reason:0, urgency:1, necessary:false},
   {day:3, time:"13:00", reason:1, urgency:2, necessary:true},
   {day:3, time:"13:22", reason:1, urgency:4, necessary:true},
   {day:3, time:"13:40", reason:1, urgency:3, necessary:true},

   // Day 4
   {day:4, time:"11:25", reason:1, urgency:4, necessary:true},
   {day:4, time:"11:39", reason:1, urgency:3, necessary:true},
   {day:4, time:"11:45", reason:0, urgency:4, necessary:false},
   {day:4, time:"11:58", reason:0, urgency:4, necessary:false},
   {day:4, time:"12:11", reason:1, urgency:5, necessary:true},
   {day:4, time:"12:19", reason:0, urgency:1, necessary:false},
   {day:4, time:"12:50", reason:1, urgency:2, necessary:false},
   {day:4, time:"13:20", reason:1, urgency:3, necessary:true},
   {day:4, time:"13:29", reason:1, urgency:4, necessary:true},

   // Day 5
   {day:5, time:"20:30", reason:3, urgency:1, necessary:false},
   {day:5, time:"20:58", reason:0, urgency:1, necessary:false},
   {day:5, time:"21:20", reason:3, urgency:2, necessary:false},
   {day:5, time:"22:00", reason:3, urgency:2, necessary:false},
   {day:5, time:"22:28", reason:0, urgency:1, necessary:false},

   // Day 6
   {day:6, time:"14:06", reason:0, urgency:1, necessary:false},
   {day:6, time:"14:41", reason:1, urgency:3, necessary:true},
   {day:6, time:"14:49", reason:0, urgency:1, necessary:false},
   {day:6, time:"14:58", reason:1, urgency:3, necessary:true},
   {day:6, time:"15:30", reason:1, urgency:3, necessary:true},

   // Day 7
   {day:7, time:"14:30", reason:0, urgency:1, necessary:false},
   {day:7, time:"14:45", reason:0, urgency:1, necessary:false},
   {day:7, time:"15:02", reason:0, urgency:1, necessary:false},
   {day:7, time:"15:10", reason:0, urgency:2, necessary:false},
   {day:7, time:"17:00", reason:2, urgency:3, necessary:true}
 ];

 let colors = [
   [155,125,235], // Habit
   [90,145,235],  // Schedule
   [250,135,175], // Food
   [95,185,145]   // Other
 ];

 function setup() {
   createCanvas(600, 600).parent("project6-canvas");
 }

 function draw() {
   background(250);

   let counts = [0,0,0,0,0,0,0];

   for (let i = 0; i < timeData.length; i++) {
     let d = timeData[i];

     let row = d.day - 1;
     let column = counts[row];
     counts[row]++;

     // Position
     let x = 85 + column * 47;
     let y = 95 + row * 65;

     // Color
     let c = colors[d.reason];

     // Urgency = circle size
     let size = 10 + d.urgency * 5;

     // Breathing animation
     size += sin(frameCount * 0.04 + i) * 2;

     stroke(c[0], c[1], c[2]);
     strokeWeight(3);

     // Necessary = filled or empty
     if (d.necessary) {
       fill(c[0], c[1], c[2]);
     } else {
       noFill();
     }

     circle(x, y, size);
   }

   // Color legend
   let labels = ["Habit", "Schedule", "Food", "Other"];

   noStroke();
   textSize(13);
   textAlign(LEFT);

   for (let i = 0; i < 4; i++) {
     let x = 50 + i * 135;

     fill(colors[i]);
     circle(x, 550, 11);

     fill(60);
     text(labels[i], x + 14, 555);
   }
 }
