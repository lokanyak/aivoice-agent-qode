import { useState, useEffect } from "react";
import {
  Home,
  Bot,
  Phone,
  BarChart3,
  BookOpen,
  Cpu,
  Wrench,
  Settings,
  Circle,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: Home, href: "/" },
  { name: "Agents", icon: Bot, href: "/agents" },
  { name: "Live Calls", icon: Phone, href: "/calls" },
  { name: "Analytics", icon: BarChart3, href: "/analytics" },
  { name: "Knowledge", icon: BookOpen, href: "/knowledge" },
  { name: "Providers", icon: Cpu, href: "/providers" },
  { name: "Tools", icon: Wrench, href: "/tools" },
  { name: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar() {
  const [currentPath, setCurrentPath] = useState("/");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentPath(window.location.pathname);

      // Listen for navigation changes
      const handlePopState = () => {
        setCurrentPath(window.location.pathname);
      };

      window.addEventListener("popstate", handlePopState);
      return () => window.removeEventListener("popstate", handlePopState);
    }
  }, []);

  return (
    <div className="w-64 bg-white dark:bg-[#262626] border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
            <Bot className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            VocalCraft
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive =
              currentPath === item.href ||
              (item.href !== "/" && currentPath.startsWith(item.href));

            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    // Update current path on click for immediate feedback
                    setCurrentPath(item.href);
                  }}
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200"
                      : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
                >
                  <item.icon size={18} />
                  <span className="font-jetbrains-mono">{item.name}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Status indicators */}
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider font-jetbrains-mono mb-3">
            System Status
          </h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Circle className="w-2 h-2 text-green-500 fill-current" />
              <span className="text-xs text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                All Systems Operational
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Circle className="w-2 h-2 text-green-500 fill-current" />
              <span className="text-xs text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                3 Active Agents
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Circle className="w-2 h-2 text-orange-500 fill-current" />
              <span className="text-xs text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                1 Call in Progress
              </span>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
