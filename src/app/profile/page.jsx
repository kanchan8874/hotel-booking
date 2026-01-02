import { ProfileView } from '@/features/dashboard/ProfileView';

export const metadata = {
  title: "My Profile | Arago Travels",
};

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-surface-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-surface-900 mb-8">Account Settings</h1>
        <ProfileView />
      </div>
    </main>
  );
}
