const disposalGuide = require("../data/disposalGuide.json");

/**
 * Given a normalized category, return disposal instructions,
 * recycling suggestions, and environmental impact text.
 */
function getDisposalInfo(category) {
  const info = disposalGuide[category];
  if (!info) {
    throw new Error(`No disposal guide found for category: ${category}`);
  }
  return info;
}

module.exports = { getDisposalInfo };
