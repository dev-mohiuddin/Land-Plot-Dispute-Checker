/**
 * Client-side auth utilities
 * This file should NOT import from @/auth.js to avoid bundling server-only code
 */

export async function useAuth() {
  // This will be replaced with actual session data from Redux or context
  // For now, we rely on the session being stored in Redux from the token
  return null;
}

export async function logout() {
  try {
    const response = await fetch('/api/auth/signout', {
      method: 'POST',
    });
    if (response.ok) {
      // Clear Redux auth state
      window.location.href = '/';
    }
  } catch (error) {
    console.error('Logout failed:', error);
  }
}
