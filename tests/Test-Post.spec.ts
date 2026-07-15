import {expect, request, test} from '@playwright/test';
import { faker, Faker } from '@faker-js/faker';
import { maxHeaderSize } from 'node:http';


test('Post Booking', async({request}) => {


    const fNaame=`${faker.person.firstName()}${faker.number.int({min:100, max: 1000})}`
    const lNaame=`${faker.person.firstName()}${faker.number.int({min:100, max: 1000})}`
    console.log('The Random First Name: '+fNaame)
    console.log('The Random Last Name: '+lNaame)


    const respose1 = await request.post('https://restful-booker.herokuapp.com/booking', {
        data: {
            
             "firstname" : fNaame,
    "lastname" : lNaame,
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
        }
    })
    const data1=await respose1.json();
    console.log('The Data '+JSON.stringify(data1, null, 2));

    expect(respose1.status()).toBe(200);
    expect(respose1.statusText()).toBe('OK');
    expect(respose1.headers() ['content-type']).toContain('application/json')
    expect(data1.booking.lastname).toBe(lNaame)
    expect(data1.booking.firstname).toBe(fNaame)
})


test('Get API', async() => {


    const apik= await request.newContext({extraHTTPHeaders: {
        'x-api-key':'reqres_cd5a80cefe19455c827bae0bab4db218'
    }})
    const g1=await apik.get('https://reqres.in/api/users?page=2');

    const g2=await g1.json()
    console.log('Result Status'+g1.status());
    console.log('Result Status'+g1.statusText());
    //const geo=g2.data.find((user: any)=> user.first_name='33')
    //expect(geo).toBeDefined()
    //console.log(geo)
    /*for(const s of g2.data)
    {
        expect(s).toHaveProperty('id');
        console.log(s.id);
    }*/
    expect(g2.data[2].id).toBe(9)

    console.log(g2)
})