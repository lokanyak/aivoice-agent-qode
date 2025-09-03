import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Plus,
  Search,
  Filter,
  Bot,
  Play,
  Pause,
  Settings,
  Trash2,
  Copy,
  Edit3,
} from "lucide-react";

function AgentCard({ agent }) {
  const statusColors = {
    active:
      "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800",
    draft:
      "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 border-yellow-200 dark:border-yellow-800",
    paused:
      "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-600",
    archived:
      "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800",
  };

  const statusIcons = {
    active: Play,
    draft: Edit3,
    paused: Pause,
    archived: Trash2,
  };

  const StatusIcon = statusIcons[agent.status] || Edit3;

  return (
    <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg dark:hover:shadow-none dark:hover:ring-2 dark:hover:ring-gray-600 transition-all duration-200 group">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
            <Bot className="text-orange-600 dark:text-orange-400" size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono text-lg">
              {agent.name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              {agent.languages?.join(", ") || "English"}
            </p>
          </div>
        </div>
        <div
          className={`px-3 py-1 rounded-lg border text-xs font-medium flex items-center space-x-1 ${statusColors[agent.status]}`}
        >
          <StatusIcon size={12} />
          <span className="capitalize">{agent.status}</span>
        </div>
      </div>

      {/* Description */}
      {agent.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 font-jetbrains-mono line-clamp-2">
          {agent.description}
        </p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">
            Total Calls
          </p>
          <p className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            {agent.total_calls || 0}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">
            Today
          </p>
          <p className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            {agent.calls_today || 0}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">
            Last Call
          </p>
          <p className="text-xs font-medium text-gray-700 dark:text-gray-300 font-jetbrains-mono">
            {agent.last_call
              ? formatDistanceToNow(new Date(agent.last_call))
              : "Never"}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button className="flex-1 py-2 px-3 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors font-jetbrains-mono text-sm font-medium">
          Edit
        </button>
        <button
          className="py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          title="Clone"
        >
          <Copy size={14} />
        </button>
        <button
          className="py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          title="Settings"
        >
          <Settings size={14} />
        </button>
        {agent.status === "active" ? (
          <button
            className="py-2 px-3 bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400 rounded-lg hover:bg-yellow-200 dark:hover:bg-yellow-800 transition-colors"
            title="Pause"
          >
            <Pause size={14} />
          </button>
        ) : (
          <button
            className="py-2 px-3 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
            title="Activate"
          >
            <Play size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export function AgentsList() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch agents
  const {
    data: agentsData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["agents", statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter !== "all") {
        params.append("status", statusFilter);
      }

      const response = await fetch(`/api/agents?${params}`);
      if (!response.ok) {
        throw new Error("Failed to fetch agents");
      }
      return response.json();
    },
    refetchInterval: 30000,
  });

  // Filter agents by search query
  const filteredAgents =
    agentsData?.agents?.filter(
      (agent) =>
        agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        agent.description?.toLowerCase().includes(searchQuery.toLowerCase()),
    ) || [];

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <p className="text-red-800 dark:text-red-200 font-jetbrains-mono">
            Failed to load agents. Please try refreshing the page.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            Agents
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 font-jetbrains-mono">
            Manage your voice calling agents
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

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500"
              size={20}
            />
            <input
              type="text"
              placeholder="Search agents by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono"
            />
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="text-gray-400 dark:text-gray-500" size={20} />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="paused">Paused</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Agents Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="animate-pulse">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                  <div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                  </div>
                </div>
                <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                <div className="flex space-x-2">
                  <div className="flex-1 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredAgents.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAgents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>

          {/* Stats Summary */}
          <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  {filteredAgents.length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Total Agents
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600 dark:text-green-400 font-jetbrains-mono">
                  {filteredAgents.filter((a) => a.status === "active").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Active
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 font-jetbrains-mono">
                  {filteredAgents.filter((a) => a.status === "draft").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Draft
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  {filteredAgents.filter((a) => a.status === "paused").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                  Paused
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <Bot className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
            {searchQuery || statusFilter !== "all"
              ? "No matching agents found"
              : "No agents created yet"}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 font-jetbrains-mono">
            {searchQuery || statusFilter !== "all"
              ? "Try adjusting your search or filter criteria."
              : "Create your first AI voice agent to get started."}
          </p>
          <button className="flex items-center space-x-2 bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors font-jetbrains-mono mx-auto">
            <Plus size={20} />
            <span>Create Your First Agent</span>
          </button>
        </div>
      )}
    </div>
  );
}

// Helper function
function formatDistanceToNow(date) {
  const now = new Date();
  const diffInMs = now - date;
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));

  if (diffInMinutes < 1) return "Just now";
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  return `${diffInDays}d ago`;
}
