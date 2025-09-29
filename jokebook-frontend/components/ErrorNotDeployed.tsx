import { motion } from "framer-motion";
import { AlertTriangle, Terminal } from "lucide-react";

export function ErrorNotDeployed() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-2xl mx-auto p-8"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-8xl mb-6"
        >
          🚫
        </motion.div>

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Contract Not Deployed
        </h1>

        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200">
              Deployment Required
            </h3>
          </div>
          <p className="text-gray-700 dark:text-gray-300 text-left">
            The <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">JokeBook.sol</code> contract
            needs to be deployed on the current network. Please deploy it using Hardhat.
          </p>
        </div>

        <div className="bg-gray-900 text-green-400 rounded-xl p-6 font-mono text-sm">
          <div className="flex items-center gap-2 mb-3">
            <Terminal className="w-4 h-4" />
            <span className="text-gray-400">Terminal Commands:</span>
          </div>
          <div className="text-left space-y-2">
            <div className="text-blue-400"># Navigate to the hardhat template</div>
            <div>cd fhevm-hardhat-template</div>
            <div className="text-blue-400"># Deploy on localhost (recommended)</div>
            <div>npx hardhat deploy --network localhost</div>
            <div className="text-blue-400"># Or deploy on Sepolia testnet</div>
            <div>npx hardhat deploy --network sepolia</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-gray-600 dark:text-gray-400"
        >
          <p>After deployment, refresh this page to continue.</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
