import { Builder, By, Key, until } from "selenium-webdriver";
import fs from "fs/promises";

const getArticleMainTitle = async () => {
  const driver = await new Builder().forBrowser("firefox").build();
  const url = "https://www.demoblaze.com/";
  const resultCount = 5;
  const imageFile = "./screenshot-products.png";

  try {
    await driver.get(url);

    await driver.findElement(By.linkText("Laptops")).click();

    await driver.sleep(3000);

    const results = await driver.findElements(By.className("card-block"));

    for (let i = 0; i < resultCount; i++) {
      const title = await results[i]
        .findElement(By.className("card-title"))
        .getText();
      console.log(title);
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
