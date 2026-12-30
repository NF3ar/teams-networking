const path = require("path");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true
  },
  module: {
    rules: [{ test: /\.css$/i, use: ["style-loader", "css-loader"] }]
  },
  plugins: [new CopyPlugin({ patterns: [{ from: "src/index.html" }] })]
};
