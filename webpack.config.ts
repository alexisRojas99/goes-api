import path from 'path';
import Webpack from 'webpack';
import nodeExernals from 'webpack-node-externals';
import DotENV from 'dotenv-webpack';

module.exports = {
  entry: {
    server: './src/server.ts',
  },
  mode: 'production',
  target: 'node',
  node: {
    __dirname: false,
    __filename: false,
  },
  output: {
    filename: 'server.js',
    path: path.resolve(__dirname, 'dist'),
  },
  externals: [nodeExernals()],
  resolve: {
    extensions: ['.ts', '.js', '.yaml'],
    alias: {
      '@src': path.resolve(__dirname, 'src/'),
      '@bootstrap': path.resolve(__dirname, 'src/bootstrap/'),
      '@constants': path.resolve(__dirname, 'src/constants/'),
      '@docs': path.resolve(__dirname, 'src/docs/'),
      '@helpers': path.resolve(__dirname, 'src/helpers/'),
      '@locales': path.resolve(__dirname, 'src/locales'),
      '@modules': path.resolve(__dirname, 'src/modules/'),
      '@routes': path.resolve(__dirname, 'src/routes/'),
      '@public': path.resolve(__dirname, 'public/'),
      '@test': path.resolve(__dirname, 'test/'),
    },
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  plugins: [
    new Webpack.HotModuleReplacementPlugin(),
    new DotENV({
      path: './.env.production',
    }),
  ],
  optimization: {
    minimize: true,
  },
};
