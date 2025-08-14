function printInvertedPyramid(rows, style = 'compact') {
	rows = Number(rows);
	if (!Number.isInteger(rows) || rows <= 0) {
		console.error('Invalid number of rows. Please enter a positive integer.');
		process.exit(1);
	}

	if (style === 'compact') {
		for (let i = rows; i >= 1; i--) {
			const stars = '*'.repeat(2 * i - 1);
			const spaces = ' '.repeat(rows - i);
			console.log(spaces + stars);
		}
	} else {
		const topWidth = 2 * (2 * rows - 1) - 1
		for (let i = rows; i >= 1; i--) {
			const starCount = 2 * i - 1;
			const line = Array(starCount).fill('*').join(' '); 
			const lineWidth = 2 * starCount - 1;
			const leftPad = Math.floor((topWidth - lineWidth) / 2);
			console.log(' '.repeat(leftPad) + line);
		}
	}
}

if (process.argv[2]) {
	printInvertedPyramid(process.argv[2], process.argv[3] || 'compact');
} else {
	const readline = require('readline');
	const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
	rl.question('Enter number of rows: ', answer => {
		rl.question("Style (compact/spaced) [compact]: ", style => {
			printInvertedPyramid(answer, style.trim() || 'compact');
			rl.close();
		});
		rl.close();
	});
}

