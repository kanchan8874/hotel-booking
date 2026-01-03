import { LoginForm } from '@/features/auth/LoginForm';

export const metadata = {
  title: "Login | Arago Travels",
};

export default function LoginPage() {
  return (
    <main className="min-h-[90vh] flex flex-col items-center  justify-center px-4 py-12 bg-surface-50">
      <LoginForm />
    </main>
  );
}
