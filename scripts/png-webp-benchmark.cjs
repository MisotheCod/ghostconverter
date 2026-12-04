// Run with Playwright installed: node scripts/png-webp-benchmark.cjs
// Use BENCH_URL to run against a preview instead of production.
const { chromium } = require("playwright");
(async () => {
  const binary = process.env.BENCH_USE_NPM_CHROMIUM ? (await import("@sparticuz/chromium")).default : null;
  const browser = await chromium.launch(binary ? {headless: true, executablePath: await binary.executablePath(), args: binary.args} : {headless: true});
  try {
    const page = await browser.newPage({ acceptDownloads: true });
    await page.goto(process.env.BENCH_URL || "https://www.ghostconverter.app/png-to-webp", {waitUntil: "domcontentloaded", timeout: 60000});
    await page.locator('input[type="file"]').waitFor({state: "attached"});
    const fixtures = await page.evaluate(async () => {
      const make = async (name, width, height, draw) => {
        const canvas = document.createElement("canvas");
        canvas.width = width; canvas.height = height;
        draw(canvas.getContext("2d"), width, height);
        const png = canvas.toDataURL("image/png").split(",")[1];
        return {name, width, height, png};
      };
      return Promise.all([
        make("dashboard-screenshot", 1000, 640, (c,w,h) => {
          c.fillStyle="#f1f5f9"; c.fillRect(0,0,w,h);
          c.fillStyle="#0f172a"; c.fillRect(0,0,220,h);
          c.fillStyle="#fff"; c.font="bold 26px sans-serif"; c.fillText("Overview",20,58);
          for(let i=0;i<7;i++) {
            const y=106+i*61;
            c.fillStyle="#fff"; c.fillRect(248,y,725,45);
            c.fillStyle="#334155"; c.font="18px sans-serif"; c.fillText("Example row "+(i+1),265,y+28);
            c.fillStyle=["#06b6d4","#2563eb","#8b5cf6"][i%3]; c.fillRect(735,y+13,35+i*23,19);
          }
        }),
        make("transparent-icon", 256, 256, (c) => {
          c.fillStyle="#2563eb"; c.beginPath(); c.arc(128,128,90,0,Math.PI*2); c.fill();
          c.globalCompositeOperation="destination-out"; c.fillRect(110,67,36,122); c.fillRect(67,110,122,36);
        }),
        make("textured-landscape", 900, 600, (c,w,h) => {
          let seed=2026;
          const image=c.createImageData(w,h);
          for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
            seed=(Math.imul(seed,1664525)+1013904223)>>>0;
            const grain=(seed>>>27)-16;
            const ridge=.47*h+55*Math.sin(x/117)+39*Math.sin(x/54);
            const land=y>ridge, i=(y*w+x)*4;
            image.data[i]=(land ? 53+y*.12 : 40+y*.22)+grain;
            image.data[i+1]=(land ? 96+y*.12 : 125+y*.23)+grain;
            image.data[i+2]=(land ? 47+y*.04 : 177+y*.20)+grain;
            image.data[i+3]=255;
          }
          c.putImageData(image,0,0);
        }),
      ]);
    });
    console.log("Chromium", browser.version());
    const inputs = fixtures.map(f => ({name:f.name+".png", mimeType:"image/png", buffer:Buffer.from(f.png,"base64")}));
    await page.locator('input[type="file"]').setInputFiles(inputs);
    for (const [i,f] of fixtures.entries()) {
      const link=page.locator('a[download="'+f.name+'.webp"]');
      await link.waitFor({timeout:30000});
      const pending=page.waitForEvent("download");
      await link.click();
      const download=await pending;
      let bytes=0, first;
      for await (const chunk of await download.createReadStream()) { first ??= chunk; bytes+=chunk.length; }
      if (first.subarray(0,4).toString()!=="RIFF" || first.subarray(8,12).toString()!=="WEBP") throw new Error("Invalid WebP");
      console.log(JSON.stringify({name:f.name,width:f.width,height:f.height,png:inputs[i].buffer.length,webp:bytes}));
    }
  } finally { await browser.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
