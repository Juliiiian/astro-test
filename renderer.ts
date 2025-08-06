import express from 'express';
import ejs from 'ejs';
import fs from 'fs/promises';
import path from 'path';

const app = express();

app.get(/.*/, async (req, res, next) => {
	const slicedPath = req.path.slice(1);
	let filePath: string;

	if (req.path === '/') {
		filePath = path.resolve(__dirname, 'dist', 'index.html');
	} else if (slicedPath.includes('.')) {
		filePath = path.resolve(__dirname, 'dist', slicedPath);
	} else {
		filePath = path.resolve(__dirname, 'dist', slicedPath, 'index.html');
	}
	const fileContent = await fs.readFile(filePath, 'utf-8');
	const result = await ejs.renderFile(
		filePath,
		{
			customer: {
				email: 'example@example.gg',
				team: ['Teammate 1', 'Teammate 2', 'Teammate 3', 'Teammate 4'],
			},
		},
		{
			openDelimiter: '$',
			closeDelimiter: '$',
			async: true,
		}
	);
	res.setHeader('Content-Type', filePath.endsWith('.html') ? 'text/html' : filePath.endsWith('.js') ? 'application/javascript' : 'text/plain');
	res.send(result);
});

app.listen(3000, () => {
	console.log('Server is running on http://localhost:3000');
});
