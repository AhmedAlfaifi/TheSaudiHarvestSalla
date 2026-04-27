const { spawn } = require('child_process');

const shell = process.env.ComSpec || 'cmd.exe';
const children = [];

function run(command, label) {
  const child = spawn(shell, ['/d', '/s', '/c', command], {
    stdio: 'inherit',
    windowsHide: false,
    env: process.env,
  });

  child.on('exit', (code, signal) => {
    if (signal) {
      return;
    }

    if (typeof code === 'number' && code !== 0) {
      shutdown(code, `${label} exited with code ${code}`);
    }
  });

  child.on('error', (error) => {
    shutdown(1, `${label} failed to start: ${error.message}`);
  });

  children.push(child);
  return child;
}

let shuttingDown = false;

function shutdown(code = 0, message = '') {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  if (message) {
    console.error(message);
  }

  for (const child of children) {
    if (!child.killed) {
      child.kill('SIGTERM');
    }
  }

  setTimeout(() => process.exit(code), 300);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

run('npm.cmd run dev:assets', 'asset watcher');
run('npm.cmd run serve:local', 'local server');
