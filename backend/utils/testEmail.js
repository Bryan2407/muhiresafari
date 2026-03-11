import transporter from "./mailer.js";

(async () => {
  try {
    console.log("Verificando conexão SMTP...");
    await transporter.verify();
    console.log("Conexão SMTP ok. Tentando enviar e-mail...");

    const info = await transporter.sendMail({
      from: `"Teste" <${process.env.SMTP_USER}>`,
      to: "teuemail@gmail.com",
      subject: "SMTP OK",
      html: "<h1>Funcionou 🎉</h1>"
    });

    console.log("ENVIADO:", info.messageId);
  } catch (err) {
    console.error("ERRO SMTP:", err);
    console.error("Dica: verifique as variáveis de ambiente SMTP_USER/SMTP_PASS e as configurações do Gmail.");
    console.error("Se for conta Google, ative 2FA e crie um App Password ou configure OAuth2:");
    console.error("https://support.google.com/accounts/answer/185833?hl=pt-BR (App Passwords)");
    console.error("https://support.google.com/accounts/troubleshooter/2402620 (Authentication Required)");
  }
})();
