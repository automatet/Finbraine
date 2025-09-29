// @ts-check
import { test, expect } from '@playwright/test';
import { parse } from 'csv-parse/sync';
import fs from 'fs';
import path from 'path';
const { CMSLogin} = require('../Page_Objects/Login_Page');



const records = parse(fs.readFileSync(path.join(__dirname, 'DataSheet.csv')), {
  columns: true,
  skip_empty_lines: true
});

for (const data of records) {
test('Vehical_loan_application', async ({ page }) => {
  let ObjLogin= new CMSLogin(page)
  await ObjLogin.goto();
  await ObjLogin.user_click_selector();
  await ObjLogin.user_enter_email(data.Email);
  await ObjLogin.user_enter_password(data.Password);
  await ObjLogin.user_click_login_button();
})
};
