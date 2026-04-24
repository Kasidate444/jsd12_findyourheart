const prompt = require("prompt-sync")({ sigint: true });

const hat = "❤️";
const hole = "❌";
const fieldCharacter = "☁️";
const pathCharacter = "😺";

class Field {
  constructor(field) {
    this.field = field;
    this.currRow = 0; // ตำแหน่งแนวตั้ง (Y)
    this.currCol = 0; // ตำแหน่งแนวนอน (X)

    this.field[0][0] = pathCharacter;
  }

  // แสดงผลแผนที่ลงใน Terminal
  print() {
    const display = this.field.map((row) => row.join("")).join("\n");
    console.log(display);
  }

  // ฟังก์ชันหลักในการรันเกม
  playGame() {
    let playing = true;
    while (playing) {
      this.print();
      this.askQuestion();

      if (!this.isInBounds()) {
        console.log("Oops! ตกขอบแผนที่! Game Over.");
        playing = false;
        break;
      } else if (this.isHole()) {
        console.log("ว้าย! ตกหลุม! Game Over.");
        playing = false;
        break;
      } else if (this.isHat()) {
        console.log("ยินดีด้วย! คุณเจอหมวกแล้ว! You Win!");
        playing = false;
        break;
      }

      // อัปเดตรอยเท้าของผู้เล่นในตำแหน่งปัจจุบัน
      this.field[this.currRow][this.currCol] = pathCharacter;
    }
  }

  // รับคำสั่งจากผู้เล่น
  askQuestion() {
    const answer = prompt(
      "ไปทางไหนดี? (w=ขึ้น, s=ลง, a=ซ้าย, d=ขวา): ",
    ).toLowerCase();
    switch (answer) {
      case "w":
        this.currRow -= 1;
        break;
      case "s":
        this.currRow += 1;
        break;
      case "a":
        this.currCol -= 1;
        break;
      case "d":
        this.currCol += 1;
        break;
      default:
        console.log("กรุณาใส่ w, s, a หรือ d เท่านั้น");
        this.askQuestion();
        break;
    }
  }

  // check still staying in the game area
  isInBounds() {
    return (
      this.currRow >= 0 &&
      this.currCol >= 0 &&
      this.currRow < this.field.length &&
      this.currCol < this.field[0].length
    );
  }
  // check staying at hat or not >>>> win
  isHat() {
    return this.field[this.currRow][this.currCol] === hat;
  }
  // check staying at hole or not >>>> lose
  isHole() {
    return this.field[this.currRow][this.currCol] === hole;
  }

  // สร้างแผนที่แบบสุ่ม (Static Method)
  static generateField(height, width, percentage = 0.1) {
    const field = new Array(height).fill(0).map(() => new Array(width));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const prob = Math.random();
        field[y][x] = prob > percentage ? fieldCharacter : hole;
      }
    }

    // วางหมวกในตำแหน่งสุ่ม (ที่ไม่ใช่จุดเริ่ม 0,0)
    let hatRow = Math.floor(Math.random() * height);
    let hatCol = Math.floor(Math.random() * width);
    while (hatRow === 0 && hatCol === 0) {
      hatRow = Math.floor(Math.random() * height);
      hatCol = Math.floor(Math.random() * width);
    }
    field[hatRow][hatCol] = hat;

    return field;
  }
}

// 3. สร้างแผนที่สุ่มขนาด w x h โดยมีหลุม 20%
const myFieldLayout = Field.generateField(5, 5, 0.2);

// 2. Instance จาก Class Field
const myField = new Field(myFieldLayout);

// 1. starting here
myField.playGame();
