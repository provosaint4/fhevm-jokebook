# 🚀 FHEVM JokeBook 部署指南

## 📋 部署选项

由于FHEVM JokeBook是一个需要客户端JavaScript、MetaMask钱包集成和区块链交互的DApp，以下是推荐的部署方式：

### 1. 🌐 传统Web服务器部署（推荐）

**适合环境**: Apache, Nginx, Vercel, Netlify等现代托管服务

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

**部署到Vercel**:
```bash
npm i -g vercel
vercel --prod
```

**部署到Netlify**:
```bash
npm run build
# 将 .next 目录部署到Netlify
```

### 2. 🐳 Docker容器部署

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
```

### 3. ☁️ 云服务部署

**AWS Amplify**:
- 连接GitHub仓库
- 自动构建和部署
- 支持自定义域名

**Railway**:
```bash
npm install -g @railway/cli
railway login
railway deploy
```

**Render**:
- 连接GitHub仓库
- 自动部署Next.js应用
- 免费额度足够开发使用

### 4. 📦 静态资源部署（有限制）

虽然我们移除了静态导出配置，但如果你坚持要静态部署：

```bash
# 修改 next.config.ts 添加:
output: 'export'

# 然后构建
npm run build

# 静态文件在 out/ 目录中
```

⚠️ **重要限制**: 静态部署会失去以下功能：
- 服务端渲染 (SSR)
- API路由
- 某些客户端功能

## 🔧 环境配置

### 生产环境变量

创建 `.env.local` 文件：

```bash
# Next.js环境变量
NEXT_PUBLIC_NETWORK=sepolia
NEXT_PUBLIC_CONTRACT_ADDRESS=0x10D8C37de8a841dAEaCe11661d9C8a34f303E9ab

# Hardhat环境变量 (部署时需要)
MNEMONIC="your mnemonic here"
INFURA_API_KEY="your infura key"
ETHERSCAN_API_KEY="your etherscan key"
```

### 网络配置

**MetaMask网络设置**:

**Sepolia测试网**:
- Network Name: Sepolia
- RPC URL: https://rpc.sepolia.org
- Chain ID: 11155111
- Currency Symbol: ETH

**本地开发**:
- Network Name: Localhost 8545
- RPC URL: http://localhost:8545
- Chain ID: 31337
- Currency Symbol: ETH

## 🚀 一键部署脚本

使用项目根目录的部署脚本：

```bash
# 完整部署 (本地开发)
./scripts/deploy-jokebook.sh

# 或者手动步骤:
# 1. 启动Hardhat节点
cd fhevm-hardhat-template && npx hardhat node

# 2. 部署合约
npx hardhat deploy --network localhost

# 3. 启动前端
cd ../jokebook-frontend && npm run dev:mock
```

## 📊 性能优化

### 构建优化

```javascript
// next.config.ts
const nextConfig = {
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  experimental: {
    optimizeCss: true,
  },
}
```

### 静态资源优化

- 图片使用WebP格式
- 启用gzip压缩
- 使用CDN加速

## 🔒 安全配置

### CORS和CSP头

```javascript
// next.config.ts
headers: [
  {
    source: '/(.*)',
    headers: [
      {
        key: 'Cross-Origin-Opener-Policy',
        value: 'same-origin',
      },
      {
        key: 'Cross-Origin-Embedder-Policy',
        value: 'require-corp',
      },
    ],
  },
],
```

### 环境变量安全

- 永远不要提交私钥到代码库
- 使用环境变量管理敏感信息
- 定期轮换API密钥

## 🧪 测试部署

### 本地测试

```bash
# 启动完整环境
npm run dev:mock

# 测试功能:
# 1. MetaMask连接
# 2. 合约交互
# 3. FHEVM加密操作
# 4. UI响应式
```

### 生产环境测试

```bash
# 构建测试
npm run build

# 启动生产服务器
npm run start

# 测试生产环境功能
```

## 📈 监控和维护

### 错误监控

集成错误监控服务：
- Sentry
- LogRocket
- Bugsnag

### 性能监控

- Google Analytics
- Vercel Analytics
- Custom性能指标

### 区块链监控

- 合约事件监听
- Gas费用监控
- 交易成功率统计

## 🎯 部署检查清单

- [ ] 环境变量配置完成
- [ ] 合约已部署到目标网络
- [ ] ABI文件已更新
- [ ] 前端构建成功
- [ ] MetaMask网络配置正确
- [ ] 域名和SSL证书配置
- [ ] 备份和恢复策略
- [ ] 监控和告警设置

## 🚨 故障排除

### 常见问题

**问题**: MetaMask无法连接
**解决**: 检查网络配置和RPC URL

**问题**: 合约调用失败
**解决**: 确认合约地址和ABI正确

**问题**: FHEVM初始化失败
**解决**: 检查网络连接和Relayer服务

**问题**: 页面加载缓慢
**解决**: 启用压缩和CDN加速

---

🎉 **部署完成后，你的FHEVM JokeBook DApp就可以向全世界展示了！**
