#!/bin/bash

echo "========================================"
echo "   Clara AI Cross-Device Setup Helper"
echo "========================================"
echo

echo "Finding your IP address..."
echo

# Try different commands to get IP address
if command -v ip &> /dev/null; then
    ip addr show | grep "inet " | grep -v 127.0.0.1
elif command -v ifconfig &> /dev/null; then
    ifconfig | grep "inet " | grep -v 127.0.0.1
else
    echo "Could not find network interface information"
fi

echo
echo "========================================"
echo "Instructions:"
echo "========================================"
echo "1. Look for your IP address above (usually starts with 192.168.x.x)"
echo "2. Start the server: npm start"
echo "3. On Device 1: http://YOUR_IP:3000/staff"
echo "4. On Device 2: http://YOUR_IP:3000"
echo
echo "Example:"
echo "- If your IP is 192.168.1.100:"
echo "- Device 1: http://192.168.1.100:3000/staff"
echo "- Device 2: http://192.168.1.100:3000"
echo
echo "========================================"
echo "Testing network connectivity..."
echo "========================================"

read -p "Enter your IP address (e.g., 192.168.1.100): " ip

echo
echo "Testing connection to $ip:3000..."

if ping -c 1 "$ip" &> /dev/null; then
    echo "✓ Network connectivity OK"
    echo "✓ You can now start the server with: npm start"
    echo "✓ Access from other devices using: http://$ip:3000"
else
    echo "✗ Network connectivity failed"
    echo "✗ Please check your IP address and network settings"
fi

echo
echo "Press Enter to exit..."
read
