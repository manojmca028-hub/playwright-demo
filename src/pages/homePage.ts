import { expect, Locator, Page } from "@playwright/test";

export class homePage {

    readonly page:Page;
    readonly searchText:Locator;
    constructor(page:Page)
    {
        this.page=page;
        this.searchText=page.locator('[aria-owns="Alh6id"]');


    } 

    async gotoURL()
    {
        //console.log(process.env.baseURL);
        await this.page.goto(`${process.env.BASE_URL}`);
    }

    async search(keyword: string)
    {
        await this.searchText.click();
        await this.searchText.fill(keyword);
        await this.searchText.press('Enter')
        await this.page.getByText('https://playwright.dev').click();
        await expect(this.page).toHaveURL('https://playwright.dev/docs/other-locators')
        //const txt=await this.page.locator('[class="header-wordmark"]').allTextContents()

        //await expect(txt).toBe('Chart GPT');

    }
}
