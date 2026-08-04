import {
  LayoutDashboard,
  NotebookPen,
  FileText,
 Brain,
  MessageSquare,
  BookOpen,
  CalendarDays,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },
    {
      title: "Notes",
      icon: <NotebookPen size={20} />,
      path: "/notes",
    },
    {
      title: "PDF Notes",
      icon: <FileText size={20} />,
      path: "/pdf",
    },
    {
      title: "AI Summary",
      icon: <Brain size={20} />,
      path: "/summary",
    },
    {
      title: "Ask AI",
      icon: <MessageSquare size={20} />,
      path: "/ask-ai",
    },
    {
      title: "Quiz",
      icon: <BookOpen size={20} />,
      path: "/quiz",
    },
    {
      title: "Study Planner",
      icon: <CalendarDays size={20} />,
      path: "/planner",
    },
    {
      title: "Settings",
      icon: <Settings size={20} />,
      path: "/settings",
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2 rounded-lg"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed lg:static top-0 left-0 z-50
        h-screen w-64 bg-white shadow-xl
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}
      >
        {/* Logo */}
        <div className="h-20 flex items-center justify-center border-b">
          <h1 className="text-2xl font-bold text-blue-600">
            LearnAI
          </h1>
        </div>

        {/* Menu */}
        <nav className="mt-6 px-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.title}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl mb-2 transition-all
                ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              {item.icon}
              {item.title}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-6 w-full px-4">
          <button className="w-full flex items-center gap-3 p-3 rounded-xl text-red-500 hover:bg-red-50">
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;