import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import zenoyImage from "../assets/image1.png";
import {
  Bell,
  Sun,
  Moon,
  Monitor,
  User,
  FileText,
  Shield,
  Info,
  Users,
  Menu,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [notificationCount, setNotificationCount] = useState(0);

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  // Modal + notifications state
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loadingNotif, setLoadingNotif] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const avatarUrl = localStorage.getItem("avatarUrl");

  const fallbackUrl =
    "https://img.freepik.com/premium-photo/3d-avatar-icon-businessman-suit-leader-success-management-concept-trendy-modern-vector-3d-style_839035-1809120.jpg";

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  }, [isDark]);

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoadingNotif(true);

      try {
        const token = localStorage.getItem("zunoyToken");

        const response = await axios.get(
          "https://znginx.perisync.work/api/v1/acc/notification?page=1&size=25&type=standard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setNotifications(response.data.data || []);
        setNotificationCount(response.data?.data?.length || 0);
      } catch (err) {
        console.error("Error fetching notifications", err);
      } finally {
        setLoadingNotif(false);
      }
    };

    fetchNotifications();
  }, [showNotifications]);

  const tabs = [
    { icon: <Monitor size={18} />, label: "All apps", path: "/apps" },
    { icon: <User size={18} />, label: "Account", path: "/account" },
    { icon: <FileText size={18} />, label: "Billing", path: "/billing" },
    { icon: <Shield size={18} />, label: "Security", path: "/security" },
    { icon: <Info size={18} />, label: "Support", path: "/support" },
    {
      icon: <Users size={18} />,
      label: "Collaborations",
      path: "/collaborations",
    },
  ];

  const shellBg = isDark ? "bg-gray-900" : "bg-gray-50";
  const panelBg = isDark ? "bg-gray-800" : "bg-white";
  const borderCol = isDark ? "border-gray-700" : "border-gray-300";
  const textPrimary = isDark ? "text-gray-100" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-300" : "text-gray-600";
  const hover = isDark ? "hover:bg-gray-900" : "bg-white";

  const handleLogout = () => {
    localStorage.removeItem("zunoyToken");
    navigate("/");
  };
  return (
    <div className={`min-h-screen flex flex-col ${shellBg} transition-colors`}>
      {/* Top Navbar */}
      <header
        className={`flex items-center justify-between px-4 sm:px-6 py-1 border-b ${panelBg} ${borderCol} sticky z-50 top-0 `}
      >
        <div className="flex items-center gap-2 ">
          <img src={zenoyImage} alt="Zunoy" className="h-8" />
          <span className={`font-semibold text-lg sm:text-xl ${textPrimary}`}>
            | Accounts
          </span>
        </div>
        <div className="flex items-center gap-4 sm:gap-0 mr-3 sm:mr-5">
          <button
            onClick={() => setIsDark((d) => !d)}
            className="p-2 rounded-full hover:bg-gray-100/60 text-gray-500 cursor-pointer"
            aria-label="Toggle theme"
            aria-pressed={isDark}
            title="Toggle theme"
            style={isDark ? { backgroundColor: "rgba(55,65,81,.5)" } : {}}
          >
            {isDark ? (
              <Sun size={22} className="inline-block" />
            ) : (
              <Moon size={22} className="inline-block" />
            )}
          </button>
          <div className="py-2 rounded-full flex text-center  cursor-pointer px-1">
            <Bell
              onClick={() => setShowNotifications(true)}
              className={`hover:bg-gray-100
                ${
                  isDark
                    ? "text-gray-200 cursor-pointer "
                    : "text-gray-500 cursor-pointer hover:bg-gray-50 rounded-full"
                }
              `}
              size={22}
            />
            <p className="relative bottom-3 right-2 rounded-full bg-red-600 text-white px-1 text-xs font-bold flex items-center">
              {notificationCount}
            </p>
          </div>
          <div className="hover:bg-gray-100 rounded-full p-2 cursor-pointer">
            <div className="relative">
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-47 bg-white top-7 border border-red-500 hover:bg-red-50 rounded-md shadow-lg z-50">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-500  cursor-pointer"
                  >
                    Sign Out of all accounts
                  </button>
                </div>
              )}
              <img
                src={avatarUrl?.trim() || fallbackUrl}
                alt="avatar"
                className="w-8 h-8 rounded-full"
                onClick={() => setShowDropdown(!showDropdown)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Subheader */}
      <nav
        className={`flex items-center justify-between px-3 sm:px-5 py-2 sm:py-2 border-b ${panelBg} ${borderCol} sticky z-40 top-12`}
      >
        {/* Desktop Tabs */}
        <div className="hidden sm:flex flex-wrap gap-2 sm:gap-4 text-sm font-semibold">
          {tabs.map(({ label, path, icon }) => {
            const active = location.pathname.startsWith(path);
            const base = isDark
              ? "text-gray-300 hover:bg-gray-700 hover:text-white"
              : "text-gray-600 hover:bg-gray-100 hover:text-black";
            const activeCls = active
              ? isDark
                ? "bg-gray-700 text-white"
                : "bg-gray-100 text-black"
              : "";
            return (
              <Link
                key={label}
                to={path}
                className={`flex items-center px-3 sm:px-4 py-2 rounded-lg transition-colors ${base} ${activeCls}`}
              >
                <span className="mr-2">{icon}</span>
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="sm:hidden p-2 rounded-md focus:outline-none"
        >
          {menuOpen ? (
            <X
              size={22}
              className={isDark ? "text-gray-200" : "text-gray-600"}
            />
          ) : (
            <Menu
              size={22}
              className={isDark ? "text-gray-200" : "text-gray-600"}
            />
          )}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div
          className={`sm:hidden flex flex-col px-3 py-2 border-b ${panelBg} ${borderCol} text-sm font-semibold `}
        >
          {tabs.map(({ label, path, icon }) => {
            const active = location.pathname.startsWith(path);
            const base = isDark
              ? "text-gray-300 hover:bg-gray-700 hover:text-white"
              : "text-gray-600 hover:bg-gray-100 hover:text-black";
            const activeCls = active
              ? isDark
                ? "bg-gray-700 text-white"
                : "bg-gray-100 text-black"
              : "";
            return (
              <Link
                key={label}
                to={path}
                className={`flex items-center px-3 py-2 rounded-md transition-colors ${base} ${activeCls}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mr-2">{icon}</span>
                {label}
              </Link>
            );
          })}
        </div>
      )}

      {/* Dynamic Content */}
      <main className={`flex-1 py-6 ${isDark ? "bg-gray-900" : "bg-white"}`}>
        <Outlet context={{ isDark }} />
      </main>

      {/* Footer */}
      <footer
        className={`px-4 sm:px-6 py-3 border-t ${panelBg} ${borderCol} text-xs sm:text-sm ${textSecondary} flex justify-between`}
      >
        <span>© 2025 Zunoy</span>
        <button
          onClick={() => {
            localStorage.removeItem("zunoyToken");
            navigate("/");
          }}
          className="text-red-600 font-medium hover:underline cursor-pointer"
        >
          Logout
        </button>
      </footer>

      {/* Notification Modal */}
      {showNotifications && (
        <div
          className="fixed inset-0 bg-black/40 flex items-start justify-end z-50 pt-16 sm:pt-15 "
          onClick={() => setShowNotifications(false)}
        >
          <div
            className={`w-full max-w-lg mx-2 rounded-xl h-[95%] shadow-lg ${panelBg} ${textPrimary} border ${borderCol} overflow-hidden `}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center px-4 py-3 border-b border-gray-300 ">
              <h2 className="font-semibold text-lg">Notifications</h2>
              <button
                onClick={() => setShowNotifications(false)}
                className="text-gray-500 hover:text-gray-700 cursor-pointer hover:bg-gray-50 rounded-full px-2"
              >
                ✕
              </button>
            </div>
            <div className="max-h-[80vh] overflow-y-auto">
              {loadingNotif ? (
                <div className="p-4 text-center text-gray-500">Loading...</div>
              ) : notifications.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  No notifications found
                </div>
              ) : (
                <>
                  <div className="p-3 border-b text-sm font-medium border-gray-300">
                    Recent Notifications
                  </div>
                  {notifications
                    .filter((n) => n.recent)
                    .map((n) => (
                      <div
                        key={n.id}
                        className={`px-4 py-3 border-b hover:bg-gray-50 cursor-pointer border-gray-300 ${hover}`}
                      >
                        <div className="font-medium text-blue-600">
                          {n.title}
                        </div>
                        <div className="text-sm text-gray-600">
                          {n.description}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {new Date(n.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))}

                  <div className="p-3 border-b text-sm font-medium border-gray-300">
                    Older Notifications
                  </div>
                  {notifications
                    .filter((n) => !n.recent)
                    .map((n) => (
                      <div
                        key={n.id}
                        className={`px-4 py-3 border-b hover:bg-gray-50 cursor-pointer border-gray-300 ${hover}`}
                      >
                        <div className="font-medium text-blue-600">
                          {n.title}
                        </div>
                        <div className="text-sm text-gray-600">
                          {n.description}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">
                          {new Date(n.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  <button className="bg-blue-600 text-white px-3 py-2  rounded-lg fixed bottom-10 flex ml-[15%]">
                    view All
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
