import { motion } from "framer-motion";
import { Plus, Send, AlertCircle } from "lucide-react";
import { useState } from "react";

interface AddJokeFormProps {
  onSubmit: (content: string) => Promise<void>;
  isSubmitting?: boolean;
}

export function AddJokeForm({ onSubmit, isSubmitting = false }: AddJokeFormProps) {
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    try {
      await onSubmit(content.trim());
      setContent("");
      setIsExpanded(false);
    } catch (error) {
      console.error("Failed to submit joke:", error);
    }
  };

  const maxLength = 500;
  const remainingChars = maxLength - content.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg border border-blue-200 dark:border-gray-700"
    >
      {!isExpanded ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsExpanded(true)}
          className="w-full flex items-center justify-center gap-3 py-4 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span className="font-semibold">Share a Joke</span>
        </motion.button>
      ) : (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div>
            <label htmlFor="joke-content" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              What&apos;s your joke?
            </label>
            <textarea
              id="joke-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter your hilarious joke here&hellip;"
              maxLength={maxLength}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-200"
              rows={4}
              required
            />
            <div className="flex justify-between items-center mt-2 text-sm">
              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                <AlertCircle className="w-4 h-4" />
                <span>Keep it clean and fun!</span>
              </div>
              <span className={`text-sm ${remainingChars < 50 ? 'text-orange-500' : 'text-gray-500 dark:text-gray-400'}`}>
                {remainingChars} characters left
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={!content.trim() || isSubmitting || content.length > maxLength}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold rounded-xl transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>{isSubmitting ? 'Submitting...' : 'Share Joke'}</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => {
                setIsExpanded(false);
                setContent("");
              }}
              className="px-4 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 font-medium rounded-xl transition-colors"
            >
              Cancel
            </motion.button>
          </div>
        </motion.form>
      )}
    </motion.div>
  );
}
