// module.exports = config => {
//   require('react-app-rewire-postcss')(config, {
//      plugins: loader => [
//       require('postcss-rtl')()
//     ]
//   });

//   return config;
// };


const path = require("path");

module.exports = function override(config, env) {
  // PostCSS Configuration (जो पहले से था)
  require('react-app-rewire-postcss')(config, {
    plugins: loader => [
      require('postcss-rtl')()
    ]
  });

  // Babel Loader fix: ताकि ?? और ?. जैसे सिंबल प्रोजेक्ट में एरर न दें
  config.module.rules.push({
    test: /\.(js|mjs|jsx|ts|tsx)$/,
    include: [
      path.resolve(__dirname, "node_modules/apexcharts"),
    ],
    use: {
      loader: require.resolve('babel-loader'),
      options: {
        presets: [
          [
            require.resolve('babel-preset-react-app'),
            {
              helpers: true,
            },
          ],
        ],
      },
    },
  });

  return config;
};