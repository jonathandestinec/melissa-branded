import { Container } from "@/components/ui";
import { LoginForm } from "@/features/admin/login-form";

export default function AdminLoginPage() {
  return (
    <Container className="max-w-sm py-24">
      <h1 className="text-[34px] leading-tight">Studio dashboard</h1>
      <p className="text-muted mt-2">Enter the admin password.</p>
      <LoginForm />
    </Container>
  );
}
