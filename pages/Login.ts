import { Page, Locator } from '@playwright/test';


export class LoginPage{

    readonly page:Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginBtn : Locator;


    constructor(page:Page){
        this.page = page;
        this.username = page.locator("input[name='username']")
        this.password = page.locator("input[name='password']")
        this.loginBtn  = page.locator("button[type='submit']")
    }

    async goto(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    }
    
    async enterUsername(username:string){
        await this.username.fill(username)

    }
    async enterPassword(password:string){
        await this.password.fill(password)

    }
    async clickLogin(){
            await this.loginBtn.click()


    }


}