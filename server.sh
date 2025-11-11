#!/bin/bash

# Simple HTTP Server for Local Testing
# This script starts a simple HTTP server to test the website locally

PORT=${1:-8000}

echo "Starting local server on http://localhost:$PORT"
echo "Press Ctrl+C to stop the server"
echo ""

# Check if python3 is available
if command -v python3 &> /dev/null; then
    python3 -m http.server $PORT
# Check if python is available
elif command -v python &> /dev/null; then
    python -m SimpleHTTPServer $PORT
# Check if php is available
elif command -v php &> /dev/null; then
    php -S localhost:$PORT
else
    echo "Error: No suitable server found."
    echo "Please install Python or PHP to run this script."
    exit 1
fi
