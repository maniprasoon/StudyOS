const puppeteer = require("puppeteer");
(async () => {
  console.log("Launching browser...");
  const browser = await puppeteer.launch({headless: "new"});
  const page = await browser.newPage();
  
  page.on("pageerror", err => {
    console.log("REACT_CRASH_ERROR:", err.toString());
  });
  
  page.on("console", msg => {
    if (msg.type() === "error") {
      console.log("CONSOLE_ERROR:", msg.text());
    }
  });
  
  try {
    console.log("Navigating to login page...");
    await page.goto("http://localhost:5173/");
    await page.waitForSelector("input[type=text]", {timeout: 5000});
    
    console.log("Entering credentials...");
    const inputs = await page.$$("input");
    await inputs[0].type("maniprasoonm@gmail.com");
    await inputs[1].type("Mani@2004");
    
    console.log("Clicking submit...");
    const submitBtns = await page.$$("button[type=submit]");
    await submitBtns[0].click();
    
    console.log("Waiting for dashboard to load...");
    await page.waitForTimeout(3000); // Wait for API response and render
    
    const url = page.url();
    console.log("Current URL:", url);
    
    const html = await page.evaluate(() => document.body.innerHTML);
    console.log("Page HTML length:", html.length);
    
    if (html.includes("Dashboard")) {
      console.log("SUCCESS: Dashboard loaded successfully!");
    } else {
      console.log("FAILED: Dashboard text not found.");
      if (html.length < 1000) {
         console.log("HTML:", html);
      }
    }
  } catch (err) {
    console.log("SCRIPT_ERROR:", err.message);
  }
  
  await browser.close();
})();
