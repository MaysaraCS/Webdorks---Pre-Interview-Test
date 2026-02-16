import React, { useState, useEffect } from 'react';

function PostsList() {
  // State for storing posts
  const [posts, setPosts] = useState([]);
  
  // State for loading status
  const [loading, setLoading] = useState(true);
  
  // State for error handling
  const [error, setError] = useState(null);

  // Fetch posts when component mounts
  useEffect(() => {
    // Function to fetch posts from API
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch data from JSONPlaceholder API
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        
        // Check if response is ok
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        
        // Parse JSON data
        const data = await response.json();
        
        // Get only first 10 posts
        const first10Posts = data.slice(0, 10);
        
        setPosts(first10Posts);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Show loading spinner
  if (loading) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3">Loading posts...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error message
  if (error) {
    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="alert alert-danger" role="alert">
              <h4 className="alert-heading">Error!</h4>
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">
          {/* Header */}
          <h1 className="text-center mb-4">Posts List</h1>
          
          {/* Info about highlighted posts */}
          <div className="alert alert-info mb-4">
            <small>
              <strong>Note:</strong> Posts with titles longer than 30 characters are highlighted in yellow.
            </small>
          </div>

          {/* Posts List */}
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">First 10 Posts from API</h5>
              
              {posts.length === 0 ? (
                <p className="text-muted text-center">No posts found.</p>
              ) : (
                <ul className="list-group">
                  {posts.map(post => (
                    <li 
                      key={post.id} 
                      className={`list-group-item ${post.title.length > 30 ? 'list-group-item-warning' : ''}`}
                    >
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <h6 className="mb-1">
                            <span className="badge bg-primary me-2">#{post.id}</span>
                            {post.title}
                          </h6>
                          <small className="text-muted">
                            Title length: {post.title.length} characters
                          </small>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Statistics */}
          <div className="alert alert-secondary mt-3">
            <div><strong>Total Posts =</strong> {posts.length}</div>
            <div><strong>Title is more than 30 char =</strong> {posts.filter(p => p.title.length > 30).length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostsList;

// resources used : 
// https://meetpan1048.medium.com/how-to-fetch-json-data-in-react-a-step-by-step-guide-32303432b9f1
// https://www.pluralsight.com/resources/blog/guides/fetch-data-from-a-json-file-in-a-react-app 
