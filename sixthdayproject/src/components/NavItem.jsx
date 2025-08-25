export default function NavItem({ icon, label, active, color = "red" }) {
  const baseColor = {
    rose: "hover:bg-red-600 hover:text-white",
  };

  return (
    <div
      className={`group flex cursor-pointer flex-col items-center justify-center border-b-2 px-2 py-3 text-center transition
        ${active ? "border-rose-600 bg-red-600 text-white" : "border-transparent text-gray-600"}
        ${baseColor[color] || baseColor.rose}`}
    >
      <div className="text-2xl">{icon}</div>
      <div className="mt-1 text-[120%]">{label}</div>
    </div>
  );
}
