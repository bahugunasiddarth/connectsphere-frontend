import { UserCircleIcon, PencilSquareIcon, EnvelopeIcon, CalendarIcon, LinkIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const ProfileCard = ({ user, isCurrentUser }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
    >
      {/* Profile Header */}
      <div className="bg-blue-50 p-6 flex items-start justify-between">
        <div className="flex items-center">
          {user.avatar ? (
            <motion.img
              src={user.avatar}
              alt={user.name}
              className="h-20 w-20 rounded-full object-cover border-4 border-white shadow"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            />
          ) : (
            <UserCircleIcon className="h-20 w-20 text-blue-400" />
          )}
          <div className="ml-6">
            <div className="flex items-center">
              <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>

            </div>
            <div className="flex items-center text-gray-600 mt-1">
              <EnvelopeIcon className="h-5 w-5 mr-1" />
              <span>{user.email}</span>
            </div>
          </div>
        </div>
        
        {isCurrentUser && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center text-blue-600 hover:text-blue-800 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200"
          >
            <PencilSquareIcon className="h-5 w-5 mr-2" />
            Edit Profile
          </motion.button>
        )}
      </div>

      {/* Profile Details */}
      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <span className="bg-blue-100 p-2 rounded-lg mr-3">
              <UserCircleIcon className="h-5 w-5 text-blue-600" />
            </span>
            About
          </h3>
          <p className="text-gray-700 pl-11">{user.bio || 'No bio yet.'}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <span className="bg-blue-100 p-2 rounded-lg mr-3">
                <CalendarIcon className="h-5 w-5 text-blue-600" />
              </span>
              Member Since
            </h3>
            <p className="text-gray-700 pl-11">
              {new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </div>

          {user.website && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <span className="bg-blue-100 p-2 rounded-lg mr-3">
                  <LinkIcon className="h-5 w-5 text-blue-600" />
                </span>
                Website
              </h3>
              <a 
                href={user.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline pl-11"
              >
                {user.website.replace(/(^\w+:|^)\/\//, '')}
              </a>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="flex justify-around text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{user.postCount || 0}</p>
              <p className="text-gray-600">Posts</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{user.followerCount || 0}</p>
              <p className="text-gray-600">Followers</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{user.followingCount || 0}</p>
              <p className="text-gray-600">Following</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProfileCard;