import { expect } from '@playwright/test';
import {test} from '../../utility/common/commonFixture';


test('drag & drop functionality', {tag: '@dragDrop'}, async({page , commonFunction})=> {

    await page.goto('https://letcode.in/draggable');
    await expect(page.locator('.example-boundary')).toBeVisible();
    await commonFunction.dragDropByMouse();
})