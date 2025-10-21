import { Builder, By, Key, until } from "selenium-webdriver";

const getArticleMainTitle = async () => {
  const driver = await new Builder().forBrowser("firefox").build();
  const url = "https://www.w3schools.com/html/html_forms.asp";

  try {
    await driver.get(url);

    await driver.wait(until.elementLocated(By.className("w3-example")), 3000);

    const fieldFirstName = await driver.findElement(By.id("fname"));
    const fieldLastName = await driver.findElement(By.id("lname"));

    await fieldFirstName.clear();
    await fieldLastName.clear();

    await fieldFirstName.sendKeys("Kaarel Tiit");
    await fieldLastName.sendKeys("Tõnts");

    console.log(await fieldFirstName.getAttribute("value"));
    console.log(await fieldLastName.getAttribute("value"));

    await fieldLastName.sendKeys(Key.ENTER);

    console.log("form sent");
  } catch (error) {
    console.log(error);
  } finally {
    await driver.quit();
  }
};

getArticleMainTitle();
