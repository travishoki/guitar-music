import webpack from 'webpack';
import { fileURLToPath } from 'url';
import path from 'path';
import CopyPlugin from 'copy-webpack-plugin';
import HtmlWebpackPlugin from 'html-webpack-plugin';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default {
	mode: 'development',
	devtool: 'cheap-module-source-map',
	entry: [
		'eventsource-polyfill', // necessary for hot reloading with IE
		'webpack-hot-middleware/client?reload=true', //note that it reloads the page if hot module reloading fails.
		'./src/index',
	],
	target: 'web',
	output: {
		path: __dirname + '/dist', // Note: Physical files are only output by the production build task `npm run build`.
		publicPath: '/',
		filename: 'bundle.js',
	},
	devServer: {
		contentBase: './src',
	},
	plugins: [
		new webpack.HotModuleReplacementPlugin(),
		new webpack.NoEmitOnErrorsPlugin(),
		new HtmlWebpackPlugin({
			template: '/src/index.html',
			favicon: './src/images/favicon.png',
		}),
		// Serve static files (e.g. the Open Graph image) from the root, mirroring
		// the production build so /guitar-og.jpg resolves in dev too.
		new CopyPlugin({
			patterns: [{ from: 'public', to: '.' }],
		}),
	],
	resolve: {
		extensions: ['.tsx', '.ts', '.js'],
		alias: {
			'~svg': path.resolve(__dirname, 'src/svg'),
		},
	},
	module: {
		rules: [
			{
				test: /\.js$/,
				include: path.join(__dirname, 'src'),
				use: ['babel-loader'],
			},
			{
				test: /(\.less)$/,
				use: ['style-loader', 'css-loader', 'less-loader'],
			},
			{ test: /\.eot(\?v=\d+\.\d+\.\d+)?$/, loader: 'file' },
			{
				test: /\.(woff|woff2)$/,
				use: [
					{
						loader: 'url-loader',
						options: {
							limit: 5000,
							prefix: 'font/',
						},
					},
				],
			},
			{
				test: /\.ttf(\?v=\d+\.\d+\.\d+)?$/,
				use: [
					{
						loader: 'url-loader',
						options: {
							limit: 10000,
							mimetype: 'application/octet-stream',
						},
					},
				],
			},
			{
				test: /\.svg(\?v=\d+\.\d+\.\d+)?$/,
				use: [
					{
						loader: 'url-loader',
						options: {
							limit: 10000,
							mimetype: 'image/svg+xml',
						},
					},
				],
			},
			{
				test: /\.(jpg|png)$/,
				type: 'asset/resource',
				// Match prod: emit images into an images/ subfolder.
				generator: { filename: 'images/[hash][ext]' },
			},
			{
				test: /\.m?js/,
				type: 'javascript/auto',
			},
			{
				test: /\.m?js/,
				resolve: {
					fullySpecified: false,
				},
			},
			{
				test: /\.tsx?$/,
				use: 'ts-loader',
				exclude: /node_modules/,
			},
		],
	},
};
