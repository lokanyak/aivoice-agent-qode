import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { 
  Phone, 
  PhoneCall, 
  Clock, 
  Volume2, 
  Mic, 
  MicOff,
  Users,
  Activity,
  Play,
  Pause,
  MoreHorizontal,
  Filter,
  Search,
  Headphones,
  MessageSquare
} from "lucide-react";

function CallStatusBadge({ status }) {
  const statusConfig = {
    'in_progress': {
      color: 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 border-green-200 dark:border-green-800',
      icon: Phone,
      pulse: true
    },
    'completed': {
      color: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-gray-600',
      icon: PhoneCall,
      pulse: false
    },
    'failed': {
      color: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800',
      icon: PhoneCall,
      pulse: false
    }
  };

  const config = statusConfig[status] || statusConfig['completed'];
  const StatusIcon = config.icon;

  return (
    <div className={`px-3 py-1 rounded-full border text-xs font-medium flex items-center space-x-1 ${config.color}`}>
      <StatusIcon size={12} className={config.pulse ? 'animate-pulse' : ''} />
      <span className="capitalize">{status.replace('_', ' ')}</span>
    </div>
  );
}

function LanguageBadge({ language }) {
  const languageConfig = {
    'hi-IN': { flag: '🇮🇳', name: 'Hindi' },
    'or-IN': { flag: '🇮🇳', name: 'Odia' },
    'en-IN': { flag: '🇮🇳', name: 'English' }
  };

  const config = languageConfig[language] || { flag: '🌐', name: language };

  return (
    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs font-medium">
      {config.flag} {config.name}
    </span>
  );
}

function CallCard({ call, onAction }) {
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (call.status === 'in_progress') {
      const interval = setInterval(() => {
        const now = new Date();
        const started = new Date(call.started_at);
        setDuration(Math.floor((now - started) / 1000));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [call.status, call.started_at]);

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isActive = call.status === 'in_progress';

  return (
    <div className={`bg-white dark:bg-[#262626] rounded-xl p-6 border ${
      isActive 
        ? 'border-green-200 dark:border-green-800 ring-2 ring-green-100 dark:ring-green-900' 
        : 'border-gray-200 dark:border-gray-700'
    } hover:shadow-lg dark:hover:shadow-none transition-all duration-200`}>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 ${
            isActive 
              ? 'bg-green-100 dark:bg-green-900' 
              : 'bg-gray-100 dark:bg-gray-700'
          } rounded-lg flex items-center justify-center`}>
            {isActive && <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>}
            <Phone className={`${
              isActive 
                ? 'text-green-600 dark:text-green-400' 
                : 'text-gray-500 dark:text-gray-400'
            }`} size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
              {call.agent_name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              {call.caller_number}
            </p>
          </div>
        </div>
        <CallStatusBadge status={call.status} />
      </div>

      {/* Call Details */}
      <div className="grid grid-cols-3 gap-4 mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">Duration</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
            {isActive ? formatDuration(duration) : formatDuration(call.duration_seconds || 0)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">Language</p>
          <div className="flex justify-center mt-1">
            <LanguageBadge language={call.language} />
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">Direction</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono capitalize">
            {call.call_direction}
          </p>
        </div>
      </div>

      {/* Live Transcript Preview */}
      {isActive && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Activity className="text-blue-600 dark:text-blue-400" size={14} />
            <span className="text-xs font-medium text-blue-800 dark:text-blue-200 font-jetbrains-mono">
              Live Transcript
            </span>
          </div>
          <p className="text-sm text-blue-700 dark:text-blue-300 font-jetbrains-mono italic">
            "Hello, I need help with my account settings..."
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex space-x-2">
        {isActive ? (
          <>
            <button 
              onClick={() => onAction('listen', call.id)}
              className="flex-1 py-2 px-3 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors font-jetbrains-mono text-sm font-medium flex items-center justify-center space-x-1"
            >
              <Headphones size={14} />
              <span>Listen</span>
            </button>
            <button 
              onClick={() => onAction('whisper', call.id)}
              className="flex-1 py-2 px-3 bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-400 rounded-lg hover:bg-orange-200 dark:hover:bg-orange-800 transition-colors font-jetbrains-mono text-sm font-medium flex items-center justify-center space-x-1"
            >
              <MessageSquare size={14} />
              <span>Whisper</span>
            </button>
            <button 
              onClick={() => onAction('transfer', call.id)}
              className="py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors" title="Transfer"
            >
              <Users size={14} />
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => onAction('view', call.id)}
              className="flex-1 py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-jetbrains-mono text-sm font-medium"
            >
              View Details
            </button>
            <button 
              onClick={() => onAction('transcript', call.id)}
              className="py-2 px-3 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors font-jetbrains-mono text-sm font-medium"
            >
              Transcript
            </button>
          </>
        )}
        <button 
          onClick={() => onAction('more', call.id)}
          className="py-2 px-3 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors" title="More options"
        >
          <MoreHorizontal size={14} />
        </button>
      </div>
    </div>
  );
}

export function LiveCallsMonitor() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch calls with real-time updates
  const { data: callsData, isLoading, error } = useQuery({
    queryKey: ['calls', statusFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') {
        params.append('status', statusFilter);
      }
      params.append('limit', '20');
      
      const response = await fetch(`/api/calls?${params}`);
      if (!response.ok) {
        throw new Error('Failed to fetch calls');
      }
      return response.json();
    },
    refetchInterval: 5000, // Refetch every 5 seconds for real-time updates
  });

  // Filter calls by search query
  const filteredCalls = callsData?.calls?.filter(call =>
    call.agent_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    call.caller_number?.includes(searchQuery) ||
    call.call_sid?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const activeCalls = filteredCalls.filter(call => call.status === 'in_progress');
  const completedCalls = filteredCalls.filter(call => call.status !== 'in_progress');

  const handleCallAction = (action, callId) => {
    console.log(`Action: ${action} for call: ${callId}`);
    // TODO: Implement call actions
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <p className="text-red-800 dark:text-red-200 font-jetbrains-mono">
            Failed to load calls. Please try refreshing the page.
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
            Live Call Monitor
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 font-jetbrains-mono">
            Monitor active calls and view call history
          </p>
        </div>
        
        {/* Live indicator */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              {activeCalls.length} Active Call{activeCalls.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
            <input
              type="text"
              placeholder="Search by agent, caller, or call ID..."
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
            <option value="all">All Calls</option>
            <option value="in_progress">Active</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#262626] rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
              <Phone className="text-green-600 dark:text-green-400" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">Active</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                {activeCalls.length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-[#262626] rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
              <Clock className="text-blue-600 dark:text-blue-400" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">Today</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                {callsData?.calls?.filter(call => {
                  const today = new Date().toDateString();
                  const callDate = new Date(call.started_at).toDateString();
                  return today === callDate;
                }).length || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#262626] rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
              <Activity className="text-orange-600 dark:text-orange-400" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">Avg Duration</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                2m 30s
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#262626] rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
              <Volume2 className="text-purple-600 dark:text-purple-400" size={20} />
            </div>
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono">Languages</p>
              <p className="text-xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Calls Section */}
      {activeCalls.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
              Active Calls ({activeCalls.length})
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {activeCalls.map((call) => (
              <CallCard key={call.id} call={call} onAction={handleCallAction} />
            ))}
          </div>
        </div>
      )}

      {/* Recent Calls Section */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono mb-4">
          Recent Calls
        </h2>
        
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="animate-pulse">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                    <div>
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 mb-2"></div>
                      <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-24"></div>
                    </div>
                  </div>
                  <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded mb-4"></div>
                  <div className="flex space-x-2">
                    <div className="flex-1 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredCalls.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredCalls.slice(0, 12).map((call) => (
              <CallCard key={call.id} call={call} onAction={handleCallAction} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Phone className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
              {searchQuery || statusFilter !== 'all' ? 'No matching calls found' : 'No calls yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              {searchQuery || statusFilter !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Calls will appear here once your agents receive them.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}