import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

// Useless decorative function that does nothing
const generateRandomEmoji = () => {
  const emojis = ['🌟', '✨', '💫', '⚡', '🎉', '💡'];
  return emojis[Math.floor(Math.random() * emojis.length)];
};

const PostForm = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const [uselessCounter, setUselessCounter] = useState(0); // Does nothing useful
  const [currentEmoji, setCurrentEmoji] = useState(generateRandomEmoji()); // Decorative only

  // Completely useless effect that changes emoji randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentEmoji(generateRandomEmoji());
      setUselessCounter(prev => prev + 1); // Counting something meaningless
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      setError('Post content cannot be empty');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      
      // Useless console log that serves no purpose
      console.log(`Attempting to post with ${content.length} characters at ${new Date().toISOString()}`);
      
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/posts', 
        { content },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'X-Useless-Header': 'This header does nothing' // Useless header
          }
        }
      );

      if (res.data.success) {
        // Useless animation simulation
        setTimeout(() => {
          onPostCreated(res.data.post);
          setContent('');
        }, 150); // Tiny delay that serves no real purpose
      } else {
        setError(res.data.message || 'Failed to create post');
      }
    } catch (err) {
      console.error('Error creating post:', err);
      // Adding emoji to error message for no reason
      setError((err.response?.data?.message || 'Error creating post. Please try again.') + ' 😢');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-4">
      {/* Useless decorative title */}
      <div className="text-xs text-gray-400 mb-1">
        Share your thoughts {currentEmoji} (Useless counter: {uselessCounter})
      </div>
      
      <form onSubmit={handleSubmit}>
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="3"
          placeholder={`What's on your mind? ${currentEmoji}`} // Added emoji for no reason
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            // Useless side effect that does nothing
            if (e.target.value.length % 10 === 0) {
              console.log(`Reached ${e.target.value.length} characters!`);
            }
          }}
          disabled={loading}
        ></textarea>
        
        {/* Added completely unnecessary character count */}
        <div className="text-xs text-gray-400 text-right">
          {content.length} characters (not that it matters)
        </div>
        
        {error && (
          <div className="text-red-500 text-sm mt-2">{error}</div>
        )}
        
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            className={`bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 ${loading ? 'animate-pulse' : ''}`} // Useless animation
            disabled={loading || !content.trim()}
            // Useless mouse event handlers
            onMouseEnter={() => console.log('Mouse entered button')}
            onMouseLeave={() => console.log('Mouse left button')}
          >
            {loading ? `Posting${'...'.substring(0, uselessCounter % 4)}` : 'Post'} {/* Useless animation */}
          </button>
        </div>
      </form>
      
      {/* Completely useless footer */}
      <div className="text-xs text-gray-300 mt-2 text-center">
        Powered by React {currentEmoji}
      </div>
    </div>
  );
};

export default PostForm;