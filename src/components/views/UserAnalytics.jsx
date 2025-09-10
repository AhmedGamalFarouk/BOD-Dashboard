import React from 'react';
import { BarChart, PieChart, DoughnutChart, ChartContainer } from '../charts/ChartComponents';
import { Card, CardHeader, CardTitle, CardContent } from '../ui';

const UserAnalytics = ({ data, loading }) => {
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

  if (!data || !data.users || !data.posts || !data.albums) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No data available</p>
      </div>
    );
  }

  // Calculate user engagement metrics
  const userEngagement = data.users.map(user => {
    const userPosts = data.posts.filter(post => post.userId === user.id);
    // For albums (now products), simulate user ownership
    const userAlbums = data.albums.filter((_, index) => (index % 10) + 1 === user.id);
    const userComments = data.comments ? data.comments.filter(comment => {
      const post = data.posts.find(p => p.id === comment.postId);
      return post && post.userId === user.id;
    }) : [];
    
    return {
      ...user,
      name: `${user.firstName} ${user.lastName}`,
      postsCount: userPosts.length,
      albumsCount: userAlbums.length,
      commentsReceived: userComments.length,
      totalEngagement: userPosts.length + userAlbums.length + userComments.length
    };
  }).sort((a, b) => b.totalEngagement - a.totalEngagement);

  // Prepare data for user engagement chart
  const engagementData = {
    labels: userEngagement.map(user => user.username),
    values: userEngagement.map(user => user.totalEngagement),
    label: 'Total Engagement'
  };

  // Geographic distribution (by city)
  const cityDistribution = data.users.reduce((acc, user) => {
    const city = user.address?.city || 'Unknown';
    acc[city] = (acc[city] || 0) + 1;
    return acc;
  }, {});

  const cityData = {
    labels: Object.keys(cityDistribution),
    values: Object.values(cityDistribution),
    label: 'Users by City'
  };

  // Company distribution
  const companyDistribution = data.users.reduce((acc, user) => {
    const company = user.company?.name || 'Unknown';
    acc[company] = (acc[company] || 0) + 1;
    return acc;
  }, {});

  const companyData = {
    labels: Object.keys(companyDistribution).slice(0, 8), // Top 8 companies
    values: Object.values(companyDistribution).slice(0, 8),
    label: 'Users by Company'
  };

  // Website domain analysis
  const websiteDomains = data.users
    .filter(user => user.website)
    .map(user => {
      try {
        const domain = user.website.replace(/^https?:\/\//, '').split('/')[0];
        return domain.split('.').slice(-2).join('.');
      } catch {
        return 'other';
      }
    })
    .reduce((acc, domain) => {
      acc[domain] = (acc[domain] || 0) + 1;
      return acc;
    }, {});

  const websiteData = {
    labels: Object.keys(websiteDomains),
    values: Object.values(websiteDomains),
    label: 'Website Domains'
  };

  // Calculate statistics
  const totalUsers = data.users.length;
  const usersWithWebsites = data.users.filter(user => user.website).length;
  const avgPostsPerUser = (data.posts.length / totalUsers).toFixed(1);
  const avgAlbumsPerUser = (data.albums.length / totalUsers).toFixed(1);
  const mostEngagedUser = userEngagement[0];
  const uniqueCities = Object.keys(cityDistribution).length;
  const uniqueCompanies = Object.keys(companyDistribution).length;

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Unique Cities</p>
                <p className="text-2xl font-bold text-foreground">{uniqueCities}</p>
              </div>
              <div className="text-3xl">🏙️</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">With Websites</p>
                <p className="text-2xl font-bold text-foreground">{usersWithWebsites}</p>
                <p className="text-sm text-muted-foreground">{((usersWithWebsites/totalUsers)*100).toFixed(0)}%</p>
              </div>
              <div className="text-3xl">🌐</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Top Engager</p>
                <p className="text-lg font-bold text-foreground">{mostEngagedUser?.username}</p>
                <p className="text-sm text-muted-foreground">{mostEngagedUser?.totalEngagement} activities</p>
              </div>
              <div className="text-3xl">⭐</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Engagement Chart */}
        <Card>
          <CardHeader>
            <CardTitle>User Engagement Levels</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <BarChart 
                data={engagementData} 
                title="Total User Engagement (Posts + Albums + Comments)"
                height={350}
              />
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Geographic Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Geographic Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <PieChart 
                data={cityData} 
                title="Users by City"
                height={350}
              />
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Company Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <DoughnutChart 
                data={companyData} 
                title="Users by Company"
                height={350}
              />
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Website Domains */}
        <Card>
          <CardHeader>
            <CardTitle>Website Domains</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer>
              <PieChart 
                data={websiteData} 
                title="Website Domain Distribution"
                height={350}
              />
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* User Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>User Engagement Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-2 font-medium text-muted-foreground">User</th>
                  <th className="text-left p-2 font-medium text-muted-foreground">Email</th>
                  <th className="text-left p-2 font-medium text-muted-foreground">City</th>
                  <th className="text-left p-2 font-medium text-muted-foreground">Posts</th>
                  <th className="text-left p-2 font-medium text-muted-foreground">Albums</th>
                  <th className="text-left p-2 font-medium text-muted-foreground">Total Engagement</th>
                </tr>
              </thead>
              <tbody>
                {userEngagement.slice(0, 10).map((user) => (
                  <tr key={user.id} className="border-b border-border hover:bg-muted/50">
                    <td className="p-2">
                      <div>
                        <div className="font-medium text-foreground">{user.name}</div>
                        <div className="text-xs text-muted-foreground">@{user.username}</div>
                      </div>
                    </td>
                    <td className="p-2 text-muted-foreground">{user.email}</td>
                    <td className="p-2 text-muted-foreground">{user.address?.city}</td>
                    <td className="p-2 text-center">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                        {user.postsCount}
                      </span>
                    </td>
                    <td className="p-2 text-center">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-secondary/10 text-secondary">
                        {user.albumsCount}
                      </span>
                    </td>
                    <td className="p-2 text-center">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-success/10 text-success font-medium">
                        {user.totalEngagement}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserAnalytics;