import {page} from '@playwright/test';

export class CoursePage{

    page;
    #coursepage_Header;

    constructor(page){

        this.page= page;
        this.#coursepage_Header= page.getByRole('heading', { name: 'Recommended AI Courses', exact: true});
    }

    getcoursepage_HeaderLocator(){
        return this.#coursepage_Header;
    }



}