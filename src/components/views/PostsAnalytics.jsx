import React from 'react';
import { BarChart, PieChart, ChartContainer } from '../charts/ChartComponents';
import { Card, CardHeader, CardTitle, CardContent } from '../ui';

const PostsAnalytics = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-6 bg-muted rounded w-3/4"></div>
            </CardHeader>
            <CardContent>
              <div className="h-64 bg-muted rounded"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!data || !data.posts || !data.users) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No data available</p>
      </div>
    );
  }

  // Prepare data for posts per user chart
  const postsPerUser = data.users.map(user => {
    const userPosts = data.posts.filter(post => post.userId === user.id);
    return {
      username: user.username,
      count: userPosts.length
    };
  }).sort((a, b) => b.count - a.count);

  const postsPerUserData = {
    labels: postsPerUser.map(item => item.username),
    values: postsPerUser.map(item => item.count),
    label: 'Posts Count'
  };

  // Prepare data for top users pie chart (top 5 users)
  const topUsers = postsPerUser.slice(0, 5);
  const topUsersData = {
    labels: topUsers.map(item => item.username),
    values: topUsers.map(item => item.count),
    label: 'Posts Distribution'
  };

  // Calculate post statistics
  const totalPosts = data.posts.length;
  const totalUsers = data.users.length;
  const avgPostsPerUser = (totalPosts / totalUsers).toFixed(1);
  const maxPosts = Math.max(...postsPerUser.map(item => item.count));
  const minPosts = Math.min(...postsPerUser.map(item => item.count));

  // Most active users
  const mostActiveUser = postsPerUser[0];
  const leastActiveUser = postsPerUser[postsPerUser.length - 1];

  // Post title length analysis
  const titleLengths = data.posts.map(post => post.title.length);
  const avgTitleLength = (titleLengths.reduce((sum, len) => sum + len, 0) / titleLengths.length).toFixed(1);
  const maxTitleLength = Math.max(...titleLengths);
  const minTitleLength = Math.min(...titleLengths);

  // Post body length analysis
  const bodyLengths = data.posts.map(post => post.body.length);
  const avgBodyLength = (bodyLengths.reduce((sum, len) => sum + len, 0) / bodyLengths.length).toFixed(0);

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                <p className="text-sm font-medium text-muted-foreground">Avg Posts/User</p>
                <p className="text-2xl font-bold text-foreground">{avgPostsPerUser}</p>
              </div>
              <div className="text-3xl">📊</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Most Active</p>
                <p className="text-lg font-bold text-foreground">{mostActiveUser?.username}</p>
                <p className="text-sm text-muted-foreground">{mostActiveUser?.count} posts</p>
              </div>
              <div className="text-3xl">🏆</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg Title Length</p>
                <p className="text-2xl font-bold text-foreground">{avgTitleLength}</p>
                <p className="text-sm text-muted-foreground">characters</p>
              </div>
              <div className="text-3xl">📏</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Posts per User Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Posts per User</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <BarChart 
                data={postsPerUserData} 
                title="Number of Posts by User"
                height={350}
              />
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Top Users Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Most Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <PieChart 
                data={topUsersData} 
                title="Posts Distribution (Top 5)"
                height={350}
              />
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Post Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Post Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground">Total Posts</span>
                <span className="font-semibold">{totalPosts}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground">Average Posts per User</span>
                <span className="font-semibold">{avgPostsPerUser}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground">Max Posts by User</span>
                <span className="font-semibold">{maxPosts}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-border">
                <span className="text-muted-foreground">Min Posts by User</span>
                <span className="font-semibold">{minPosts}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-muted-foreground">Average Body Length</span>
                <span className="font-semibold">{avgBodyLength} chars</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* User Activity Insights */}
        <Card>
          <CardHeader>
            <CardTitle>User Activity Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">🏆 Most Active User</h4>
                <p className="text-sm text-muted-foreground">
                  <strong>{mostActiveUser?.username}</strong> leads with {mostActiveUser?.count} posts
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">📝 Content Quality</h4>
                <p className="text-sm text-muted-foreground">
                  Average title length: {avgTitleLength} characters<br/>
                  Range: {minTitleLength} - {maxTitleLength} characters
                </p>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <h4 className="font-semibold text-foreground mb-2">📊 Distribution</h4>
                <p className="text-sm text-muted-foreground">
                  Posts are distributed across {totalUsers} users with an average of {avgPostsPerUser} posts per user
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PostsAnalytics;