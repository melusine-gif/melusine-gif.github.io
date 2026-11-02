function setup() {
createCanvas(700, 700);
background(255,240,245);
}

function draw() {
noStroke();

fill(48,22,6);
rect(280,300,259,400);
rect(161,300,260,400);
ellipse(350, 340, 380, 430);
//background hair

fill(255,218,185);
ellipse(350, 350, 340, 380);
fill(255,206,185);
ellipse(236, 390, 100, 60);
ellipse(464, 390, 100, 60);
fill(255,212,185);
ellipse(350, 409, 34, 40);
//face + blush

fill(48,22,6);
rect(190,250,320,80);
arc(350, 250, 300, 200, PI, TWO_PI);
fill(255,218,185);
triangle(310, 260, 320, 330, 280, 330)
//bangs

fill(249, 246, 238);
ellipse(265, 355, 60, 45);
ellipse(435, 355, 60, 45);
fill(46,25,21);
ellipse(270, 354, 50, 40);
ellipse(430, 354, 50, 40);
fill(0, 0, 0);
ellipse(272, 355, 30, 35);
ellipse(432, 355, 30, 35);
fill(255, 245, 238);
ellipse(260, 346, 15, 15);
ellipse(420, 346, 15, 15);
//eyes

fill(39,19,0);
ellipse(385, 443, 7, 7);
ellipse(274, 398, 3, 3);
//moles

fill(0,0,0);
quad(180, 600, 520, 600, 560, 700, 140, 700,)
fill(255,218,185);
quad(180, 600, 520, 600, 415 , 630, 285, 630,)
fill(0,0,0);
rect(250, 600, 10, 100)
rect(440, 600, 10, 100)
//shirt 

noFill();
stroke(255,220,115);
strokeWeight(1.5);
ellipse(350, 600, 100, 100);
noStroke();
fill(255,218,185);
rect(300,500,100,100);
fill(255,220,115);
circle(350, 659, 20);
//necklace + neck

fill(219,172,152)
arc(350, 470, 90, 30, PI, TWO_PI);
fill(255,218,185)
ellipse(350, 455, 11, 11)
fill(255,212,185);
arc(350, 470, 70, 25, 0, PI);
noFill();
stroke(219,172,152);
strokeWeight(3);
arc(350, 480, 31, 8, 0, PI);
//mouth

strokeCap(ROUND);
stroke(0, 0, 0);
strokeWeight(7);
line(222, 323, 303, 312);
line(403, 312, 478, 323);
//eyebrows

noFill();
stroke(0, 0, 0);
strokeWeight(5);
arc(265, 355, 60, 45, PI, TWO_PI);
arc(435, 355, 60, 45, PI, TWO_PI);
//eye border

noFill();
stroke(76,65,55);
strokeWeight(3);
arc(350, 422, 31, 8, 0, PI);
//nose

}
