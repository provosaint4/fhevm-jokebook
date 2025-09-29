import { motion } from "framer-motion";
import { Heart, User, Clock } from "lucide-react";

interface JokeCardProps {
  id: number;
  content: string;
  author: string;
  likes: number | string;
  createdAt: number;
  hasLiked?: boolean;
  onLike?: () => void;
  isLiking?: boolean;
  isDecrypting?: boolean;
}

export function JokeCard({
  id,
  content,
  author,
  likes,
  createdAt,
  hasLiked = false,
  onLike,
  isLiking = false,
  isDecrypting = false
}: JokeCardProps) {

  const formatAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <User className="w-4 h-4" />
          <span>{formatAddress(author)}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
          <Clock className="w-4 h-4" />
          <span>{formatTime(createdAt)}</span>
        </div>
      </div>

      {/* Joke Content */}
      <div className="mb-4">
        <p className="text-gray-800 dark:text-gray-200 leading-relaxed text-lg">
          {content}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLike}
            disabled={isLiking || hasLiked}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
              hasLiked
                ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 cursor-not-allowed'
                : 'bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600 dark:bg-gray-700 dark:hover:bg-red-900/20 dark:text-gray-300 dark:hover:text-red-400'
            } ${isLiking ? 'animate-pulse' : ''}`}
          >
            <Heart
              className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''} ${isLiking ? 'animate-bounce' : ''}`}
            />
            <span className="text-sm font-semibold">
              {isLiking ? 'Liking...' : hasLiked ? 'Liked' : 'Like'}
            </span>
          </motion.button>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600 dark:text-gray-400">
            {isDecrypting ? (
              <span className="animate-pulse">Decrypting...</span>
            ) : (
              `${likes} likes`
            )}
          </span>
        </div>
      </div>

      {/* Joke ID Badge */}
      <div className="absolute top-4 right-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-semibold px-2 py-1 rounded-full">
        #{id}
      </div>
    </motion.div>
  );
}
