const LoginLocators = require("../../locators/login_locators");

class LoginPage{

        constructor(page){
            this.page = page;
            this.locators = new LoginLocators();
        }

        async navigate_to_the_page(url){
        
                await this.page.goto(url);
        }

        async add_creds(username, password){
              await this.page.locator(this.locators.usernameField).fill(username);
              await this.page.locator(this.locators.passwordField).fill(password);
        }

        async click_login(){
            await this.page.locator(this.locators.loginButton).click();
        }

        async getpagetitle(){
            await this.page.waitForLoadState("networkidle");
            return await this.page.title();
        }

        async login(url,username, password){
            await this.navigate_to_the_page(url);
            await this.add_creds(username, password);
            await this.click_login();
        }

        async lockedout_user(){
                return await this.page.locator(this.locators.errorMessage).textContent();
        }

}

module.exports=LoginPage

