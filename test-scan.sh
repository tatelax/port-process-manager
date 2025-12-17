#!/bin/bash
# Test script to verify the process scanning works

echo "Testing process scanning logic..."
echo ""
echo "=== Using ss command ==="
ss -tulpn 2>/dev/null | head -20

echo ""
echo "=== Using netstat command ==="
netstat -tulpn 2>/dev/null | head -20

echo ""
echo "=== Checking MinIO process ==="
ps aux | grep minio | grep -v grep

echo ""
echo "=== Checking all listening processes (with sudo) ==="
sudo ss -tulpn 2>/dev/null | grep LISTEN
