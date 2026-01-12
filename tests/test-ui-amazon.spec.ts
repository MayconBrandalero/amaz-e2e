import { test, expect } from '@playwright/test'

test.describe("UI Tests", () => {
    test("Search products", async ({page}) => {
        await page.goto("https://www.amazon.com.br/");

        const searchBar = page.getByPlaceholder("Pesquisar Amazon.com.br");
        const searchButton = page.locator("#nav-search-submit-button");

        await expect(searchBar).toBeVisible();

        await searchBar.fill("monitor 4k");
        await searchButton.click();

        await page.waitForSelector('[data-component-type="s-search-result"]');
        let results = page.locator('[data-component-type="s-search-result"]');

        await expect(results.first()).toBeVisible();
        await results.first().click();

        const productTitle = page.locator('#productTitle');
        await expect(productTitle).toBeVisible();

        const productPrice = page.locator('.a-price-whole');
        if(await productPrice.count() >0 ) {
            await expect(productPrice).toBeVisible();
        };

        await page.screenshot({ path: "screenshot.png", fullPage: true });

        await page.goBack();

        await expect(searchBar).toBeVisible();
        await searchBar.fill("notebook i7");
        await searchButton.click();

        await page.waitForSelector('[data-component-type="s-search-result"]');
        results = page.locator('[data-component-type="s-search-result"]');
        await expect(results.first()).toBeVisible();
    });
});
