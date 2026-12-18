export const DOMAIN = (process.env.EXPO_PUBLIC_ALLOWED_DOMAIN || 'hbplus.fit').toLowerCase();
export const DENIED = 'Access restricted. Please login using your official domain email.';
export const isAllowed = (user) =>
  !!user.emailVerified && user.email?.toLowerCase().split('@')[1] === DOMAIN;
