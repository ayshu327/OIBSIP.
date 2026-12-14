const nodemailer = require("nodemailer");

let transporter;

async function getTransporter() {
  if (transporter) return transporter;

  const account = await nodemailer.createTestAccount();

  transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: { user: account.user, pass: account.pass },
  });

  return transporter;
}

async function sendMail(to, subject, html) {
  const t = await getTransporter();
  const info = await t.sendMail({
    from: '"Pizza App" <no-reply@pizza.com>',
    to,
    subject,
    html,
  });
  console.log("Email preview link:", nodemailer.getTestMessageUrl(info));
}

module.exports = sendMail;