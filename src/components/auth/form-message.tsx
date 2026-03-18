export function FormMessage({
  status,
  message
}: {
  status?: "idle" | "success" | "error";
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p
      className={
        status === "success"
          ? "rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          : "rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      }
    >
      {message}
    </p>
  );
}
