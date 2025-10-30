import Link from "next/link";

const Sidebar = () => {
  console.log("sidebar");
  const links = [
    { name: "Admin", to: "dashboard" },
    { name: "About", to: "about" },
  ];
  return (
    <div className="w-70 border-r h-screen px-3">
      <ul>
        {links.map((link, i) => (
          <Link key={i} href={link.to}>
            <li className="border px-3 py-1 rounded-md mt-2">{link.name}</li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
