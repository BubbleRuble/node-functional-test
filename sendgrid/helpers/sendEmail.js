const formData = require('form-data');
const Mailgun = require('mailgun.js');
require('dotenv').config();

const { MAILGUN_API_KEY } = process.env;

const mailgun = new Mailgun(formData);
const client = mailgun.client({
  username: 'api',
  key: process.env.MAILGUN_API_KEY || 'MAILGUN_API_KEY',
});

const sendEmail = async (data) => {
  const email = {...data, from: "Anton Savlepov <test@sandbox01d7793c47354dd7acccd039b0705823.mailgun.org>"};
  await client.messages.create(
    'sandbox01d7793c47354dd7acccd039b0705823.mailgun.org', email
  );
  return true;
};

module.exports = sendEmail;

