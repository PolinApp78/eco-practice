const path = require("path");
const webpack = require("webpack");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const dotenv = require("dotenv");

const isProd = process.env.NODE_ENV === "production";

// читаем .env из корня проекта
const env = dotenv.config().parsed ?? {};

// превращаем каждую переменную в "import.meta.env.ИМЯ": "значение"
const envKeys = Object.entries(env).reduce((acc, [key, value]) => {
    acc[`import.meta.env.${key}`] = JSON.stringify(value);
    return acc;
}, {});

module.exports = {
    mode: isProd ? "production" : "development",
    entry: "./src/index.tsx",
    output: {
        path: path.resolve(__dirname, "dist"),
        filename: isProd ? "[name].[contenthash:8].js" : "[name].js",
        clean: true,
        publicPath: "/",
    },
    devtool: isProd ? "source-map" : "eval-source-map",
    resolve: {
        extensions: [".tsx", ".ts", ".js", ".jsx", ".json"],
        alias: {
            "@": path.resolve(__dirname, "src"),
        },
    },
    module: {
        rules: [
            {
                test: /\.tsx?$/,
                use: "babel-loader",
                exclude: /node_modules/,
            },
            {
                test: /\.s?css$/,
                use: [
                    isProd ? MiniCssExtractPlugin.loader : "style-loader",
                    "css-loader",
                    "sass-loader",
                ],
            },
            {
                test: /\.(svg|png|jpe?g|gif|webp|woff2?|eot|ttf|otf)$/,
                type: "asset/resource",
                generator: { filename: "assets/[name][ext]" },
            },
        ],
    },
    plugins: [
        new HtmlWebpackPlugin({ template: "./index.html" }),
        isProd &&
        new MiniCssExtractPlugin({ filename: "[name].[contenthash:8].css" }),
        new webpack.DefinePlugin({
            "import.meta.env.MODE": JSON.stringify(
                isProd ? "production" : "development",
            ),
            ...envKeys,
        }),
    ].filter(Boolean),
    devServer: {
        port: 3000,
        open: true,
        hot: true,
        historyApiFallback: true,
    },
};
