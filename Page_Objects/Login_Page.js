const { expect } = require('@playwright/test');
  
/**
 * @typedef {import('@playwright/test').Page} Page
 * @typedef {import('@playwright/test').Locator} Locator
 * @typedef {import('@playwright/test').Browser} Browser
 * @typedef {import('@playwright/test').BrowserContext} BrowserContext
 * @typedef {import('@playwright/test').Expect} Expect
 */
 
class CMSLogin {
 
  /**
   * @param {Page} page
   */
  constructor(page) {
    this.page = page;
    //*********Locators***************//
    this.selector= page.locator("//*[contains(text(),'finbraine_vehicleloan')]");
    this.email= page.locator("//input[@placeholder='Email']");
    this.password= page.locator("//input[@placeholder='Password']");
    this.login_button= page.locator("//button[contains(text(),'Log in')]");
    
    
  }
 //*********Methods***************//
  async goto(){
    await this.page.goto("http://4.247.133.66:8069/web/database/selector");
  }
  async user_click_selector(){
    await this.selector.click();
  }
  async user_enter_email(Email){
    await this.email.fill(Email)
  }
  async user_enter_password(password){
    await this.password.fill(password)
  }
  async user_click_login_button(){
    await this.login_button.click();
  }
 
  
}
 
module.exports = { CMSLogin };