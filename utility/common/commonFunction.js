

export class CommonFunction {

    /** @type {import ('@playwright/test').Page} */

    constructor(page) {
        this.page = page;
        this.dragDropSource = this.page.locator('#header');
        // this.dragDropDestination = this.page.locator('div[style= "transform: translate3d(198px, 167px, 0px);"]')

    }



    async dragDropByMouse() {

        await this.dragDropSource.hover();
        await this.page.mouse.down();
        // await this.dragDropDestination.hover();
        await this.page.mouse.move(147/2, 167/2);
        await this.page.mouse.up();
    }

}


