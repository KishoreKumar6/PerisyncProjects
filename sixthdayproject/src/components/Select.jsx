export default function Select({ label, options }) {
  return (
    <div className="flex flex-col">
      <label className="mb-1 text-xs text-neutral-400">{label}</label>
      <select className="rounded-lg border border-neutral-700 bg-neutral-900 px-2 py-2 text-sm text-white">
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
