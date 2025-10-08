import React from "react";
import { NavLink } from "react-router-dom";
import {
  Users,
  UserCircle2,
  List,
  FileText,
  BookOpen,
  Briefcase,
  Newspaper,
  Mail,
  Phone,
  UserPlus,
  AlertCircle,
  Sun,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const links = [
    {
      name: "Team Management",
      path: "team-management",
      icon: <Users size={20} />,
    },
    {
      name: "Talent Profiles",
      path: "talent-profile",
      icon: <UserCircle2 size={20} />,
    },
    { name: "Audit Logs", path: "audit-logs", icon: <List size={20} /> },
    { name: "Blogs", path: "blogs", icon: <FileText size={20} /> },
    {
      name: "Case Studies",
      path: "case-studies",
      icon: <Briefcase size={20} />,
    },
    { name: "eBooks", path: "ebooks", icon: <BookOpen size={20} /> },
    { name: "Press", path: "press", icon: <Newspaper size={20} /> },
    { name: "Newsletter", path: "newsletter", icon: <Mail size={20} /> },
    { name: "Contact List", path: "contact-list", icon: <Phone size={20} /> },
    {
      name: "Hire Talent List",
      path: "hiretalent",
      icon: <UserPlus size={20} />,
    },
    {
      name: "Error Boundary",
      path: "errorboundary",
      icon: <AlertCircle size={20} />,
    },
  ];

  return (
    <aside className="w-75  bg-white border-r border-gray-200 hidden lg:flex flex-col justify-between">
      {/* Logo */}
      <div>
        <div className="flex items-center px-6 py-4  border-gray-200">
          <div className="mr-3">
            <img
              src="https://dev.d2opm0f65zrgtp.amplifyapp.com/images/avatars/hyqoo.png"
              className="w-8"
            />
          </div>
          <span className="text-2xl font-bold text-gray-800">Hyqoo</span>
        </div>

        <nav className="mt-2 mx-3">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `flex items-center gap-3 pl-3 py-2 mt-1 text-md font-medium transition-colors ${
                  isActive
                    ? "bg-orange-600 text-white  rounded-md"
                    : "text-gray-700 hover:bg-gray-100"
                }`
              }
            >
              {link.icon}
              {link.name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
            <span>H</span>
          </div>
          <div>
            <p className="font-semibold text-sm">Hyqoo Admin</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Sun size={16} className="text-gray-600 cursor-pointer" />
          <LogOut size={16} className="text-gray-600 cursor-pointer" />
        </div>
      </div>
    </aside>
  );
}
