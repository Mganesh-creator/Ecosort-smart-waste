const https = require("https");

function resolveGoogleDoH(hostname, callback) {
  const options = {
    hostname: "dns.google",
    port: 443,
    path: `/resolve?name=${hostname}&type=CNAME`,
    method: "GET"
  };

  const req = https.request(options, (res) => {
    let body = "";
    res.on("data", (chunk) => {
      body += chunk;
    });
    res.on("end", () => {
      try {
        const json = JSON.parse(body);
        callback(null, json);
      } catch (err) {
        callback(err);
      }
    });
  });

  req.on("error", (err) => {
    callback(err);
  });
  req.end();
}

resolveGoogleDoH("api-inference.huggingface.co", (err, json) => {
  if (err) {
    console.error("Google DoH Resolution Failed:", err);
  } else {
    console.log("Google DoH Full JSON Response:", JSON.stringify(json, null, 2));
  }
});
