import { Builder, By, Key, until } from "selenium-webdriver";
import fs from "fs/promises";

const getArticleMainTitle = async () => {
  const driver = await new Builder().forBrowser("firefox").build();
  const url = "https://www.duckduckgo.com/";
  const resultCount = 3;
  const imageFile = "./screenshot.png";

  try {
    await driver.get(url);

    await driver
      .findElement(By.name("q"))
      .sendKeys("Selenium WebDriver", Key.ENTER);

    await driver.wait(until.elementLocated(By.css("h2 a")), 5000);

    const results = await driver.findElements(By.css("h2 a"));

    for (let i = 0; i < resultCount; i++) {
      console.log(await results[i].getText());
    }

    const screenShot = await driver.takeScreenshot();

    await fs.writeFile(imageFile, screenShot, "base64");
  } catch (error) {
    console.log(error);
  } finally {
    await driver.quit();
  }
};

getArticleMainTitle();
