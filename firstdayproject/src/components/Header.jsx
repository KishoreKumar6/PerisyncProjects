const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 shadow-md bg-white">
      <div className="flex items-center gap-4">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_Workspace_Logo.svg"
          alt="Google Workspace"
          className="h-6"
        />
        <img
          src={`${process.env.PUBLIC_URL + "/logo-workspace-apps.svg"}`}
          alt="Google Workspace"
          className="h-6 hidden lg:block"
        />
      </div>
      <div className="flex items-center gap-3">
        <button className="border border-blue-300 rounded-lg px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100 transition">
          Contact sales
        </button>
        <button className="bg-blue-600 hover:bg-blue-900 text-white rounded-lg px-4 py-2 text-sm font-medium transition">
          Start Free Trial
        </button>
      </div>
    </header>
  );
};

export default Header;
