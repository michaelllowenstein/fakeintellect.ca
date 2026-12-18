import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
const web = process.env.TEST_WEB_URL || 'http://localhost:4200';
const mail = 'http://127.0.0.1:8025';
test('signup, confirmation, duplicate and unsubscribe', async ({page,request}) => {
  const email = `mock-${randomUUID()}@example.test`;
  await page.goto(web);
  const form = page.locator('app-bridge').filter({has:page.getByRole('textbox',{name:'Newsletter email'})}).first();
  await form.getByRole('textbox',{name:'Newsletter email'}).fill(email);
  await form.getByRole('checkbox').check();
  await form.getByRole('button',{name:'Subscribe',exact:true}).click();
  await expect(form.getByRole('status')).toContainText('check your inbox');
  let id = '';
  await expect.poll(async()=>{const data=await (await request.get(`${mail}/api/v1/messages`)).json(); id=data.messages.find((m:any)=>m.To.some((t:any)=>t.Address===email))?.ID || ''; return id;}).not.toBe('');
  const msg=await (await request.get(`${mail}/api/v1/message/${id}`)).json();
  const confirm=msg.Text.match(/https?:\/\/\S+\/confirm\?token=[a-f0-9]{64}/)[0];
  const unsubscribe=msg.Text.match(/https?:\/\/\S+\/unsubscribe\?token=[a-f0-9]{64}/)[0];
  await page.goto(confirm); await page.getByRole('button',{name:'Confirm subscription'}).click();
  await expect(page.locator('body')).toContainText('Subscription confirmed');
  expect((await request.post(confirm)).status()).toBe(400);
  expect((await request.post(`${web}/api/v1/newsletter/subscribe`,{data:{email:email.toUpperCase(),consent:true}})).status()).toBe(202);
  await page.goto(unsubscribe); await page.getByRole('button',{name:'Unsubscribe'}).click();
  await expect(page.locator('body')).toContainText('Unsubscribed');
});
test('rejects invalid signup',async({request})=>{
  expect((await request.post(`${web}/api/v1/newsletter/subscribe`,{data:{email:'bad',consent:true}})).status()).toBe(400);
  expect((await request.post(`${web}/api/v1/newsletter/subscribe`,{data:{email:'mock@example.test'}})).status()).toBe(400);
});
