const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js", // main JS file
  output: {
    filename: "bundle.js", // compiled output
    path: path.resolve(__dirname, "dist"),
    clean: true, // clears old dist files on build
  },
  mode: "development", // switch to 'production' later
  devtool: "source-map", // helps with debugging
  module: {
    rules: [
      {
        test: /\.css$/i, // for CSS files
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./index.html", // use your HTML file as template
    }),
  ],
  devServer: {
    static: path.resolve(__dirname, "dist"),
    port: 8080, // default port
    open: true, // opens browser automatically
    hot: true, // hot reload on changes
  },
};
