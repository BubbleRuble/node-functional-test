const nodemailer = require('nodemailer');
require('dotenv').config();

const { META_PASSWORD } = process.env;

const nodemailerConfig = {
  host: 'smtp.meta.ua',
  port: 465,
  secure: true,
  auth: {
    user: 'andviolin@meta.ua',
    pass: META_PASSWORD,
  },
};

const transport = nodemailer.createTransport(nodemailerConfig);

const email = {
  to: 'comaci1743@namestal.com',
  from: 'andviolin@meta.ua',
  subject: "It's test",
  html: '<p><strong>Test email</strong> from localhost:4000</p>',
};

transport.sendMail(email)
  .then(() => console.log('send success'))
  .catch(error => console.log(error));
