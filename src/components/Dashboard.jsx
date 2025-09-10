import React, { useState, useEffect } from 'react';
import DashboardLayout from './layout/DashboardLayout';
import PostsAnalytics from './views/PostsAnalytics';
import UserAnalytics from './views/UserAnalytics';


import { Card, CardHeader, CardTitle, CardContent } from './ui';
import { 
  fetchPosts, 
  fetchUsers, 

  getPostsPerUser
} from '../services/api';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('overview');
  const [data, setData] = useState({
    posts: [],
    users: [],

  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [loadingStates, setLoadingStates] = useState({
    posts: false,
    users: false,

  });

  // Fetch all data on component mount
  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Set individual loading states
        setLoadingStates({
          posts: true,
          users: true,
          albums: true,
          photos: true
        });

        // Fetch all data concurrently
        const [postsData, usersData, albumsData, photosData] = await Promise.all([
          fetchPosts().finally(() => setLoadingStates(prev => ({ ...prev, posts: false }))),
          fetchUsers().finally(() => setLoadingStates(prev => ({ ...prev, users: false }))),
          
        ]);

        setData({
          posts: postsData,
          users: usersData,
          albums: albumsData,
          photos: photosData
        });
      } catch (err) {
        setError(err.message || 'Failed to fetch data');
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  // Overview component with summary statistics
  const OverviewComponent = () => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12">
          <div className="text-red-500 mb-4">⚠️ Error loading data</div>
          <p className="text-muted-foreground">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Retry
          </button>
        </div>
      );
    }

    // Calculate overview statistics
    const totalPosts = data.posts.length;
    const totalUsers = data.users.length;
    
    const avgPostsPerUser = totalUsers > 0 ? (totalPosts / totalUsers).toFixed(1) : 0;
    
    // Most active user (by posts)
    const postsPerUser = getPostsPerUser(data.posts, data.users);
    const mostActiveUser = postsPerUser.length > 0 ? postsPerUser[0] : null;
    
    return (
      <div className="space-y-6">
        {/* Main Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Posts</p>
                  <p className="text-2xl font-bold text-foreground">{totalPosts}</p>
                </div>
                <div className="text-3xl">📝</div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold text-foreground">{totalUsers}</p>
                </div>
                <div className="text-3xl">👥</div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Secondary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Avg Posts/User</p>
                  <p className="text-2xl font-bold text-foreground">{avgPostsPerUser}</p>
                </div>
                <div className="text-3xl">📊</div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Insights Cards */}
        <div className="grid grid-cols-1 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>🏆 Most Active User</CardTitle>
            </CardHeader>
            <CardContent>
              {mostActiveUser ? (
                <div>
                  <p className="font-semibold text-foreground">{mostActiveUser.name}</p>
                  <p className="text-sm text-muted-foreground">@{mostActiveUser.username}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {mostActiveUser.postsCount} posts created
                  </p>
                </div>
              ) : (
                <p className="text-muted-foreground">No data available</p>
              )}
            </CardContent>
          </Card>
          

          

        </div>
        
        {/* Data Loading Status */}
        <Card>
          <CardHeader>
            <CardTitle>Data Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Object.entries(loadingStates).map(([key, isLoading]) => (
                <div key={key} className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    isLoading ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'
                  }`}></div>
                  <span className="text-sm capitalize text-muted-foreground">{key}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Render the appropriate view based on activeView
  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <OverviewComponent />;
      case 'posts':
        return <PostsAnalytics data={data} loading={loading} />;
      case 'users':
        return <UserAnalytics data={data} loading={loading} />;


      default:
        return <OverviewComponent />;
    }
  };

  return (
    <DashboardLayout activeView={activeView} onViewChange={setActiveView}>
      {error && !loading && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="text-destructive">⚠️</div>
            <div>
              <p className="text-sm font-medium text-destructive">Error loading data</p>
              <p className="text-sm text-destructive/80">{error}</p>
            </div>
          </div>
        </div>
      )}
      
      {renderView()}
    </DashboardLayout>
  );
};

export default Dashboard;