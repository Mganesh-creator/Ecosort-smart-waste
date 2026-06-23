// Fix for a common Windows/some-ISP issue: Node prefers IPv6 by default
// since Node 18, which can cause "ENOTFOUND" on calls to external APIs
// (Hugging Face, etc.) even when the network is otherwise fine.
require("dns").setDefaultResultOrder("ipv4first");

require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = parseInt(process.env.PORT || 5000, 10);

function startServer(port) {
  const server = app.listen(port, () => {
    console.log(`🚀 EcoSort AI Backend running on http://localhost:${port}`);
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.warn(`⚠️ Port ${port} is already in use.`);
      const nextPort = port + 1;
      console.log(`🔄 Trying next port: ${nextPort}...`);
      startServer(nextPort);
    } else {
      console.error("❌ Server error:", err);
    }
  });
}

connectDB().then(() => {
  startServer(PORT);
});
