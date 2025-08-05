// utils/whatsappClient.js
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const client = new Client({
  authStrategy: new LocalAuth(),  // persists session
  puppeteer: { headless: true },  // optional; remove if you need to see the browser
});

let isClientReady = false;

// Show QR in terminal
client.on("qr", qr => {
  console.log("🔐 Scan this QR code in WhatsApp → Linked Devices:");
  qrcode.generate(qr, { small: true });
});

// When authenticated & ready
client.on("ready", () => {
  isClientReady = true;
  console.log("✅ WhatsApp client is ready!");
});

// Auth failure (session invalid)
client.on("auth_failure", msg => {
  isClientReady = false;
  console.error("❌ WhatsApp auth failure:", msg);
});

// Disconnected — try to re-init
client.on("disconnected", reason => {
  isClientReady = false;
  console.warn("⚠️ WhatsApp client disconnected:", reason);
  // Re-initialize to prompt new QR
  client.initialize();
});

client.initialize();

// Export both the client and the readiness flag
module.exports = { client, getIsClientReady: () => isClientReady };
