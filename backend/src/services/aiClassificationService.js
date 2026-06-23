const hfClient = require("../config/huggingface");

/**
 * Maps raw Hugging Face label outputs to our 6 standard categories.
 * Different waste-classification models on HF use different label
 * vocab (e.g. "cardboard" vs "paper"), so we normalize here.
 */
const LABEL_MAP = {
  plastic: "Plastic",
  paper: "Paper",
  cardboard: "Paper",
  glass: "Glass",
  metal: "Metal",
  "metal can": "Metal",
  organic: "Organic",
  "food waste": "Organic",
  biological: "Organic",
  trash: "Organic",
  ewaste: "E-Waste",
  "e-waste": "E-Waste",
  battery: "E-Waste",
  electronics: "E-Waste",
};

function normalizeLabel(rawLabel) {
  const key = rawLabel.toLowerCase().trim();
  
  // Exact match first
  if (LABEL_MAP[key]) return LABEL_MAP[key];
  
  // Keyword check for ImageNet classes
  // E-Waste keywords (priority)
  if (/\b(ipod|phone|cellular|telephone|laptop|computer|keyboard|mouse|joystick|remote|television|monitor|screen|drill|battery|plug|wire|printer|vacuum|disc|calculator|modem|router|switch|electronics|gadget|device|cpu|terminal|headset|earphone|camera|webcam|toaster|microwave|oven|refrigerator|dryer|washer)\b/.test(key)) {
    return "E-Waste";
  }
  
  // Glass check
  if (/\b(glass|jar|tumbler|goblet|beaker|vase|carafe|decanter|wine bottle|beer bottle)\b/.test(key)) {
    return "Glass";
  }
  
  // Metal check
  if (/\b(can|tin|metal|aluminum|foil|pot|pan|key|nail|screw|bolt|utensil|fork|spoon|knife|brass|bronze|iron|steel|copper|safe|hammer|pliers|screwdriver|wrench)\b/.test(key)) {
    return "Metal";
  }
  
  // Plastic check
  if (/\b(plastic|water bottle|pop bottle|pill bottle|shampoo|lotion|soap|tub|bucket|bag|jug|pitcher|container|wrapper|bubble wrap|bangle|diaper|syringe|toothbrush)\b/.test(key)) {
    return "Plastic";
  }
  
  // Paper check
  if (/\b(paper|cardboard|envelope|carton|newspaper|book|notebook|binder|tissue|menu|flyer|pamphlet|magazine|poster|calendar|ticket|card)\b/.test(key)) {
    return "Paper";
  }
  
  // Organic check
  if (/\b(banana|apple|orange|lemon|strawberry|pineapple|fig|grape|tomato|corn|cucumber|cabbage|broccoli|potato|onion|garlic|mushroom|bread|meat|egg|food|leaf|plant|flower|fruit|vegetable|artichoke|zucchini|squash|pomegranate|peach|pear|plum|cherry|berry|nut|coconut|bean|rice|pasta|grain|compost|soil|tree|grass|wood|log|twig|feather|hair|bone)\b/.test(key)) {
    return "Organic";
  }
  
  // Fuzzy fallback check on substrings
  if (key.includes("bottle")) {
    return "Plastic";
  }
  if (key.includes("can") || key.includes("metal")) {
    return "Metal";
  }
  if (key.includes("paper") || key.includes("cardboard")) {
    return "Paper";
  }
  if (key.includes("glass") || key.includes("jar")) {
    return "Glass";
  }
  if (key.includes("food") || key.includes("organic") || key.includes("waste") || key.includes("trash")) {
    return "Organic";
  }
  if (key.includes("electronic") || key.includes("phone") || key.includes("battery")) {
    return "E-Waste";
  }
  
  return null;
}

/**
 * Classify a waste image using a Hugging Face image-classification model.
 * @param {Buffer} imageBuffer - raw image bytes
 * @returns {Promise<{category: string, confidenceScore: number, rawLabel: string}>}
 */
async function classifyWasteImage(imageBuffer) {
  const model = process.env.HF_IMAGE_MODEL;

  const response = await hfClient.post(`/${model}/pipeline/image-classification`, imageBuffer, {
    headers: { "Content-Type": "application/octet-stream" },
  });

  // HF image-classification response: [{ label, score }, ...] sorted by score desc
  const predictions = response.data;

  if (!Array.isArray(predictions) || predictions.length === 0) {
    throw new Error("No predictions returned from classification model.");
  }

  // Find the first prediction whose label maps to one of our known categories
  let best = null;
  for (const pred of predictions) {
    const mapped = normalizeLabel(pred.label);
    if (mapped) {
      best = { category: mapped, confidenceScore: pred.score, rawLabel: pred.label };
      break;
    }
  }

  // Fallback: use the top prediction even if unmapped, default to closest guess
  if (!best) {
    best = {
      category: "Plastic", // safest generic fallback for dry recyclable
      confidenceScore: predictions[0].score,
      rawLabel: predictions[0].label,
    };
  }

  return best;
}

module.exports = { classifyWasteImage, normalizeLabel };
