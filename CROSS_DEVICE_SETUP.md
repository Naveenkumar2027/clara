# Cross-Device Video Call Setup Guide

This guide will help you establish video calls between the staff interface on one device and the client interface on another device.

## Prerequisites

- Both devices must be on the same WiFi/LAN network
- Windows Firewall must allow connections on port 3000
- Antivirus software should not block local connections

## Step 1: Find Your Computer's IP Address

### Windows:
```bash
ipconfig
```
Look for "IPv4 Address" under your WiFi adapter (usually starts with 192.168.x.x or 10.0.x.x)

### Mac/Linux:
```bash
ifconfig
# or
ip addr
```
Look for "inet" followed by your local IP address

## Step 2: Configure Firewall (Windows)

1. Open Windows Defender Firewall
2. Click "Allow an app or feature through Windows Defender Firewall"
3. Click "Change settings"
4. Click "Allow another app"
5. Browse to your Node.js installation (usually `C:\Program Files\nodejs\node.exe`)
6. Make sure both "Private" and "Public" are checked
7. Click "OK"

## Step 3: Start the Server

```bash
cd Clara-3.0
npm start
```

You should see output like:
```
🚀 Clara AI Reception System running on port 3000
🌐 Cross-Device Access:
   To access from other devices on the same network:
   - Find your computer's IP address using 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)
   - Use: http://YOUR_IP_ADDRESS:3000
   - Example: http://192.168.1.100:3000
   - Staff Interface: http://YOUR_IP_ADDRESS:3000/staff
```

## Step 4: Access from Different Devices

### Device 1 (Server Computer):
- Staff Interface: `http://YOUR_IP:3000/staff`
- Client Interface: `http://YOUR_IP:3000`

### Device 2 (Other Device):
- Staff Interface: `http://YOUR_IP:3000/staff`
- Client Interface: `http://YOUR_IP:3000`

Replace `YOUR_IP` with your actual IP address (e.g., `192.168.1.100`)

## Step 5: Test the Video Call

1. **On Device 1 (Server Computer)**:
   - Open staff interface: `http://YOUR_IP:3000/staff`
   - Login with staff credentials (e.g., `staff@demo.com` / `demo123`)
   - You should see the staff dashboard

2. **On Device 2 (Other Device)**:
   - Open client interface: `http://YOUR_IP:3000`
   - Click the microphone button to start conversation
   - Fill in your name and email
   - Start chatting with Clara

3. **Establish Video Call**:
   - On Device 2, ask Clara for a video call or mention you need to speak with staff
   - On Device 1, you should see a new call request in the call queue
   - Click "Accept Call" on Device 1
   - Video call should establish between the two devices

## Troubleshooting

### Devices Can't Connect:
1. **Check IP Address**: Make sure you're using the correct IP address
2. **Check Firewall**: Ensure port 3000 is allowed through Windows Firewall
3. **Check Antivirus**: Temporarily disable antivirus to test
4. **Check Network**: Ensure both devices are on the same WiFi network

### Video Call Issues:
1. **Camera Permissions**: Allow camera access in browser
2. **Microphone Permissions**: Allow microphone access in browser
3. **Browser Compatibility**: Use Chrome, Edge, or Firefox
4. **HTTPS Required**: Some browsers require HTTPS for camera access

### For Different Networks (Internet Access):

If devices are on different networks, use **ngrok**:

```bash
# Install ngrok
npm install -g ngrok

# Start your server
cd Clara-3.0
npm start

# In another terminal, expose port 3000
ngrok http 3000
```

Then use the ngrok URL (e.g., `https://abc123.ngrok.io`) on both devices.

## Example Setup

**Device 1 (Server Computer - 192.168.1.100)**:
- Staff Interface: `http://192.168.1.100:3000/staff`
- Login with: `staff@demo.com` / `demo123`

**Device 2 (Phone/Laptop)**:
- Client Interface: `http://192.168.1.100:3000`
- Start conversation and request video call

## Staff Login Credentials

For testing, you can use these demo credentials:
- Email: `staff@demo.com`
- Password: `demo123`

Or register a new staff account at: `http://YOUR_IP:3000/register`

## Security Notes

- This setup is for local development/testing only
- For production use, implement proper security measures
- Consider using HTTPS for production deployments
- Implement proper authentication and authorization

## Support

If you encounter issues:
1. Check the browser console for errors
2. Check the server console for error messages
3. Ensure all prerequisites are met
4. Try accessing the health check endpoint: `http://YOUR_IP:3000/api/health`
