type StatCardProps = {
  label: string;
  value: string;
  note?: string;
};

export default function StatCard({ label, value, note }: StatCardProps) {
  return (
    <div className="subtle-border rounded-2xl bg-white/88 p-5 shadow-card backdrop-blur">
      <p className="text-sm font-medium text-ink-700">{label}</p>
      <p className="mt-3 font-serif text-4xl font-black text-primary-700">{value}</p>
      {note ? <p className="mt-2 text-sm text-ink-700/80">{note}</p> : null}
    </div>
  );
}
