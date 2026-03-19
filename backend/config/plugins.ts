// backend/config/plugins.js
module.exports = ({ env }) => ({
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: "smtp.gmail.com",
        port: 587,
        auth: {
          user: "loay.hamed909@gmail.com",
          pass: "frrb zrky wkps rixs",
        },
      },
      settings: {
        defaultFrom: "LILIES Store <noreply@lilies.com>",
        defaultReplyTo: "support@lilies.com",
      },
    },
  },
});