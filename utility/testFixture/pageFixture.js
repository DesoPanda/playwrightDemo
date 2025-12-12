import { test as base } from '@playwright/test';
// import { HomePage } from '../../pages.js/selectorHubHomePage';
// import { CoursePage } from '../../pages.js/coursePage';

import * as pages from '../handleFile';

const {HomePage, CoursePage} = pages;

/** @type {import('@playwright/test').test} */

export const test = base.extend({

    /** @type {import('@playwright/test').Page} */

    homepage: async ({ page }, use) => {
        const homepage = new HomePage(page);
        await use(homepage);
    },

    /** @type {import('@playwright/test').page} */
    coursepage: async ({ page }, use) => {

        // const coursepage = new CoursePage(page);
        await use(new CoursePage(page));
    }
});
