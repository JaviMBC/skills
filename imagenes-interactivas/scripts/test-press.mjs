// PLAYWRIGHT_CORE=/path/to/playwright-core node scripts/test-press.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
const engines = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || "playwright-core");
const source = await readFile(new URL("../assets/press.js", import.meta.url), "utf8");

for (const name of ["webkit","chromium"]) {
  const browser = await engines[name].launch();
  try {
    const page = await browser.newPage({hasTouch:true, isMobile:true, viewport:{width:390,height:844}});
    await page.setContent('<meta name="viewport" content="width=device-width"><button style="width:100px;height:100px;touch-action:manipulation">Luna</button>');
    await page.addScriptTag({content: source.replace("export function","function")});
    await page.evaluate(() => {
      window.log = [];
      document.addEventListener("pointerdown",e=>window.lastId=e.pointerId);
      window.group = createPressGroup({delay:180});
      group.bind(document.querySelector("button"), {
        tap:()=>log.push("tap"), hold:()=>log.push("hold"), release:()=>log.push("end"),
      });
    });
    const check = async expected => assert.deepEqual(await page.evaluate(()=>log.splice(0)),expected,name);
    const button = page.locator("button");
    await button.tap();
    await button.click();
    await button.press("Enter");
    await button.press("Space");
    await check(["tap","tap","tap","tap"]);
    await page.keyboard.down("Space");
    await page.keyboard.press("Enter");
    await check([]);
    await page.keyboard.up("Space");
    await check(["tap"]);
    await button.press("Space",{delay:300});
    await check(["hold","end"]);
    const mouse = page.mouse;
    await mouse.move(50,50);
    await mouse.down();
    await page.waitForTimeout(300);
    await mouse.up();
    await check(["hold","end"]);
    await mouse.down();
    await mouse.move(160,160);
    await mouse.move(50,50);
    await mouse.up();
    await check([]);
    for (const event of ["pointercancel","lostpointercapture","blur","pagehide"]) {
      await mouse.down();
      await page.evaluate(type=>{
        if (type==="pointercancel" || type==="lostpointercapture") {
          document.querySelector("button").dispatchEvent(new PointerEvent(type,{pointerId:window.lastId}));
        } else window.dispatchEvent(new Event(type));
      },event);
      await mouse.up();
      await check([]);
    }
    if (name==="chromium") {
      const session = await page.context().newCDPSession(page);
      const touch = (type,...ids)=>session.send("Input.dispatchTouchEvent",{
        type,touchPoints:ids.map(id=>({id,x:20*id,y:48})),
      });
      await touch("touchStart",1);
      await touch("touchStart",1,2);
      await page.waitForTimeout(300);
      await touch("touchEnd");
      await check(["hold","end"]);
      await touch("touchStart",1);
      await touch("touchCancel");
      await check([]);
    }
    await button.dblclick();
    await check(["tap","tap"]);
    await mouse.down();
    await page.waitForTimeout(300);
    await page.evaluate(()=>group.destroy());
    await mouse.up();
    await button.click();
    await check(["hold","end"]);
    console.log(name,"OK");
  } finally { await browser.close(); }
}
