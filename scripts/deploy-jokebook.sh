#!/usr/bin/env bash

# FHEVM JokeBook 一键部署脚本
# 自动启动Hardhat节点、部署合约、启动前端应用

set -e

echo "🎭 FHEVM JokeBook 一键部署脚本"
echo "================================"

# 检查Node.js版本
NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
if [[ $NODE_VERSION -lt 18 ]]; then
    echo "❌ 需要Node.js 18+，当前版本: $(node --version)"
    exit 1
fi
echo "✅ Node.js版本检查通过"

# 检查项目结构
if [[ ! -d "fhevm-hardhat-template" ]] || [[ ! -d "jokebook-frontend" ]]; then
    echo "❌ 项目结构不完整，请确保在正确的项目根目录"
    exit 1
fi

# 启动Hardhat节点
echo "🔧 启动Hardhat节点..."
cd fhevm-hardhat-template

if [[ ! -d "node_modules" ]]; then
    echo "📦 安装Hardhat依赖..."
    npm install
fi

# 检查节点是否已经在运行
if curl -s http://localhost:8545 > /dev/null 2>&1; then
    echo "✅ Hardhat节点已在运行"
else
    echo "🚀 启动Hardhat节点..."
    npx hardhat node > /dev/null 2>&1 &
    HARDHAT_PID=$!
    echo "⏳ 等待节点启动..."
    sleep 5

    if curl -s http://localhost:8545 > /dev/null 2>&1; then
        echo "✅ Hardhat节点启动成功"
    else
        echo "❌ Hardhat节点启动失败"
        kill $HARDHAT_PID 2>/dev/null || true
        exit 1
    fi
fi

# 部署合约
echo "📋 部署JokeBook合约..."
npx hardhat deploy --network localhost
echo "✅ 合约部署完成"

cd ..

# 启动前端应用
echo "🎨 启动前端应用..."
cd jokebook-frontend

if [[ ! -d "node_modules" ]]; then
    echo "📦 安装前端依赖..."
    npm install
fi

echo "🔄 生成ABI文件..."
npm run genabi

echo ""
echo "🎉 FHEVM JokeBook DApp 已准备就绪！"
echo ""
echo "📱 请在浏览器中打开: http://localhost:3000"
echo "🔗 确保MetaMask连接到 localhost:8545"
echo ""
echo "🎭 享受加密笑话的乐趣吧！"
echo ""

npm run dev:mock
