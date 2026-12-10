
import { Builder, By, until } from 'selenium-webdriver';
import assert from 'node:assert/strict';

const url = 'https://the-internet.herokuapp.com/dynamic_controls';

const driver = await new Builder()
    .forBrowser('firefox')
    .build();

try {

    // TEST 1

    console.log('\nStarting Test 1: Remove the checkbox\n ');

    await driver.get(url);

    const checkbox = await driver.wait(
        until.elementLocated(
            By.css('#checkbox-example input[type="checkbox"]')
        ),
        10000
    );

    assert.equal(await checkbox.isDisplayed(), true);

    const removeButton = await driver.findElement(
        By.css('#checkbox-example button')
    );

    await removeButton.click();

    const goneMessage = await driver.wait(
        until.elementLocated(By.id('message')),
        10000
    );

    await driver.wait(
        until.elementTextIs(goneMessage, "It's gone!"),
        10000
    );

    await driver.wait(
        until.stalenessOf(checkbox),
        10000
    );

    const remainingCheckboxes = await driver.findElements(
        By.css('#checkbox-example input[type="checkbox"]')
    );

    assert.equal(remainingCheckboxes.length, 0);

    console.log('\nPASS: Test 1 - Checkbox removed\n');


    //Test 2

    console.log('\nStarting Test 2: Enable the text field\n');

    await driver.get(url);

    const textField = await driver.wait(
        until.elementLocated(
            By.css('#input-example input')
        ),
        10000
    );

    assert.equal(await textField.isEnabled(), false);

    const enableButton = await driver.findElement(
        By.css('#input-example button')
    );

    await enableButton.click();

    await driver.wait(
        until.elementIsEnabled(textField),
        10000
    );

    const myName = 'Shounok Sikder';

    await textField.sendKeys(myName);

    assert.equal(
        await textField.getAttribute('value'),
        myName
    );

    const enabledMessage = await driver.wait(
        until.elementLocated(By.id('message')),
        10000
    );

    await driver.wait(
        until.elementTextIs(enabledMessage, "It's enabled!"),
        10000
    );

    console.log('PASS: Test 2 - Text field enabled');

    console.log('\n\n\n\n');
    console.log('ALL TESTS PASSED!');

} catch (error) {

    console.error('TEST FAILED:', error);

    process.exitCode = 1;

} 
finally {

    const readline = await import('node:readline/promises');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    await rl.question('\n\nPress ENTER to close Firefox...');

    rl.close();

    await driver.quit();

}
