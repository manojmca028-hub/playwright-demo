import{test, expect} from '@playwright/test';
import { homePage } from '../src/pages/homePage';
import { after, afterEach, before, beforeEach } from 'node:test';



test('Google Page', async({page}) => {

    const h1=new homePage(page);

    await h1.gotoURL();
    await h1.search(`${process.env.SEARCH_KEY}`);


})

