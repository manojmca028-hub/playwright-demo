import{test, expect} from '@playwright/test';



test('Google Page', async({page}) => {

    await page.goto('https://www.google.com/')

     const link = await page.locator('a').all();
     for (const l1 of link) {
        const href=await l1.getAttribute('href');
        if(href)
        {
            const res=await page.request.get(href)

            if(res.status()>=400)
            {
                console.log(`Broken Link: ${href} - Status: ${res.status()}`)
            }
            else
            {
                console.log(`Valid Link: ${href} - Status: ${res.status()}`)
            }
        }

     }


})

