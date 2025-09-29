"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import { AddJokeForm } from "./AddJokeForm";
import { Leaderboard } from "./Leaderboard";
import { useJokeBook } from "@/hooks/useJokeBook";
import { useFhevm } from "@/fhevm/useFhevm";
import { MetaMaskEthersSignerProvider, useMetaMaskEthersSigner } from "@/hooks/metamask/useMetaMaskEthersSigner";
import { ErrorNotDeployed } from "./ErrorNotDeployed";

function JokeBookInner() {
  const {
    provider,
    chainId,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner,
    isConnected,
    connect,
    error: metamaskError
  } = useMetaMaskEthersSigner();

  const { instance, status } = useFhevm({
    provider: provider,
    chainId: chainId,
    enabled: isConnected,
    initialMockChains: { 31337: "http://localhost:8545" }
  });

  const {
    jokes,
    isLoading,
    isAddingJoke,
    isLiking,
    error,
    addJoke,
    likeJoke,
    refreshJokes,
    isDeployed
  } = useJokeBook({
    instance,
    chainId,
    ethersSigner,
    ethersReadonlyProvider,
    sameChain,
    sameSigner
  });

  const [activeTab, setActiveTab] = useState<'feed' | 'leaderboard'>('feed');

  const handleAddJoke = useCallback(async (content: string) => {
    await addJoke(content);
    // Refresh jokes after adding
    setTimeout(refreshJokes, 2000);
  }, [addJoke, refreshJokes]);

  const handleLike = useCallback(async (jokeId: number) => {
    await likeJoke(jokeId);
    // Refresh jokes after liking
    setTimeout(refreshJokes, 2000);
  }, [likeJoke, refreshJokes]);

  // Auto refresh jokes every 30 seconds
  useEffect(() => {
    const interval = setInterval(refreshJokes, 30000);
    return () => clearInterval(interval);
  }, [refreshJokes]);

  // Check wallet connection first
  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto p-8"
        >
          <div className="text-8xl mb-6">🔐</div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Connect Your Wallet
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Connect your MetaMask wallet to start sharing and enjoying encrypted jokes on FHEVM!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={connect}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200"
          >
            🦊 Connect MetaMask
          </motion.button>
          {metamaskError && (
            <p className="text-red-500 mt-4 text-sm">{metamaskError.message}</p>
          )}
        </motion.div>
      </div>
    );
  }

  if (!isDeployed) {
    return <ErrorNotDeployed />;
  }

  if (status === 'error') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            FHEVM Connection Failed
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please check your Hardhat node and try again.
          </p>
        </div>
      </div>
    );
  }

  if (status !== 'ready') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-6xl"
        >
          🔐
        </motion.div>
        <div className="ml-4">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Initializing FHEVM...
          </h2>
          <p className="text-gray-600 dark:text-gray-400">Setting up encrypted operations</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50"
      >
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="text-center">
            <motion.h1
              initial={{ scale: 0.5 }}
              animate={{ scale: 1 }}
              className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2"
            >
              😂 FHE Joke Book
            </motion.h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Share jokes with fully homomorphic encryption
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center mt-6">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-1 flex">
              {[
                { id: 'feed', label: 'Recent Jokes', emoji: '📰' },
                { id: 'leaderboard', label: 'Leaderboard', emoji: '🏆' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'feed' | 'leaderboard')}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-md'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                >
                  <span className="mr-2">{tab.emoji}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
          >
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </motion.div>
        )}

        {/* Add Joke Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <AddJokeForm onSubmit={handleAddJoke} isSubmitting={isAddingJoke} />
        </motion.div>

        {/* Content Tabs */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'feed' ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Recent Jokes
                </h2>
                <button
                  onClick={refreshJokes}
                  disabled={isLoading}
                  className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors disabled:opacity-50"
                >
                  {isLoading ? 'Refreshing...' : '🔄 Refresh'}
                </button>
              </div>

              {jokes.length === 0 && !isLoading ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-6xl mb-4">😴</div>
                  <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
                    No jokes yet!
                  </h3>
                  <p className="text-gray-500 dark:text-gray-500">
                    Be the first to share a joke above.
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {jokes.slice().reverse().map((joke) => (
                    <motion.div
                      key={joke.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <span>#{joke.id}</span>
                            <span>•</span>
                            <span>{new Date(joke.createdAt * 1000).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <p className="text-gray-800 dark:text-gray-200 mb-4 text-lg">
                          {joke.content}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              By {joke.author.slice(0, 6)}...{joke.author.slice(-4)}
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {typeof joke.likes === 'number' ? `${joke.likes} likes` : 'Encrypted'}
                            </span>
                          </div>
                          {joke.hasLiked !== undefined && (
                            <button
                              onClick={() => handleLike(joke.id)}
                              disabled={isLiking || joke.hasLiked}
                              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                                joke.hasLiked
                                  ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 cursor-not-allowed'
                                  : 'bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600 dark:bg-gray-700 dark:hover:bg-red-900/20 dark:text-gray-300 dark:hover:text-red-400'
                              } ${isLiking ? 'animate-pulse' : ''}`}
                            >
                              {isLiking ? 'Liking...' : joke.hasLiked ? '❤️ Liked' : '🤍 Like'}
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Leaderboard
              jokes={jokes}
              onLike={handleLike}
              isLoading={isLoading}
            />
          )}
        </motion.div>
      </main>
    </div>
  );
}

export function JokeBook() {
  return (
    <MetaMaskEthersSignerProvider initialMockChains={{ 31337: "http://localhost:8545" }}>
      <JokeBookInner />
    </MetaMaskEthersSignerProvider>
  );
}
