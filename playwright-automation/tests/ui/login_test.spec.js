const {test,page} =require("@playwright/test")
const LoginPage=require("./../../pages/ui/login_page")

test("@Login to Sauce Labs",async({page})=>{

   let LP=new LoginPage(page);
     await LP.login("https://www.saucedemo.com/","standard_user","secret_sauce");
     let title=await LP.getpagetitle();
     console.log(title);

})


test('@Login locked out user',async({page})=>{
    let LP=new LoginPage(page);
    await LP.login("https://www.saucedemo.com/","locked_out_user","secret_sauce");
    let lockedout_user=await LP.lockedout_user();
    console.log(lockedout_user);
})
