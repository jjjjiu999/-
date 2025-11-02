let circles = [];
const colors = [
  "#cdb4db",
  "#ffc8dd",
  "#ffafcc",
  "#bde0fe",
  "#a2d2ff"
];

let bubbles = [];
let deletedBubbles = []; // 儲存被刪除的泡泡
let popSound; // 新增音效變數

function preload() {
  popSound = loadSound('pop-423717.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 初始化一些泡泡
  for (let i = 0; i < 20; i++) {
    bubbles.push(new Bubble());
  }
  for (let i = 0; i < 10; i++) {
    let c = {
      x: random(width),
      y: random(height),
      r: random(50, 200),
      color: color(random(colors)),
      alpha: random(80, 255),
      speed: random(1, 3),
      isPopped: false,
      popFrame: 0
    };
    c.color.setAlpha(c.alpha);
    circles.push(c);
  }
}

function draw() {
  background(200, 180, 255);
  noStroke();
  
  // 加入學號姓名
  textSize(24);
  fill(255); // 白色文字
  text('412737255 陳暐欣', 10, 30);
  
  for (let i = circles.length - 1; i >= 0; i--) {
    let c = circles[i];
    
    if (!c.isPopped) {
      c.y -= c.speed;
      if (c.y + c.r / 2 < 0) {
        c.y = height + c.r / 2;
      }
      fill(c.color);
      ellipse(c.x, c.y, c.r, c.r);

      // 畫右上方的白色透明方形
      let squareSize = c.r / 6;
      fill(255, 255, 255, 120);
      let angle = -PI / 4;
      let dx = (c.r / 2) * cos(angle) / 2;
      let dy = (c.r / 2) * sin(angle) / 2;
      rectMode(CENTER);
      rect(c.x + dx, c.y + dy, squareSize, squareSize);
      rectMode(CORNER);
    } else {
      // 破裂動畫
      c.popFrame++;
      for (let j = 0; j < 8; j++) {
        let angle = j * PI / 4;
        let distance = c.popFrame * 5;
        let x = c.x + cos(angle) * distance;
        let y = c.y + sin(angle) * distance;
        let size = c.r * (1 - c.popFrame/20);
        if (size > 0) {
          fill(c.color);
          ellipse(x, y, size/4, size/4);
        }
      }
      
      // 當動畫結束時，重新生成新的圓
      if (c.popFrame > 20) {
        circles[i] = {
          x: random(width),
          y: height + random(100),
          r: random(50, 200),
          color: color(random(colors)),
          alpha: random(80, 255),
          speed: random(1, 3),
          isPopped: false,
          popFrame: 0
        };
        circles[i].color.setAlpha(circles[i].alpha);
      }
    }
  }

  // 更新和顯示所有泡泡
  for (let i = bubbles.length - 1; i >= 0; i--) {
    bubbles[i].move();
    bubbles[i].display();
  }
}

function mousePressed() {
  // 檢查大圓是否被點擊
  for (let c of circles) {
    if (!c.isPopped) {
      let d = dist(mouseX, mouseY, c.x, c.y);
      if (d < c.r/2) {
        c.isPopped = true;
        c.popFrame = 0;
        popSound.play(); // 播放音效
      }
    }
  }
  
  // 檢查小泡泡是否被點擊
  for (let i = bubbles.length - 1; i >= 0; i--) {
    if (bubbles[i].contains(mouseX, mouseY)) {
      deletedBubbles.push(bubbles[i]); // 儲存被刪除的泡泡
      bubbles.splice(i, 1);
      popSound.play(); // 播放音效
      break;
    }
  }
}

function keyPressed() {
  if (key === 'z' && deletedBubbles.length > 0) {
    // 恢復最後一個被刪除的泡泡
    let lastBubble = deletedBubbles.pop();
    bubbles.push(lastBubble);
  }
}

class Bubble {
  constructor() {
    this.x = random(width);
    this.y = random(height);
    this.size = random(20, 60);
    this.speed = random(1, 3);
  }

  move() {
    this.y -= this.speed;
    if (this.y < -this.size) {
      this.y = height + this.size;
    }
  }

  contains(px, py) {
    let d = dist(px, py, this.x, this.y);
    return d < this.size/2;
  }

  display() {
    noStroke();
    fill(255, 255, 255, 200);
    ellipse(this.x, this.y, this.size);
  }
}
