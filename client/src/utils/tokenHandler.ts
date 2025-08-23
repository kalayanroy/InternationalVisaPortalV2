// Handle token from URL parameters (for Google OAuth callback)
export function handleTokenFromURL() {
  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get('token');
  const isAdmin = urlParams.get('admin') === 'true';

  if (token) {
    // Store the token
    localStorage.setItem('token', token);
    
    // Clear the URL parameters
    const newUrl = window.location.pathname;
    window.history.replaceState({}, document.title, newUrl);
    
    return { token, isAdmin };
  }
  
  return null;
}

// Check for existing token or handle OAuth callback
export function initializeAuth() {
  // First, check for token in URL (OAuth callback)
  const urlToken = handleTokenFromURL();
  if (urlToken) {
    return urlToken;
  }
  
  // Check for existing token in localStorage
  const existingToken = localStorage.getItem('token');
  if (existingToken) {
    return { token: existingToken, isAdmin: false };
  }
  
  return null;
}