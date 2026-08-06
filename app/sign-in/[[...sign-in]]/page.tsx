import { SignIn } from "@clerk/nextjs";

import { AuthLayout } from "@/components/auth/auth-layout";

export default function SignInPage() {
  return (
    <AuthLayout>
      <SignIn
        appearance={{
          elements: {
            card: "w-full border-0 bg-transparent shadow-none",
            cardBox: "w-full shadow-none",
            rootBox: "w-full",
          },
        }}
      />
    </AuthLayout>
  );
}
