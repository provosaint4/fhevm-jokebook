import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";
import { JokeCard } from "./JokeCard";

interface Joke {
  id: number;
  content: string;
  author: string;
  likes: number | string;
  createdAt: number;
  hasLiked?: boolean;
}

interface LeaderboardProps {
  jokes: Joke[];
  onLike?: (jokeId: number) => void;
  isLoading?: boolean;
}

export function Leaderboard({ jokes, onLike, isLoading = false }: LeaderboardProps) {
  // Sort jokes by likes (handle both encrypted and decrypted values)
  const sortedJokes = [...jokes].sort((a, b) => {
    const likesA = typeof a.likes === 'number' ? a.likes : 0;
    const likesB = typeof b.likes === 'number' ? b.likes : 0;
    return likesB - likesA;
  });

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 2:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-lg font-bold text-gray-600 dark:text-gray-400">#{index + 1}</span>;
    }
  };

  const getRankStyle = (index: number) => {
    switch (index) {
      case 0:
        return "ring-2 ring-yellow-500/50 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20";
      case 1:
        return "ring-2 ring-gray-400/50 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/20 dark:to-gray-700/20";
      case 2:
        return "ring-2 ring-amber-600/50 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20";
      default:
        return "bg-white dark:bg-gray-800";
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-6 animate-pulse"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-6 h-6 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (sortedJokes.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <Trophy className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
          No jokes yet!
        </h3>
        <p className="text-gray-500 dark:text-gray-500">
          Be the first to share a joke and claim the top spot.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          🏆 Joke Leaderboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          The funniest jokes rise to the top!
        </p>
      </motion.div>

      {/* Podium for top 3 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {sortedJokes.slice(0, 3).map((joke, index) => (
          <motion.div
            key={joke.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative p-4 rounded-2xl ${getRankStyle(index)}`}
          >
            <div className="flex items-center justify-center mb-2">
              {getRankIcon(index)}
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-3">
                &ldquo;{joke.content}&rdquo;
              </p>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {typeof joke.likes === 'number' ? `${joke.likes} likes` : 'Encrypted'}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full list */}
      <div className="space-y-4">
        {sortedJokes.map((joke, index) => (
          <motion.div
            key={joke.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="relative"
          >
            {/* Rank indicator */}
            <div className="absolute -left-2 top-6 z-10">
              {getRankIcon(index)}
            </div>

            <div className="ml-8">
              <JokeCard
                id={joke.id}
                content={joke.content}
                author={joke.author}
                likes={joke.likes}
                createdAt={joke.createdAt}
                hasLiked={joke.hasLiked}
                onLike={onLike ? () => onLike(joke.id) : undefined}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
