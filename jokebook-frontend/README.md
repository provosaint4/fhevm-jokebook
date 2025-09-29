# FHEVM Joke Book 🃏

A fully homomorphic encrypted joke sharing DApp built with FHEVM, where joke ratings remain private until decrypted!

## ✨ Features

- **Encrypted Voting**: Like counts are stored encrypted on-chain
- **Anonymous Sharing**: Share jokes without revealing your identity
- **Decentralized Rankings**: Leaderboard based on decrypted vote counts
- **Modern UI**: Beautiful, responsive design with animations
- **FHEVM Integration**: Full homomorphic encryption for privacy-preserving operations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MetaMask browser extension
- Hardhat development environment

### 1. Start Hardhat Node

```bash
cd fhevm-hardhat-template
npm install
npx hardhat node
```

### 2. Deploy Contracts

In a new terminal:

```bash
cd fhevm-hardhat-template
npx hardhat deploy --network localhost
```

### 3. Start Frontend

In a new terminal:

```bash
cd jokebook-frontend
npm install
npm run dev:mock
```

### 4. Connect & Enjoy!

1. Open http://localhost:3000
2. Connect your MetaMask wallet
3. Switch to Localhost network (chain ID: 31337)
4. Start sharing jokes! 🎭

## 📁 Project Structure

```
jokebook-frontend/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── JokeBook.tsx       # Main app component
│   ├── JokeCard.tsx       # Individual joke display
│   ├── AddJokeForm.tsx    # Joke submission form
│   └── Leaderboard.tsx    # Rankings display
├── hooks/                 # Custom React hooks
│   ├── useJokeBook.tsx    # Main business logic
│   └── metamask/          # Wallet integration
├── fhevm/                 # FHEVM SDK integration
└── abi/                   # Contract ABIs and addresses
```

## 🔧 Development

### Available Scripts

```bash
npm run dev:mock      # Start with FHEVM mock (recommended for development)
npm run dev           # Start with real FHEVM relayer
npm run build         # Build for production
npm run start         # Start production server
npm run lint          # Run ESLint
```

### FHEVM Integration

The app uses FHEVM for:
- **Encrypted Storage**: Like counts stored as `euint32`
- **Privacy-Preserving**: Vote tallies computed homomorphically
- **Decryption**: Client-side decryption for leaderboard display

### Contract Architecture

```solidity
contract JokeBook {
    struct Joke {
        string content;      // Plaintext joke content
        address author;      // Public author address
        euint32 likes;       // Encrypted like count
        uint256 createdAt;   // Public timestamp
    }

    function addJoke(string) external;        // Add new joke
    function likeJoke(uint256) external;      // Like a joke
    function getJoke(uint256) view returns(...); // Get joke data
}
```

## 🎨 UI Features

- **Responsive Design**: Works on desktop and mobile
- **Dark Mode**: Automatic theme detection
- **Animations**: Smooth transitions with Framer Motion
- **Modern Icons**: Lucide React icon library
- **Gradient Backgrounds**: Beautiful visual design

## 🔐 Privacy & Security

- **Homomorphic Encryption**: Votes computed without decryption
- **Zero-Knowledge**: No private data revealed during computation
- **Decentralized**: No central authority controlling the data
- **Non-repudiation**: All actions recorded on-chain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with `npm run dev:mock`
5. Submit a pull request

## 📄 License

This project is licensed under the BSD-3-Clause-Clear license.

## 🙏 Acknowledgments

- [Zama](https://www.zama.ai/) for FHEVM
- [FHEVM Hardhat Template](https://github.com/zama-ai/fhevm-hardhat-template)
- [FHEVM React Template](https://github.com/zama-ai/fhevm-react-template)

---

Made with ❤️ and fully homomorphic encryption