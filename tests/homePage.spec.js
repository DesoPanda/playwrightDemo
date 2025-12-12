import {test} from '../utility/testFixture/pageFixture';
import { expect } from '@playwright/test';
import testData from '../utility/Data/testData.json';
// import {HomePage} from '../pages.js/selectorHubHomePage';
// import {CoursePage} from '../pages.js/coursePage';


test('home page', {tag: '@smoke'}, async({homepage, coursepage})=>{

    test.setTimeout(40000);

    await homepage.navigateToHomePage();
    await expect(homepage.getHomePageHeaderLogoLocator()).toBeVisible();

    await homepage.clickOnCourseTab();
    console.log(testData.coursePage.header);
    
    await expect (coursepage.getcoursepage_HeaderLocator()).toHaveText(testData.coursePage.header, {timeout: 7000});


});