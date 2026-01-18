const lyrics = [
  "Kahe Na Chahe Tu Mujhe",
  "Karunga Tujhe Ishq Main",
  "Mujhe Yeh Parwah Nahi",
  "Jo Bhi Ho Mera Anjaam Har Haal Mein",
  "Tu Chahiye Mujhe",
  "Jo Bhi Saza Mile"
];

const emojis = ["🫵", "❤️", "😤", "🤕", "...", "..."];
const totalLineTime = 3000;
const lineGap = 1000;
const offsets = [-150, -150, -250, -250, -150, -150];
const gapAdjust = [0, -400, -200, 0, 0, 0];

const sleep = ms => new Promise(res => setTimeout(res, ms));

const intro = async () => {
  console.log("\n");
  
  process.stdout.write("Compiling emotions of a stubborn heart");
  await sleep(600);
  for (let i = 0; i < 3; i++) {
    process.stdout.write(".");
    await sleep(500);
  }
  await sleep(800);
  console.log("\n");
  await sleep(700);
};

const printLyrics = async () => {
  for (let i = 0; i < lyrics.length; i++) {
    const line = lyrics[i];
    const emoji = emojis[i];
    const offset = offsets[i] || 0;
    const delayPerChar = (totalLineTime + offset) / line.length;

    if (i < 4) {
      for (const ch of line) {
        process.stdout.write(ch);
        await sleep(delayPerChar);
      }
      process.stdout.write(" " + emoji + "\n");
    } else {
      if (i === 4) console.log("\n"); 
      if (i === 4) console.clear();     

      process.stdout.write(line);
      await sleep(400);
      for (let j = 0; j < 3; j++) {
        process.stdout.write(".");
        await sleep(600);
      }

      
      if (i !== 5) console.log("\n");
    }

    const extraGap = gapAdjust[i] || 0;
    if (i === 4) await sleep(lineGap + offset + extraGap + 500); 
    else if (i !== 4) await sleep(lineGap + offset + extraGap);
  }

  console.log("\n\n// process terminated: love unreturned 💔");
  await sleep(4000); 
};

(async () => {
  await intro();
  await printLyrics();
})();
