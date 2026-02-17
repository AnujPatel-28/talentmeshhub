import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Briefcase, TrendUp, Clock, CheckCircle } from '@phosphor-icons/react/dist/ssr';
import Card, { CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default async function CandidateDashboard() {
    const { userId, sessionClaims } = await auth();

    if (!userId) {
        redirect('/sign-in');
    }

    const userType = sessionClaims?.metadata?.userType as string | undefined;

    if (userType !== 'CANDIDATE') {
        redirect('/recruiter');
    }

    // TODO: Fetch from database
    const stats = {
        applications: 12,
        interviews: 3,
        offers: 1,
        savedJobs: 8,
    };

    const recentApplications = [
        {
            id: '1',
            jobTitle: 'Senior Frontend Developer',
            company: 'TechCorp Inc.',
            status: 'REVIEWING',
            appliedAt: '2 days ago',
        },
        {
            id: '2',
            jobTitle: 'Full Stack Engineer',
            company: 'StartupXYZ',
            status: 'INTERVIEW',
            appliedAt: '1 week ago',
        },
        {
            id: '3',
            jobTitle: 'React Developer',
            company: 'Digital Agency',
            status: 'PENDING',
            appliedAt: '3 days ago',
        },
    ];

    const recommendedJobs = [
        {
            id: '1',
            title: 'Senior React Developer',
            company: 'Innovation Labs',
            location: 'Remote',
            type: 'FULL_TIME',
            salary: '$120k - $180k',
            matchScore: 95,
        },
        {
            id: '2',
            title: 'Frontend Engineer',
            company: 'CloudTech',
            location: 'San Francisco, CA',
            type: 'FULL_TIME',
            salary: '$140k - $200k',
            matchScore: 92,
        },
        {
            id: '3',
            title: 'UI/UX Developer',
            company: 'Design Studio',
            location: 'New York, NY',
            type: 'CONTRACT',
            salary: '$100k - $130k',
            matchScore: 88,
        },
    ];

    const getStatusVariant = (status: string): "default" | "primary" | "success" | "warning" | "danger" | "info" => {
        switch (status) {
            case 'REVIEWING': return 'primary';
            case 'INTERVIEW': return 'info';
            case 'OFFER': return 'success';
            case 'PENDING': return 'warning';
            case 'REJECTED': return 'danger';
            default: return 'default';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        Welcome Back! 👋
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Here's what's happening with your job search
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[
                        { icon: Briefcase, label: 'Applications', value: stats.applications, color: 'blue' },
                        { icon: Clock, label: 'Interviews', value: stats.interviews, color: 'purple' },
                        { icon: CheckCircle, label: 'Offers', value: stats.offers, color: 'green' },
                        { icon: TrendUp, label: 'Saved Jobs', value: stats.savedJobs, color: 'orange' },
                    ].map((stat, index) => (
                        <Card key={index} padding="md">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl bg-${stat.color}-100 dark:bg-${stat.color}-950 flex items-center justify-center`}>
                                    <stat.icon size={24} weight="duotone" className={`text-${stat.color}-600`} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Recent Applications */}
                    <div className="lg:col-span-2">
                        <Card>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>Recent Applications</CardTitle>
                                    <Link href="/applications">
                                        <Button variant="ghost" size="sm">View All</Button>
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {recentApplications.map((app) => (
                                        <div
                                            key={app.id}
                                            className="flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                                        >
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                                    {app.jobTitle}
                                                </h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    {app.company} • {app.appliedAt}
                                                </p>
                                            </div>
                                            <Badge variant={getStatusVariant(app.status)}>
                                                {app.status}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Recommended Jobs */}
                        <Card className="mt-8">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <CardTitle>Recommended for You</CardTitle>
                                    <Link href="/jobs">
                                        <Button variant="ghost" size="sm">Browse All</Button>
                                    </Link>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {recommendedJobs.map((job) => (
                                        <div
                                            key={job.id}
                                            className="p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors"
                                        >
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                                                        {job.title}
                                                    </h4>
                                                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                        {job.company} • {job.location}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                                        Match Score
                                                    </div>
                                                    <div className="text-lg font-bold text-green-600">
                                                        {job.matchScore}%
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="primary" size="sm">{job.type}</Badge>
                                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                                        {job.salary}
                                                    </span>
                                                </div>
                                                <Button size="sm" variant="primary">Apply Now</Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Profile Completion Sidebar */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-8">
                            <CardHeader>
                                <CardTitle>Profile Completion</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="mb-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">
                                            75% Complete
                                        </span>
                                        <span className="text-sm font-semibold text-blue-600">
                                            3 steps left
                                        </span>
                                    </div>
                                    <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full w-3/4 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"></div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                            <CheckCircle size={16} weight="bold" className="text-white" />
                                        </div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400 line-through">
                                            Add profile photo
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                            <CheckCircle size={16} weight="bold" className="text-white" />
                                        </div>
                                        <span className="text-sm text-gray-600 dark:text-gray-400 line-through">
                                            Add work experience
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0"></div>
                                        <span className="text-sm text-gray-900 dark:text-white font-medium">
                                            Add skills
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0"></div>
                                        <span className="text-sm text-gray-900 dark:text-white font-medium">
                                            Upload resume
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-600 flex-shrink-0"></div>
                                        <span className="text-sm text-gray-900 dark:text-white font-medium">
                                            Add portfolio projects
                                        </span>
                                    </div>
                                </div>

                                <Link href="/profile" className="block mt-6">
                                    <Button className="w-full">Complete Profile</Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
