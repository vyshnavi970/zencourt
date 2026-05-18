const { exec } = require('child_process');

console.log('Starting localtunnel...');
// Adding --local-host 127.0.0.1 fixes the 503 error caused by IPv6 vs IPv4 resolution!
const tunnel = exec('npx localtunnel --port 5000 --local-host 127.0.0.1 --subdomain zencourt-hsr-final');

tunnel.stdout.on('data', (data) => {
  console.log(`[localtunnel] ${data}`);
});

tunnel.stderr.on('data', (data) => {
  console.error(`[localtunnel error] ${data}`);
});

tunnel.on('close', (code) => {
  console.log(`[localtunnel] exited with code ${code}`);
});
