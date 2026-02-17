import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
    return (
        <main className="min-h-screen flex items-center justify-center p-4 gradient-mesh">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold mb-2">Join TalentMesh</h1>
                    <p className="text-gray-600 dark:text-gray-400">
                        Create your account and start your journey
                    </p>
                </div>
                <SignUp
                    appearance={{
                        elements: {
                            rootBox: "mx-auto",
                            card: "shadow-xl",
                        },
                    }}
                />
            </div>
        </main>
    );
}
