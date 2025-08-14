const http = require('http');
const os = require('os');

console.log('========================================');
console.log('   Clara AI Connection Test Helper');
console.log('========================================');
console.log();

// Get local IP addresses
const interfaces = os.networkInterfaces();
const localIPs = [];

Object.keys(interfaces).forEach((name) => {
  interfaces[name].forEach((interface) => {
    if (interface.family === 'IPv4' && !interface.internal) {
      localIPs.push(interface.address);
    }
  });
});

console.log('Your local IP addresses:');
localIPs.forEach(ip => {
  console.log(`  - ${ip}`);
});
console.log();

// Test server connection
function testServer(ip, port = 3000) {
  return new Promise((resolve) => {
    const req = http.get(`http://${ip}:${port}/api/health`, (res) => {
      if (res.statusCode === 200) {
        resolve({ success: true, ip, port });
      } else {
        resolve({ success: false, ip, port, error: `Status: ${res.statusCode}` });
      }
    });
    
    req.on('error', (err) => {
      resolve({ success: false, ip, port, error: err.message });
    });
    
    req.setTimeout(3000, () => {
      req.destroy();
      resolve({ success: false, ip, port, error: 'Timeout' });
    });
  });
}

console.log('Testing server connections...');
console.log();

Promise.all(localIPs.map(ip => testServer(ip)))
  .then(results => {
    let foundServer = false;
    
    results.forEach(result => {
      if (result.success) {
        console.log(`✓ Server running on http://${result.ip}:${result.port}`);
        console.log(`  - Staff Interface: http://${result.ip}:${result.port}/staff`);
        console.log(`  - Client Interface: http://${result.ip}:${result.port}`);
        foundServer = true;
      } else {
        console.log(`✗ No server on http://${result.ip}:${result.port} (${result.error})`);
      }
    });
    
    console.log();
    if (foundServer) {
      console.log('🎉 Server is accessible from other devices!');
      console.log('You can now test cross-device video calls.');
    } else {
      console.log('❌ Server not found. Make sure to:');
      console.log('   1. Start the server: npm start');
      console.log('   2. Check if port 3000 is available');
      console.log('   3. Check firewall settings');
    }
  })
  .catch(err => {
    console.error('Error testing connections:', err.message);
  });
