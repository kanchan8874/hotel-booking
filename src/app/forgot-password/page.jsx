import { ForgotPasswordForm } from '@/features/auth/ForgotPasswordForm';

export const metadata = {
  title: "Forgot Password | Arago Travels",
};

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-12 bg-surface-50">
      <ForgotPasswordForm />
    </main>
  );
}
