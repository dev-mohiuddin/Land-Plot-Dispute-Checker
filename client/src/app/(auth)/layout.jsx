// Next.js requires a default export React component for layout files
export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      {children}
    </div>
  );
}