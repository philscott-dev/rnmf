// Map RN versions → capabilities → { name, version }
// Add anything you want to pin (react-native, react, core libs, etc.)
module.exports = {
  "0.77": {
    core: { name: "react-native", version: "^0.77.2" },
    react: { name: "react", version: "^18.3.1" }
    // add gesture-handler, reanimated, etc. as custom capabilities if you like
  },
  "0.78": {
    core: { name: "react-native", version: "^0.78.0" },
    react: { name: "react", version: "^18.3.1" }
  }
}