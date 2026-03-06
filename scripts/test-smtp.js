const nodemailer = require('nodemailer');

(async () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) {
    console.error('Variáveis SMTP não encontradas. Configure .env.local');
    process.exit(1);
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.verify();
    console.log('✅ Conexão SMTP bem-sucedida:', host + ':' + port);
  } catch (err) {
    console.error('❌ Falha na conexão SMTP', err);
  }
})(); 