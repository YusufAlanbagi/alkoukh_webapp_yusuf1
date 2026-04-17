// =============================================
// WhatsApp Cloud API — Test Script
// الحافظة الجديدة: kokh system2
// App ID: 1506524737732114
// Business ID: 914656978127333
// =============================================
require('dotenv').config();

const PHONE_ID = process.env.WHATSAPP_PHONE_ID;
const TOKEN = process.env.WHATSAPP_ACCESS_TOKEN;

// Test phone number — pass as argument or use default
const phone = process.argv[2] || "9647801234567";

async function test() {
  if (!PHONE_ID || !TOKEN) {
    console.error('❌ Missing WHATSAPP_PHONE_ID or WHATSAPP_ACCESS_TOKEN in .env');
    console.error('📋 Make sure to fill in your .env file with values from Meta Business Suite');
    process.exit(1);
  }

  const apiUrl = `https://graph.facebook.com/v22.0/${PHONE_ID}/messages`;
  
  const payload = {
    messaging_product: 'whatsapp',
    to: phone,
    type: 'template',
    template: {
      name: 'hello_world',
      language: { code: 'en_US' }
    }
  };

  try {
    console.log(`📤 Sending test message to ${phone}...`);
    console.log(`📱 Using Phone ID: ${PHONE_ID}`);
    console.log(`🏢 App: kokh system2 (1506524737732114)`);
    
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    console.log("Status:", res.status);
    console.log("Response:", JSON.stringify(data, null, 2));
    
    if (res.ok) {
      console.log('✅ Message sent successfully!');
    } else {
      console.error('❌ Failed to send message');
    }
  } catch(e) {
    console.error('❌ Error:', e.message);
  }
}
test();
