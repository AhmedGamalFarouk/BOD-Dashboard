const BASE_URL = 'https://dummyjson.com';

// Generic API call function with error handling
const apiCall = async (endpoint) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`API call failed for ${endpoint}:`, error);
    throw error;
  }
};

// Fetch all posts
export const fetchPosts = async () => {
  const response = await apiCall('/posts?limit=0');
  return response.posts || [];
};

// Fetch all users
export const fetchUsers = async () => {
  const response = await apiCall('/users?limit=0');
  return response.users || [];
};





// Fetch posts by user ID
export const fetchPostsByUser = async (userId) => {
  const response = await apiCall(`/posts/user/${userId}`);
  return response.posts || [];
};







// Analytics helper functions
export const getPostsPerUser = (posts, users) => {
  const postsCount = posts.reduce((acc, post) => {
    acc[post.userId] = (acc[post.userId] || 0) + 1;
    return acc;
  }, {});
  
  return users.map(user => ({
    userId: user.id,
    username: user.username,
    name: `${user.firstName} ${user.lastName}`,
    postsCount: postsCount[user.id] || 0
  }));
};

export const getCommentsPerPost = (comments, posts) => {
  const commentsCount = comments.reduce((acc, comment) => {
    acc[comment.postId] = (acc[comment.postId] || 0) + 1;
    return acc;
  }, {});
  
  return posts.map(post => ({
    postId: post.id,
    title: post.title.substring(0, 30) + '...',
    commentsCount: commentsCount[post.id] || 0
  })).sort((a, b) => b.commentsCount - a.commentsCount);
};