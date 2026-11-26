export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-medium text-brand">
      {children}
      <span className="flex gap-1">
        <i className="size-1.5 rounded-full bg-brand" />
        <i className="size-1.5 rounded-full bg-brand/50" />
      </span>
    </span>
  );
}
