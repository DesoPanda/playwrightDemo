//@ts-check

export class HomePage{
    /** @type {import('@playwright/test').Page} */
    page;

    /** @type {import('@playwright/test').Locator} */
    // @ts-ignore
    #Homepage_HeaderImg;

    /** @type {import ('@playwright/test').Locator} */
    // @ts-ignore
    #Homepage_CourseTab;


    // @ts-ignore
    constructor(page){
        this.page= page;
        this.#Homepage_HeaderImg= page.locator("(//img[@fetchpriority='high'])[1]");
        this.#Homepage_CourseTab= page.locator('span:has-text("Courses")');
    }

    async navigateToHomePage(){
        await this.page.goto('https://selectorshub.com/', {waitUntil: 'load'});
    }


    async clickOnCourseTab(){
        await this.#Homepage_CourseTab.click();
    }


    getHomePageHeaderLogoLocator(){
        return this.#Homepage_HeaderImg;
    }

    async getHomePageLocator(){
        return this.#Homepage_HeaderImg;
    }
}