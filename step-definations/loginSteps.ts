import { LoginPage } from '../pages/Login';
import {Given, When , Then} from '@cucumber/cucumber';


 Given('User launch OrangeHRM application', async function () {
           // Write code here that turns the phrase above into concrete actions
           this.loginPage = new LoginPage(this.page)
           await this.loginPage.goto();
         });

When('User enter username {string}',async function (username) {
           // Write code here that turns the phrase above into concrete actions
           await this.loginPage.enterUsername(username)
         });         

When('User enter password {string}', async function (password) {
           // Write code here that turns the phrase above into concrete actions
           await this.loginPage.enterPassword(password)
         });         

 When('User click login Button', async function () {
           // Write code here that turns the phrase above into concrete actions
           await this.loginPage.clickLogin()
         });         
;         
