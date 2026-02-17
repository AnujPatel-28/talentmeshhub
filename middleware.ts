import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

// Define public routes that don't require authentication
const isPublicRoute = createRouteMatcher([
  '/',
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
]);

// Define candidate-only routes
const isCandidateRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/jobs(.*)',
  '/applications(.*)',
  '/profile(.*)',
]);

// Define recruiter-only routes
const isRecruiterRoute = createRouteMatcher([
  '/recruiter(.*)',
]);

export default clerkMiddleware(async (auth, request) => {
  // Allow public routes
  if (isPublicRoute(request)) {
    return;
  }

  // Protect all other routes
  const { userId, sessionClaims } = await auth();
  
  if (!userId) {
    // Redirect to sign-in if not authenticated
    return auth().redirectToSignIn();
  }

  // Check role-based access
  const userRole = sessionClaims?.metadata?.userType as string | undefined;

  if (isCandidateRoute(request) && userRole !== 'CANDIDATE') {
    // Redirect to appropriate dashboard
    return Response.redirect(new URL('/recruiter', request.url));
  }

  if (isRecruiterRoute(request) && userRole !== 'RECRUITER') {
    // Redirect to appropriate dashboard
    return Response.redirect(new URL('/dashboard', request.url));
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
