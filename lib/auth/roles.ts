/**
 * User roles in the TalentMesh platform
 */
export enum UserRole {
    CANDIDATE = 'CANDIDATE',
    RECRUITER = 'RECRUITER',
    ADMIN = 'ADMIN',
}

/**
 * Type definition for user metadata stored in Clerk
 */
export interface UserMetadata {
    userType: UserRole;
    companyId?: string;
    profileComplete?: boolean;
}

/**
 * Check if user has a specific role
 */
export function hasRole(userRole: string | undefined, requiredRole: UserRole): boolean {
    return userRole === requiredRole;
}

/**
 * Check if user is a candidate
 */
export function isCandidate(userRole: string | undefined): boolean {
    return hasRole(userRole, UserRole.CANDIDATE);
}

/**
 * Check if user is a recruiter
 */
export function isRecruiter(userRole: string | undefined): boolean {
    return hasRole(userRole, UserRole.RECRUITER);
}

/**
 * Get dashboard URL based on user role
 */
export function getDashboardUrl(userRole: string | undefined): string {
    if (isRecruiter(userRole)) {
        return '/recruiter';
    }
    return '/dashboard';
}
