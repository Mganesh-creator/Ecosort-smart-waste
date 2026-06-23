const axios = require("axios");

const hfClient = axios.create({
  baseURL: "https://router.huggingface.co/hf-inference/models",
  headers: {
    Authorization: `Bearer ${process.env.HF_API_TOKEN}`,
  },
  timeout: 30000,
});

module.exports = hfClient;
