import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProfileCard from '../components/ProfileCard';
import Post from '../components/Post';

const Profile = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError('');
        const [userRes, postsRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/users/${id}`),
          axios.get(`http://localhost:5000/api/users/${id}/posts`)
        ]);
        
        if (userRes.data.success && postsRes.data.success) {
          setUser(userRes.data.user);
          setPosts(postsRes.data.posts);
        } else {
          setError(userRes.data.message || postsRes.data.message || 'Failed to fetch profile');
        }
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError(err.response?.data?.message || 'Error fetching profile. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    fetchProfile();
  }, [id]);

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (error || !user) {
    return <div className="text-center py-8 text-red-500">{error || 'User not found'}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ProfileCard user={user} />
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-4">Posts</h2>
        {posts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">No posts yet.</div>
        ) : (
          posts.map(post => <Post key={post._id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default Profile;