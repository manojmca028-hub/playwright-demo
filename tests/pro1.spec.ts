import { GitModule } from "@faker-js/faker"
import test from "node:test"


function isanagram(s1:string, s3: string)
{
    const str1=s1.toLowerCase().replace(/\s/g, "").split("").sort().join("")
    const str2=s3.toLowerCase().replace(/\s/g, "").split("").sort().join("")
    return str1 == str2
}
console.log(isanagram("list", "ilts"))


test('Checking', () => {
   console.log(isanagram("God", "dog"));
})


