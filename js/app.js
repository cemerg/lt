/**
 * Google Sign-In callback.
 * Decodes the JWT credential and shows the welcome page.
 */
function handleGoogleSignIn(response) {
  const payload = parseJwt(response.credential);
  if (!payload) return;

  sessionStorage.setItem('user', JSON.stringify({
    name: payload.name,
    email: payload.email,
    picture: payload.picture,
  }));

  showWelcomePage(payload);
}

/**
 * Decode a JWT token payload (base64url).
 */
function parseJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error('Failed to parse JWT:', e);
    return null;
  }
}

/**
 * Transition from login page to welcome page.
 */
function showWelcomePage(user) {
  document.getElementById('user-avatar').src = user.picture || '';
  document.getElementById('user-greeting').textContent = 'Welcome, ' + user.name + '!';
  document.getElementById('user-email').textContent = user.email || '';

  document.getElementById('login-page').classList.add('hidden');
  document.getElementById('welcome-page').classList.remove('hidden');
}

/**
 * Sign out: clear session and return to login page.
 */
function handleLogout() {
  sessionStorage.removeItem('user');
  document.getElementById('welcome-page').classList.add('hidden');
  document.getElementById('login-page').classList.remove('hidden');
}

/* ===== Initialisation ===== */

document.addEventListener('DOMContentLoaded', function () {
  // Wire up logout
  document.getElementById('logout-btn').addEventListener('click', handleLogout);

  // Restore session if the user is already signed in
  var stored = sessionStorage.getItem('user');
  if (stored) {
    try {
      var user = JSON.parse(stored);
      showWelcomePage(user);
    } catch (_) {
      sessionStorage.removeItem('user');
    }
  }
});
