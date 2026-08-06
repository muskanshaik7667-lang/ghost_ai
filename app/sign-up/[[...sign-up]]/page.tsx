import { SignUp } from "@clerk/nextjs";

import { AuthLayout } from "@/components/auth/auth-layout";

export default function SignUpPage() {
  return (
    <AuthLayout>
      <SignUp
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
