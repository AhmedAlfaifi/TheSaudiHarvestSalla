const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const ThemeWatcher = require('@salla.sa/twilight/watcher.js');
const CopyPlugin = require('copy-webpack-plugin');
const path = require('path');

const asset = (file) => path.resolve('src/assets', file || '');
const dev = (file) => path.resolve('src/dev', file || '');
const publicDir = (file) => path.resolve('public', file || '');
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (process.argv.includes('--mode') && process.argv.includes('production'));

module.exports = {
  entry: {
    app: [
      asset('styles/app.scss'),
      asset('js/wishlist.js'),
      asset('js/app.js'),
      asset('js/blog.js'),
    ],
    home: asset('js/home.js'),
    'product-card': asset('js/partials/product-card.js'),
    'main-menu': asset('js/partials/main-menu.js'),
    'wishlist-card': asset('js/partials/wishlist-card.js'),
    'add-product-toast': asset('js/partials/add-product-toast.js'),
    'digital-files': asset('js/partials/digital-files.js'),
    checkout: [asset('js/cart.js'), asset('js/thankyou.js')],
    pages: [asset('js/loyalty.js'), asset('js/brands.js')],
    product: [asset('js/product.js'), asset('js/products.js')],
    order: asset('js/order.js'),
    testimonials: asset('js/testimonials.js'),
  },
  output: {
    path: publicDir(),
    clean: isProduction,
    chunkFilename: '[name].[contenthash].js',
  },
  stats: { modules: false, assetsSort: 'size', assetsSpace: 50 },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: [/(node_modules)/, asset('js/twilight.js')],
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
            plugins: [['@babel/plugin-transform-runtime', { regenerator: true }]],
          },
        },
      },
      {
        test: /\.(s(a|c)ss)$/,
        use: [
          MiniCssExtractPlugin.loader,
          { loader: 'css-loader', options: { url: false } },
          'postcss-loader',
          'sass-loader',
        ],
      },
    ],
  },
  plugins: [
    new ThemeWatcher(),
    new MiniCssExtractPlugin(),
    new CopyPlugin({
      patterns: [
        { from: asset('images'), to: publicDir('images') },
        { from: dev(), to: publicDir('dev'), noErrorOnMissing: true },
      ],
    }),
  ],
  optimization: {
    minimizer: ['...', new CssMinimizerPlugin()],
  },
};
