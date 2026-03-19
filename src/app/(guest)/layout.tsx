import { Header } from '@/features/menu/components/Header';

export default function GuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col w-full">
      <Header />
      <main className="flex-1 py-6 w-full">{children}</main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Coffee Shop. All rights reserved.
      </footer>
    </div>
  );
}
