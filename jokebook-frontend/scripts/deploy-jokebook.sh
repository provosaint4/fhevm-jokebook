#!/usr/bin/env bash

# FHEVM JokeBook Deployment Script
# This script helps deploy and run the JokeBook DApp locally

set -e

echo "🎭 FHEVM JokeBook Deployment Script"
echo "=================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [[ ! -f "package.json" ]] || [[ ! -d "src" ]]; then
    print_error "Please run this script from the jokebook-frontend directory"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [[ $NODE_VERSION -lt 18 ]]; then
    print_error "Node.js version 18 or higher is required. Current version: $(node --version)"
    exit 1
fi

print_status "Node.js version check passed ✓"

# Install dependencies
print_status "Installing dependencies..."
npm install
print_success "Dependencies installed ✓"

# Check if Hardhat node is running
print_status "Checking Hardhat node..."
if ! curl -s http://localhost:8545 > /dev/null 2>&1; then
    print_warning "Hardhat node is not running on localhost:8545"
    print_status "Starting Hardhat node in background..."

    # Go to hardhat template directory
    if [[ -d "../fhevm-hardhat-template" ]]; then
        cd ../fhevm-hardhat-template

        # Install hardhat dependencies if needed
        if [[ ! -d "node_modules" ]]; then
            print_status "Installing Hardhat dependencies..."
            npm install
        fi

        # Start Hardhat node in background
        npx hardhat node > /dev/null 2>&1 &
        HARDHAT_PID=$!

        print_status "Waiting for Hardhat node to start..."
        sleep 5

        # Check if it's running
        if curl -s http://localhost:8545 > /dev/null 2>&1; then
            print_success "Hardhat node started successfully ✓"
        else
            print_error "Failed to start Hardhat node"
            kill $HARDHAT_PID 2>/dev/null || true
            exit 1
        fi

        # Deploy contracts
        print_status "Deploying JokeBook contract..."
        npx hardhat deploy --network localhost
        print_success "Contract deployed ✓"

        cd ../jokebook-frontend
    else
        print_error "fhevm-hardhat-template directory not found"
        print_status "Please ensure you're in the correct project structure"
        exit 1
    fi
else
    print_success "Hardhat node is already running ✓"
fi

# Generate ABIs
print_status "Generating contract ABIs..."
npm run genabi
print_success "ABIs generated ✓"

# Start the development server
print_status "Starting development server..."
print_success "🎉 JokeBook DApp is ready!"
print_status "Open http://localhost:3000 in your browser"
print_status "Make sure MetaMask is connected to localhost:8545"
echo ""
print_status "Happy joking! 🎭"

npm run dev:mock