import {test as base} from '@playwright/test';
import { CommonFunction } from './commonFunction';


export const test= base.extend({
    commonFunction: async({page}, use)=>{

        await use(new CommonFunction(page));
    }

})