import { Builder, By, Key, until } from "selenium-webdriver";

const getArticleMainTitle = async () => {
  const driver = await new Builder().forBrowser("firefox").build();

  try {
    await driver.get("https://en.wikipedia.org/wiki/Selenium_%28software%29");

    const heading = await driver.wait(
      until.elementLocated(By.className("mw-page-title-main")),
      3000
    );

    const title = await driver.getTitle();

    console.log(title);
  } catch (error) {
    console.log(error);
  } finally {
    await driver.quit();
  }
};

getArticleMainTitle();
