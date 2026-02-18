export default function ErrorBanner({ message }) {
  if (!message) return null;
  return (
    <div className="mt-6 rounded-2xl border border-red-500/20 bg-red-500/10 p-4 text-red-200">
      {message}
    </div>
  );
}
