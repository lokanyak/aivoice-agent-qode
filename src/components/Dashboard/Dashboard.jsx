import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Bot,
  Phone,
  Clock,
  TrendingUp,
  Play,
  Pause,
  Settings,
  Plus,
  Activity,
  Users,
  DollarSign,
} from "lucide-react";

const mockMetrics = {
  totalAgents: 3,
  activeAgents: 2,
  liveCalls: 1,
  totalCallsToday: 12,
  avgResponseTime: 450,
  costToday: 24.5,
};

const mockAgents = [
  {
    id: 1,
    name: "Customer Support Assistant",
    status: "active",
    language: "Multi-lingual",
    lastCall: "2 mins ago",
    callsToday: 8,
  },
  {
    id: 2,
    name: "Sales Lead Qualifier",
    status: "draft",
    language: "English, Hindi",
    lastCall: "1 hour ago",
    callsToday: 3,
  },
  {
    id: 3,
    name: "Appointment Scheduler",
    status: "paused",
    language: "Multi-lingual",
    lastCall: "30 mins ago",
    callsToday: 1,
  },
];

const mockLiveCalls = [
  {
    id: 1,
    agentName: "Appointment Scheduler",
    callerNumber: "+91 9988776655",
    language: "Odia",
    duration: "2m 15s",
    status: "in_progress",
  },
];

function MetricCard({ title, value, icon: Icon, trend, trendValue }) {
  return (
    <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1 font-jetbrains-mono">
            {value}
          </p>
          {trend && (
            <p
              className={`text-sm mt-2 flex items-center ${
                trend === "up" ? "text-green-600" : "text-red-600"
              }`}
            >
              <TrendingUp
                className={`w-4 h-4 mr-1 ${trend === "down" ? "rotate-180" : ""}`}
              />
              {trendValue}
            </p>
          )}
        </div>
        <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
          <Icon className="text-orange-600 dark:text-orange-400" size={20} />
        </div>
      </div>
    </div>
  );
}

function AgentCard({ agent }) {
  const statusColors = {
    active: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
    draft:
      "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
    paused: "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200",
  };

  return (
    <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <Bot className="text-orange-600 dark:text-orange-400" size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
              {agent.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              {agent.language}
            </p>
          </div>
        </div>
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[agent.status]}`}
        >
          {agent.status}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400 font-jetbrains-mono">
            Last Call:
          </span>
          <span className="text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            {agent.lastCall}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400 font-jetbrains-mono">
            Calls Today:
          </span>
          <span className="text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            {agent.callsToday}
          </span>
        </div>
      </div>

      <div className="flex space-x-2 mt-4">
        <button className="flex-1 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-jetbrains-mono text-sm">
          Edit
        </button>
        <button className="py-2 px-3 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors">
          <Settings size={16} />
        </button>
      </div>
    </div>
  );
}

function LiveCallCard({ call }) {
  return (
    <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700 border-l-4 border-l-orange-500">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
              {call.agentName}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              {call.callerNumber}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
            {call.language}
          </p>
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            {call.duration}
          </p>
        </div>
      </div>

      <div className="flex space-x-2">
        <button className="flex-1 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-jetbrains-mono text-sm">
          Listen
        </button>
        <button className="py-2 px-3 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors font-jetbrains-mono text-sm">
          Whisper
        </button>
      </div>
    </div>
  );
}

export function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch dashboard data using React Query
  const {
    data: dashboardData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["dashboard"],
    queryFn: async () => {
      const response = await fetch("/api/dashboard");
      if (!response.ok) {
        throw new Error("Failed to fetch dashboard data");
      }
      return response.json();
    },
    refetchInterval: 30000, // Refetch every 30 seconds for live data
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 animate-pulse"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-64 mt-2 animate-pulse"></div>
          </div>
          <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded w-32 animate-pulse"></div>
        </div>

        {/* Loading skeleton for metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-[#262626] rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-6"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-32 bg-gray-200 dark:bg-gray-700 rounded-xl"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#262626] rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-6"></div>
                <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
              Dashboard
            </h1>
            <p className="text-red-600 dark:text-red-400 mt-1 font-jetbrains-mono">
              Error loading dashboard data
            </p>
          </div>
          <a
            href="/agents/create"
            className="flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-jetbrains-mono"
          >
            <Plus size={20} />
            <span>Create Agent</span>
          </a>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <p className="text-red-800 dark:text-red-200 font-jetbrains-mono">
            Failed to load dashboard data. Please try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  const { metrics, recentAgents, liveCalls } = dashboardData;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 font-jetbrains-mono">
            {currentTime.toLocaleDateString("en-IN", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "Asia/Kolkata",
            })}
          </p>
        </div>
        <a
          href="/agents/create"
          className="flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-jetbrains-mono"
        >
          <Plus size={20} />
          <span>Create Agent</span>
        </a>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Agents"
          value={metrics.totalAgents}
          icon={Bot}
          trend="up"
          trendValue="+1 this week"
        />
        <MetricCard
          title="Active Calls"
          value={metrics.liveCalls}
          icon={Phone}
        />
        <MetricCard
          title="Avg Response Time"
          value={`${metrics.avgResponseTime}ms`}
          icon={Clock}
          trend={metrics.avgResponseTime < 500 ? "down" : "up"}
          trendValue={
            metrics.avgResponseTime < 500
              ? "Good performance"
              : "Needs optimization"
          }
        />
        <MetricCard
          title="Cost Today"
          value={`₹${metrics.costToday}`}
          icon={DollarSign}
          trend="up"
          trendValue="+12% from yesterday"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agents Overview */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-[#262626] rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                Your Agents
              </h2>
              <button className="text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-jetbrains-mono text-sm">
                View All
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recentAgents.slice(0, 4).map((agent) => (
                <AgentCard
                  key={agent.id}
                  agent={{
                    ...agent,
                    language:
                      agent.languages?.length > 1
                        ? "Multi-lingual"
                        : agent.languages?.[0] || "English",
                    lastCall: agent.lastCall
                      ? formatDistanceToNow(new Date(agent.lastCall), {
                          addSuffix: true,
                        })
                      : "Never",
                    callsToday: agent.callsToday,
                  }}
                />
              ))}
              {recentAgents.length === 0 && (
                <div className="col-span-2 text-center py-8 text-gray-500 dark:text-gray-400">
                  <Bot className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="font-jetbrains-mono text-sm">
                    No agents created yet
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Live Calls & System Status */}
        <div className="space-y-6">
          {/* Live Calls */}
          <div className="bg-white dark:bg-[#262626] rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                Live Calls
              </h2>
              <div className="flex items-center space-x-1">
                <Activity className="w-4 h-4 text-green-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  {liveCalls.length} active
                </span>
              </div>
            </div>
            <div className="space-y-4">
              {liveCalls.map((call) => (
                <LiveCallCard
                  key={call.id}
                  call={{
                    ...call,
                    duration: formatDuration(call.durationSeconds),
                  }}
                />
              ))}
              {liveCalls.length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  <Phone className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="font-jetbrains-mono text-sm">No active calls</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white dark:bg-[#262626] rounded-xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono mb-4">
              Today's Activity
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Total Calls
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  {metrics.totalCallsToday}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Active Agents
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  {metrics.activeAgents} of {metrics.totalAgents}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Languages
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Hindi, Odia, English
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions
function formatDistanceToNow(date, options) {
  const now = new Date();
  const diffInMs = now - date;
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));

  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24)
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
}

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}
