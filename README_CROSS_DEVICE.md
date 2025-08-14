# Quick Cross-Device Video Call Setup

## 🚀 Quick Start

1. **Find your IP address**:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. **Start the server**:
   ```bash
   cd Clara-3.0
   npm start
   ```

3. **Access from different devices**:
   - **Device 1 (Staff)**: `http://192.168.1.4:3000/staff`
   - **Device 2 (Client)**: `http://192.168.1.8:3000`

## 📋 Setup Scripts

### Windows:
```bash
# Run the setup helper
setup-cross-device.bat
```

### Mac/Linux:
```bash
# Make executable and run
chmod +x setup-cross-device.sh
./setup-cross-device.sh
```

### Test Connection:
```bash
# Test if server is accessible
node test-connection.js
```

## 🔧 Troubleshooting

### Can't connect from other devices?
1. **Check firewall**: Allow port 3000
2. **Check IP address**: Use correct local IP
3. **Check network**: Both devices on same WiFi
4. **Test connection**: Run `node test-connection.js`

### Video call not working?
1. **Allow camera/microphone** in browser
2. **Use HTTPS** if required (use ngrok)
3. **Check browser compatibility** (Chrome/Edge/Firefox)

## 🌐 For Different Networks

Use **ngrok** for internet access:
```bash
npm install -g ngrok
ngrok http 3000
```

Then use the ngrok URL on both devices.

## 📞 Test Video Call

1. **Device 1**: Login to staff interface
2. **Device 2**: Start client conversation
3. **Request video call** from client
4. **Accept call** on staff interface
5. **Video call established** between devices

## 🔑 Demo Credentials

- **Email**: `staff@demo.com`
- **Password**: `demo123`

## 📖 Full Guide

See `CROSS_DEVICE_SETUP.md` for detailed instructions.
