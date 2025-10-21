import { Builder, By, Key, until } from "selenium-webdriver";

const search = async () => {
  const driver = await new Builder().forBrowser("firefox").build();

  try {
    await driver.get("https://www.duckduckgo.com");

    await driver.findElement(By.name("q")).sendKeys("webdriver", Key.ENTER);

    const firstResult = await driver.wait(
      until.elementLocated(By.css("h2 a")),
      3000
    );

    console.log(firstResult);
  } catch (error) {
    console.log(error);
  } finally {
    await driver.quit();
  }
};

search();
