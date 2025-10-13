import {expect, type TestInfo } from '@playwright/test';
import { type Locator, type Page } from 'playwright';
import { PlaywrightFactoryActions } from '../../utilities/playwright_factory_actions_UI';
import DataFactory from '../../utilities/data-factory';
import * as fs from 'fs';
import { DatabricksSQLwarehouse } from '../../utilities/databricks_sqlware';
import { DatabricksFactoryDBFS } from '../../utilities/databricks_dbfs';


export class Loan_Application_Tab_Page {
  private page: Page;
  private testInfo: TestInfo;
  private playwrightFactory: PlaywrightFactoryActions;
  private dataFactory: DataFactory;
  private container: any; 
  private databricks_sqlware: DatabricksSQLwarehouse;
  private databricks_dbfs: DatabricksFactoryDBFS;

 
  

  //**Declare */
  readonly Emp_details_Add_data_btn:Locator;
  readonly Name_of_firm:Locator;
  readonly Address_of_firm:Locator;
  readonly Designation_in_the_organization:Locator;
  readonly joining_date:Locator;
  readonly Remark:Locator;
  readonly Type_of_organization:Locator;
readonly select_date:Locator;
readonly save_btn:Locator;
readonly add_line_btn:Locator;



  readonly txt_id_proof_details_title: Locator;
  readonly txt_customer_name: Locator;
  readonly txt_pan_number_eye_icon: Locator;
  readonly txt_verify: Locator;
  readonly btn_verify_checkbox: Locator;




  /**
   * @param {Page} page
   * @param {TestInfo} testInfo
   * @param {PlaywrightFactoryActions} playwrightFactory
   * @param {DataFactory} dataFactory
   * @param {any} container
   * @param {DatabricksSQLwarehouse} databricks_sqlware;
   * @param {DatabricksFactoryDBFS} databricks_dbfs;
   */

  constructor(container: any) {
    this.container = container;
    this.page = container.resolve('page');
    this.testInfo = container.resolve('testInfo');
    this.playwrightFactory = container.resolve('playwrightFactory');
    this.dataFactory = container.resolve('dataFactory');
    this.databricks_sqlware = container.resolve('databricks_sqlware');
    this.databricks_dbfs = container.resolve('databricks_dbfs');

    /******************** Page Objects ************************/

    //this.Emp_details_Add_data_btn=this.page.locator("// button[@name='salary_details_wizard']")
    
    this.Address_of_firm=this. page.getByRole('textbox', { name: 'Address Of The Firm' })
    this.Designation_in_the_organization=this.page.getByLabel('Designation in the')
    this.Type_of_organization=this.page.getByLabel('Type of Organisation')
    this.joining_date= this.page.getByRole('textbox', { name: 'Joining (Date)' })
    this.select_date=this.page.getByRole('cell', { name: '1', exact: true }).first()
    this.Remark=this.page.getByRole('textbox', { name: 'Remarks', exact: true })

    this.Emp_details_Add_data_btn=this.page.locator('button[name="salary_details_wizard"]')
    this.Name_of_firm=this.page.getByRole('textbox', { name: 'Name of the Firm /Company' })
    this.save_btn=this.page.locator('button[name="save_salary_slip"]')
    this.add_line_btn=this.page.locator('#o_field_input_1192').getByRole('button', { name: 'Add a line' })


                     
//***************************************************************************************************************//
    this.txt_id_proof_details_title=this.page.locator("//span[normalize-space()='ID Proof Details']")
    this.txt_customer_name=this.page.locator("//span[@name='customer_first_name_id_document']")
    this.txt_pan_number_eye_icon=this.page.locator("(//span[@name='customer_pan_document']/following::button[@name='toggle_pan_visibility'])[1]")
    this.txt_verify=this.page.getByText('Verify').first()
    this.btn_verify_checkbox=this.page.locator('span:nth-child(4) > .o_field_boolean > .custom-control-label').first()

 }









async user_verify_id_proof_details_title(){
    await expect(this.txt_id_proof_details_title).toBeVisible();
}


async user_verify_customer_name(){
    await expect(this.txt_customer_name).toBeVisible();
}

async user_verify_and_clicks_on_pan_number_eye_icon(){
  await expect(this.txt_customer_name).toBeVisible();
   await this.playwrightFactory.click(this.txt_pan_number_eye_icon);
}

async user_verify_and_clicks_on_the_checkbox(){
  await expect(this.page.getByText('Verify').first()).toBeVisible();
  await this.page.locator('span:nth-child(4) > .o_field_boolean > .custom-control-label').first().click();
}






  
 async user_clicks_emp_details_add_data_btn(){
  await this.playwrightFactory.click(this.Emp_details_Add_data_btn);
}

async user_enters_name_of_firm_field(straddesss: string){
await this.page.locator('button[name="salary_details_wizard"]').click();
await this.page.getByRole('textbox', { name: 'Name of the Firm /Company' }).fill('kjhsakj');
}






//async user_enters_name_of_firm_field(strname: string) {
  //await this.playwrightFactory.fill(this.Name_of_firm,strname);
//}
async user_enters_address_of_firm_field(strname: string) {
  await this.page.getByRole('textbox', { name: 'Address Of The Firm' }).click();
  await this.page.getByRole('textbox', { name: 'Address Of The Firm' }).fill('nsyudaabfa');
}


async user_select_designation_in_the_organization() {
  await this.page.getByLabel('Designation in the').selectOption('"officer"');
}

async user_select_type_of_organization() {
  await this.page.getByLabel('Type of Organisation').selectOption('"other_with_permanent_joining_letter"');
}

async user_selectjoining_date() {
  await this.page.getByRole('textbox', { name: 'Joining (Date)' }).click();
  await this.page.getByRole('cell', { name: '1', exact: true }).first().click();
}
async user_enters_remarks(strname: string) {
  await this.page.getByRole('textbox', { name: 'Remarks', exact: true }).fill('hsgdyuaasd');
}
async user_clicks_save_btn(){
  await this.page.locator('button[name="save_salary_slip"]').click();
}
  

  




}


