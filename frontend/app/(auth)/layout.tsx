interface Props {
  children: React.ReactNode;
}
function AuthLayout({ children }: Props) {
  return (
    <main className="flex items-center justify-center min-h-screen px-4 py-10">
      <div className="max-w-lg w-full ">{children}</div>
    </main>
  );
}

export default AuthLayout;
