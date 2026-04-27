const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const issues = [];

const requiredFiles = [
  '.gitignore',
  'README.md',
  'package.json',
  'twilight.json',
  'webpack.config.js',
  'postcss.config.js',
  path.join('src', 'views', 'layouts', 'master.twig'),
];

const requiredScripts = ['dev', 'build', 'preview:salla', 'lint', 'format'];

function readJson(fileName) {
  return JSON.parse(fs.readFileSync(path.join(root, fileName), 'utf8'));
}

requiredFiles.forEach((file) => {
  if (!fs.existsSync(path.join(root, file))) {
    issues.push(`Missing required file: ${file}`);
  }
});

if (fs.existsSync(path.join(root, 'package.json'))) {
  const pkg = readJson('package.json');

  requiredScripts.forEach((scriptName) => {
    if (!pkg.scripts || !pkg.scripts[scriptName]) {
      issues.push(`Missing npm script: ${scriptName}`);
    }
  });
}

if (fs.existsSync(path.join(root, 'twilight.json'))) {
  const twilight = readJson('twilight.json');

  if (!twilight.name || !twilight.name.ar || !twilight.name.en) {
    issues.push('twilight.json must include Arabic and English names.');
  }

  if (!twilight.repository) {
    issues.push('twilight.json must include a repository URL.');
  }
}

if (!fs.existsSync(path.join(root, 'package-lock.json'))) {
  issues.push('package-lock.json is missing. Run `npm install` before shipping the repo.');
}

if (issues.length) {
  console.error('Theme validation failed:\n');
  issues.forEach((issue) => console.error(`- ${issue}`));
  process.exit(1);
}

console.log('Theme validation passed.');
