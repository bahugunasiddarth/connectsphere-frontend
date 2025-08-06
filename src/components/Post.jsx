import { Link } from 'react-router-dom';
import { 
  ClockIcon, 
  UserCircleIcon,
  EllipsisHorizontalIcon,
  HeartIcon,
  ChatBubbleOvalLeftIcon,
  BookmarkIcon,
  ShareIcon,
  HeartIcon as HeartIconSolid,
  BookmarkIcon as BookmarkIconSolid
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconFilled, BookmarkIcon as BookmarkIconFilled } from '@heroicons/react/24/solid';
import { formatDistanceToNow } from 'date-fns';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Post = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [commentCount, setCommentCount] = useState(post.comments || 0);
  const [showOptions, setShowOptions] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const MAX_CONTENT_LENGTH = 300;
  const shouldTruncate = post.content.length > MAX_CONTENT_LENGTH && !isExpanded;

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    // API call to like/unlike would go here
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    // API call to save/unsave would go here
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Check if user data exists
  if (!post.userId) {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6 hover:shadow-md transition-shadow duration-300"
      >
        <div className="p-5">
          <div className="flex items-center mb-4">
            <UserCircleIcon className="h-10 w-10 text-gray-400 mr-3" />
            <div>
              <span className="font-semibold text-gray-800">[Deleted User]</span>
              <div className="flex items-center text-gray-500 text-sm">
                <ClockIcon className="h-4 w-4 mr-1" />
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </div>
            </div>
          </div>
          <p className="text-gray-700 mb-4">{post.content}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-6 hover:shadow-md transition-shadow duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-5">
        {/* Post Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center">
            <Link to={`/profile/${post.userId._id}`} className="flex items-center">
              
            </Link>
            <div className="ml-3">
              <div className="flex items-center">
                <Link 
                  to={`/profile/${post.userId._id}`} 
                  className="font-semibold text-gray-800 hover:text-blue-600 flex items-center"
                >
                  {post.userId.name}
                  {post.userId.isPremium }
                </Link>
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <ClockIcon className="h-4 w-4 mr-1" />
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </div>
            </div>
          </div>
          
          <div className="relative">
            <button 
              onClick={() => setShowOptions(!showOptions)}
              className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
            >
              <EllipsisHorizontalIcon className="h-5 w-5" />
            </button>
            
            <AnimatePresence>
              {showOptions && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200"
                >
                  <div className="py-1">
                    <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Report</button>
                    <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Copy link</button>
                    
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Post Content */}
        <div className="mb-4">
          <p className="text-gray-700">
            {shouldTruncate ? `${post.content.substring(0, MAX_CONTENT_LENGTH)}...` : post.content}
            {post.content.length > MAX_CONTENT_LENGTH && (
              <button 
                onClick={toggleExpand}
                className="text-blue-600 hover:text-blue-800 ml-1 font-medium"
              >
                {isExpanded ? 'Show less' : 'Read more'}
              </button>
            )}
          </p>
        </div>

        {/* Post Image (if exists) */}
        {post.image && (
          <div className="mb-4 rounded-lg overflow-hidden">
            <img 
              src={post.image} 
              alt="Post content" 
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        )}

        {/* Post Stats */}
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <div className="flex items-center mr-4">
            <HeartIconFilled className="h-4 w-4 text-red-500 mr-1" />
            <span>{likeCount} likes</span>
          </div>
          <div className="flex items-center">
            <ChatBubbleOvalLeftIcon className="h-4 w-4 mr-1" />
            <span>{commentCount} comments</span>
          </div>
        </div>

        {/* Post Actions */}
        <div className="flex justify-between border-t border-b border-gray-100 py-2">
          <button 
            onClick={handleLike}
            className={`flex items-center justify-center flex-1 py-2 rounded-lg ${isLiked ? 'text-red-500' : 'text-gray-500'} hover:bg-gray-50 transition-colors`}
          >
            {isLiked ? (
              <HeartIconFilled className="h-5 w-5 mr-2" />
            ) : (
              <HeartIcon className="h-5 w-5 mr-2" />
            )}
            Like
          </button>
          
          <button className="flex items-center justify-center flex-1 py-2 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
            <ChatBubbleOvalLeftIcon className="h-5 w-5 mr-2" />
            Comment
          </button>
          
          <button 
            onClick={handleSave}
            className={`flex items-center justify-center flex-1 py-2 rounded-lg ${isSaved ? 'text-blue-500' : 'text-gray-500'} hover:bg-gray-50 transition-colors`}
          >
            {isSaved ? (
              <BookmarkIconFilled className="h-5 w-5 mr-2" />
            ) : (
              <BookmarkIcon className="h-5 w-5 mr-2" />
            )}
            Save
          </button>
          
          <button className="flex items-center justify-center flex-1 py-2 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors">
            <ShareIcon className="h-5 w-5 mr-2" />
            Share
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Post;