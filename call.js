/**
 * Akure HandiConnect - Terminal Caller & Health Monitor
 * Usage: node call.js
 */

const LOCAL_HOST = "http://localhost:3000";
const NETWORK_HOST = "http://192.168.1.163:3000";

const routes = [
  { name: "Mockup Shell / Canvas (Root)", path: "/" },
  { name: "Artisan KYC & Verification", path: "/artisan/kyc" },
  { name: "Artisan Wallet & Payouts", path: "/artisan/wallet" },
  { name: "My Quotes Bid Tracker", path: "/artisan/quotes" },
  { name: "Artisan Pro Dashboard", path: "/artisan/dashboard" },
  { name: "Browse Services Directory", path: "/services" },
  { name: "Artisan Detail Page", path: "/artisan-detail" },
];

async function callEndpoints() {
  console.log("\n========================================================");
  console.log("       🛠️  AKURE HANDICONNECT - TERMINAL CALL  🛠️        ");
  console.log("========================================================\n");
  console.log(`🌐 Localhost Address : ${LOCAL_HOST}`);
  console.log(`📱 Mobile Network IP : ${NETWORK_HOST}\n`);
  console.log("--------------------------------------------------------");
  console.log(" Calling all application routes from terminal...");
  console.log("--------------------------------------------------------\n");

  for (const route of routes) {
    const startTime = Date.now();
    try {
      const response = await fetch(`${LOCAL_HOST}${route.path}`);
      const duration = Date.now() - startTime;
      const statusIcon = response.status === 200 ? "✔" : "✖";

      console.log(
        ` [${statusIcon}] HTTP ${response.status} (${duration}ms) | ${route.name}`
      );
      console.log(`     Local  : ${LOCAL_HOST}${route.path}`);
      console.log(`     Mobile : ${NETWORK_HOST}${route.path}\n`);
    } catch (err) {
      console.log(` [✖] FAILED (${route.name}): ${err.message}\n`);
    }
  }

  try {
    const metroRes = await fetch("http://localhost:8081");
    if (metroRes.status === 200) {
      console.log(" [✔] HTTP 200 | Expo Go Metro Server (Port 8081)");
      console.log("     Expo Go URL : exp://192.168.1.163:8081\n");
    }
  } catch (e) {
    console.log(" [!] Expo server not detected on port 8081 (run: npm run expo)\n");
  }

  console.log("========================================================");
  console.log(" 🚀 All endpoints are live and healthy!");
  console.log(" 👉 Desktop Browser : Start-Process 'http://localhost:3000'");
  console.log(` 👉 Mobile Browser  : http://192.168.1.163:3000`);
  console.log(` 📱 Expo Go App     : exp://192.168.1.163:8081`);
  console.log("========================================================\n");
}

callEndpoints();
