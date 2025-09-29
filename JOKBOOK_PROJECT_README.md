# 🎭 FHEVM Joke Book - 链上笑话本 DApp

基于FHEVM（全同态加密虚拟机）构建的去中心化笑话分享应用，采用加密投票机制实现隐私保护的排行榜功能。

## 🌟 项目特色

- **🔐 全同态加密**: 点赞数以加密形式存储，实现隐私保护的投票统计
- **🏆 实时排行榜**: 基于解密后的投票数据生成笑话排行榜
- **🎨 现代化UI**: 美观的响应式设计，支持深色模式
- **⚡ 流畅体验**: Framer Motion动画，优秀的用户交互体验
- **🔗 区块链集成**: 完整的FHEVM智能合约与前端交互

## 🏗️ 项目架构

```
zama_joke_chain/
├── fhevm-hardhat-template/     # FHEVM智能合约开发环境
│   ├── contracts/
│   │   └── JokeBook.sol       # 笑话本智能合约
│   ├── deploy/
│   │   └── deployJokeBook.ts  # 合约部署脚本
│   └── test/                  # 合约测试
│
├── jokebook-frontend/          # React前端应用
│   ├── components/             # UI组件
│   │   ├── JokeBook.tsx       # 主应用组件
│   │   ├── JokeCard.tsx       # 笑话卡片
│   │   ├── AddJokeForm.tsx    # 发布笑话表单
│   │   └── Leaderboard.tsx    # 排行榜组件
│   ├── hooks/
│   │   └── useJokeBook.tsx    # 业务逻辑Hook
│   ├── fhevm/                 # FHEVM集成
│   └── abi/                   # 合约ABI
│
└── scripts/                    # 项目脚本
    └── deploy-jokebook.sh      # 一键部署脚本
```

## 🚀 快速开始

### 环境要求

- Node.js 18+
- MetaMask浏览器扩展
- Hardhat开发环境

### 一键部署（推荐）

```bash
# 克隆项目
git clone <repository-url>
cd zama_joke_chain

# 运行一键部署脚本
chmod +x scripts/deploy-jokebook.sh
./scripts/deploy-jokebook.sh
```

### 手动部署

```bash
# 1. 启动Hardhat节点
cd fhevm-hardhat-template
npm install
npx hardhat node

# 2. 部署合约（新终端）
cd fhevm-hardhat-template
npx hardhat deploy --network localhost

# 3. 启动前端应用（新终端）
cd jokebook-frontend
npm install
npm run genabi
npm run dev:mock
```

### 使用指南

1. **连接钱包**: 打开 http://localhost:3000，连接MetaMask到localhost:8545
2. **发布笑话**: 在表单中输入笑话内容并发布
3. **点赞投票**: 点击笑话卡片上的点赞按钮
4. **查看排行榜**: 切换到"Leaderboard"标签页查看热门笑话

## 🔧 技术实现

### 智能合约 (JokeBook.sol)

```solidity
contract JokeBook is SepoliaConfig {
    struct Joke {
        string content;      // 笑话内容
        address author;      // 作者地址
        euint32 likes;       // 加密点赞数
        uint256 createdAt;   // 发布时间
    }

    function addJoke(string) external;        // 发布笑话
    function likeJoke(uint256) external;      // 点赞
    function getJoke(uint256) view returns(...); // 获取笑话
}
```

**FHEVM特性使用**:
- `euint32 likes`: 加密存储的点赞计数
- `FHE.add()`: 同态加法运算
- ACL权限控制: `FHE.allow()` 管理解密权限

### 前端架构

- **React 19** + **TypeScript**: 类型安全的前端框架
- **Next.js 15**: 现代化React框架
- **Tailwind CSS**: 实用优先的CSS框架
- **Framer Motion**: 流畅动画效果
- **FHEVM SDK**: 全同态加密前端集成

### 核心Hook (useJokeBook)

```typescript
const {
  jokes,           // 笑话列表
  addJoke,         // 发布笑话
  likeJoke,        // 点赞功能
  refreshJokes,    // 刷新数据
  isDecrypting     // 解密状态
} = useJokeBook({
  instance,        // FHEVM实例
  ethersSigner,    // 钱包签名器
  chainId          // 链ID
});
```

## 🎨 UI设计特色

- **渐变背景**: 现代化的视觉设计
- **卡片式布局**: 清晰的内容组织
- **响应式设计**: 适配桌面和移动设备
- **动画效果**: 流畅的页面过渡和交互
- **深色模式**: 自动主题适配

## 🔐 隐私保护

- **加密存储**: 投票数据以密文形式上链
- **同态计算**: 无需解密即可进行数值运算
- **选择性解密**: 只有授权用户可查看明文数据
- **零知识证明**: 保护用户投票行为的隐私性

## 📊 功能特性

### ✅ 已实现功能

- [x] 笑话发布与展示
- [x] 加密点赞投票
- [x] 实时排行榜
- [x] MetaMask钱包集成
- [x] FHEVM合约交互
- [x] 响应式UI设计
- [x] 动画效果
- [x] 错误处理
- [x] 一键部署脚本

### 🔄 工作流程

1. **用户连接**: MetaMask钱包连接到本地Hardhat网络
2. **FHEVM初始化**: 加载加密密钥和SDK
3. **合约交互**: 通过FHEVM实例进行加密操作
4. **状态同步**: 实时更新UI状态和数据

## 🧪 测试说明

### 本地测试

```bash
# 合约测试
cd fhevm-hardhat-template
npm run test

# 前端测试
cd jokebook-frontend
npm run test
```

### 集成测试

1. 启动Hardhat节点和部署合约
2. 启动前端应用
3. 连接MetaMask
4. 测试完整的用户流程：
   - 发布笑话
   - 点赞功能
   - 排行榜更新
   - 解密显示

## 🚀 部署到测试网

```bash
# 部署到Sepolia测试网
cd fhevm-hardhat-template
npx hardhat deploy --network sepolia

# 更新前端配置
cd jokebook-frontend
# 修改 abi/JokeBookAddresses.ts 中的合约地址
npm run build
npm run start
```

## 🤝 贡献指南

1. Fork项目
2. 创建功能分支: `git checkout -b feature/amazing-feature`
3. 提交更改: `git commit -m 'Add amazing feature'`
4. 推送分支: `git push origin feature/amazing-feature`
5. 提交Pull Request

## 📝 许可证

本项目采用 BSD-3-Clause-Clear 许可证。

## 🙏 致谢

- [Zama](https://www.zama.ai/) - FHEVM技术提供者
- [FHEVM Hardhat Template](https://github.com/zama-ai/fhevm-hardhat-template)
- [FHEVM React Template](https://github.com/zama-ai/fhevm-react-template)

---

**🎭 享受加密笑话的乐趣吧！**
