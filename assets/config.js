/**
 * Gold Oracle — Configuration
 * ============================
 * เปลี่ยนค่าด้านล่างเพื่อปรับแต่ง Dashboard
 */

const CONFIG = {
  // === 🥇 Gold Price Settings ===
  gold: {
    currentPrice: 4550,       // ราคาทอง XAU/USD ปัจจุบัน
    ticker: "XAU/USD",        // ชื่อสินค้า
  },

  // === 📊 Data Sources ===
  data: {
    liveMode: false,          // true = ดึงจาก Polymarket API จริง / false = ใช้ข้อมูลตัวอย่าง
    refreshInterval: 300,     // รีเฟรชทุกกี่วินาที (300 = 5 นาที)
  },

  // === 💰 Polymarket Settings (สำหรับ Live Mode) ===
  polymarket: {
    gammaApi: "https://gamma-api.polymarket.com",
    clobApi: "https://clob.polymarket.com",
    // ถ้าต้องการเชื่อมต่อ wallet — ใส่ address ที่นี่
    walletAddress: "",
  },

  // === 🌐 Portfolio Settings ===
  portfolio: {
    budget: 10,               // งบลงทุน ($)
    showSuggested: true,      // แสดง Suggested Portfolio
  },

  // === 🎨 UI Settings ===
  ui: {
    theme: "dark",            // dark / light
    currency: "$",            // สกุลเงิน
    language: "th",           // th / en
  },

  // === 🔌 Live API Keys (optional) ===
  // ถ้าต้องการ API Key เพิ่มเติม ใส่ตรงนี้
  apis: {
    twelveData: "",           // twelve data API key สำหรับราคาทอง real-time
    alphaVantage: "",         // Alpha Vantage API key
  }
};

// อย่าแก้ไขด้านล่างนี้
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}
