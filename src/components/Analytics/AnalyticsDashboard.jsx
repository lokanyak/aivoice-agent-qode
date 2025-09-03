import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { 
  TrendingUp, 
  TrendingDown, 
  Phone, 
  Clock, 
  Users, 
  Globe,
  Download,
  Calendar,
  Filter,
  BarChart3
} from "lucide-react";

// Mock analytics data
const mockCallVolumeData = [
  { date: '2024-01-01', calls: 45, completed: 40, failed: 5 },
  { date: '2024-01-02', calls: 52, completed: 48, failed: 4 },
  { date: '2024-01-03', calls: 38, completed: 35, failed: 3 },
  { date: '2024-01-04', calls: 67, completed: 62, failed: 5 },
  { date: '2024-01-05', calls: 71, completed: 68, failed: 3 },
  { date: '2024-01-06', calls: 84, completed: 79, failed: 5 },
  { date: '2024-01-07', calls: 92, completed: 87, failed: 5 },
];

const mockResponseTimeData = [
  { time: '00:00', avgResponseTime: 420, p95ResponseTime: 650 },
  { time: '04:00', avgResponseTime: 380, p95ResponseTime: 580 },
  { time: '08:00', avgResponseTime: 520, p95ResponseTime: 780 },
  { time: '12:00', avgResponseTime: 480, p95ResponseTime: 720 },
  { time: '16:00', avgResponseTime: 440, p95ResponseTime: 680 },
  { time: '20:00', avgResponseTime: 400, p95ResponseTime: 620 },
];

const mockLanguageData = [
  { name: 'Hindi', calls: 145, percentage: 45.3, color: '#f97316' },
  { name: 'English', calls: 112, percentage: 35.0, color: '#3b82f6' },
  { name: 'Odia', calls: 63, percentage: 19.7, color: '#10b981' },
];

const mockAgentPerformanceData = [
  { agent: 'Customer Support', totalCalls: 156, avgDuration: 245, satisfaction: 4.2, containment: 87 },
  { agent: 'Sales Qualifier', totalCalls: 98, avgDuration: 320, satisfaction: 4.5, containment: 78 },
  { agent: 'Appointment Scheduler', totalCalls: 76, avgDuration: 180, satisfaction: 4.7, containment: 92 },
];

const mockHourlyData = [
  { hour: '00', calls: 12 }, { hour: '01', calls: 8 }, { hour: '02', calls: 5 },
  { hour: '03', calls: 3 }, { hour: '04', calls: 7 }, { hour: '05', calls: 15 },
  { hour: '06', calls: 28 }, { hour: '07', calls: 45 }, { hour: '08', calls: 52 },
  { hour: '09', calls: 67 }, { hour: '10', calls: 71 }, { hour: '11', calls: 68 },
  { hour: '12', calls: 74 }, { hour: '13', calls: 69 }, { hour: '14', calls: 65 },
  { hour: '15', calls: 58 }, { hour: '16', calls: 51 }, { hour: '17', calls: 44 },
  { hour: '18', calls: 38 }, { hour: '19', calls: 32 }, { hour: '20', calls: 28 },
  { hour: '21', calls: 22 }, { hour: '22', calls: 18 }, { hour: '23', calls: 15 },
];

function MetricCard({ title, value, change, changeType, icon: Icon, description }) {
  return (
    <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono mb-1">
            {title}
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono mb-2">
            {value}
          </p>
          {change && (
            <div className={`flex items-center space-x-1 ${
              changeType === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}>
              {changeType === 'positive' ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              <span className="text-xs font-medium">{change}</span>
            </div>
          )}
          {description && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-jetbrains-mono">
              {description}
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

function ChartContainer({ title, children, className = "" }) {
  return (
    <div className={`bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700 ${className}`}>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono mb-6">
        {title}
      </h3>
      {children}
    </div>
  );
}

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState('7d');

  // Fetch analytics data (mocked for now)
  const { data: analyticsData, isLoading, error } = useQuery({
    queryKey: ['analytics', timeRange],
    queryFn: async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      return {
        totalCalls: 1247,
        successRate: 87.5,
        avgResponseTime: 450,
        avgCallDuration: 235,
        topLanguage: 'Hindi',
        totalAgents: 3,
        callVolumeData: mockCallVolumeData,
        responseTimeData: mockResponseTimeData,
        languageData: mockLanguageData,
        agentPerformanceData: mockAgentPerformanceData,
        hourlyData: mockHourlyData,
      };
    },
    refetchInterval: 60000, // Refresh every minute
  });

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-48 animate-pulse"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-64 mt-2 animate-pulse"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-24 mb-2"></div>
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-16 mb-2"></div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
          <p className="text-red-800 dark:text-red-200 font-jetbrains-mono">
            Failed to load analytics data. Please try refreshing the page.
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
            Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1 font-jetbrains-mono">
            Monitor performance and insights across your voice agents
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Time Range Selector */}
          <div className="flex items-center space-x-2">
            <Calendar className="text-gray-400 dark:text-gray-500" size={20} />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono"
            >
              <option value="24h">Last 24 Hours</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 3 Months</option>
            </select>
          </div>
          
          {/* Export Button */}
          <button className="flex items-center space-x-2 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors font-jetbrains-mono">
            <Download size={16} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Calls"
          value={analyticsData.totalCalls.toLocaleString()}
          change="+12.5%"
          changeType="positive"
          icon={Phone}
          description="vs previous period"
        />
        <MetricCard
          title="Success Rate"
          value={`${analyticsData.successRate}%`}
          change="+2.3%"
          changeType="positive"
          icon={TrendingUp}
          description="calls completed successfully"
        />
        <MetricCard
          title="Avg Response Time"
          value={`${analyticsData.avgResponseTime}ms`}
          change="-45ms"
          changeType="positive"
          icon={Clock}
          description="first response latency"
        />
        <MetricCard
          title="Avg Call Duration"
          value={formatDuration(analyticsData.avgCallDuration)}
          change="+15s"
          changeType="negative"
          icon={BarChart3}
          description="average call length"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Call Volume Trend */}
        <ChartContainer title="Call Volume Trend">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analyticsData.callVolumeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="date" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
                tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Area
                type="monotone"
                dataKey="completed"
                stackId="1"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="failed"
                stackId="1"
                stroke="#ef4444"
                fill="#ef4444"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>

        {/* Response Time Trends */}
        <ChartContainer title="Response Time Analysis">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analyticsData.responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
                label={{ value: 'ms', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Line
                type="monotone"
                dataKey="avgResponseTime"
                stroke="#f97316"
                strokeWidth={2}
                dot={{ fill: '#f97316', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="p95ResponseTime"
                stroke="#3b82f6"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>

        {/* Language Distribution */}
        <ChartContainer title="Language Distribution">
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.languageData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="calls"
                  label={({ name, percentage }) => `${name} ${percentage}%`}
                >
                  {analyticsData.languageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#374151', 
                    border: 'none', 
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartContainer>

        {/* Hourly Call Pattern */}
        <ChartContainer title="Call Pattern by Hour">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analyticsData.hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
              <XAxis 
                dataKey="hour" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
                tickFormatter={(value) => `${value}:00`}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#6B7280', fontSize: 12 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#374151', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }}
              />
              <Bar
                dataKey="calls"
                fill="#f97316"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* Agent Performance Table */}
      <ChartContainer title="Agent Performance">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Agent
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Total Calls
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Avg Duration
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Satisfaction
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Containment
                </th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.agentPerformanceData.map((agent, index) => (
                <tr key={index} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="py-3 px-4 font-jetbrains-mono text-gray-900 dark:text-gray-100">
                    {agent.agent}
                  </td>
                  <td className="py-3 px-4 font-jetbrains-mono text-gray-600 dark:text-gray-400">
                    {agent.totalCalls}
                  </td>
                  <td className="py-3 px-4 font-jetbrains-mono text-gray-600 dark:text-gray-400">
                    {formatDuration(agent.avgDuration)}
                  </td>
                  <td className="py-3 px-4 font-jetbrains-mono">
                    <span className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-xs">
                      ⭐ {agent.satisfaction}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-jetbrains-mono">
                    <div className="flex items-center space-x-2">
                      <div className="w-12 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-orange-500 h-2 rounded-full" 
                          style={{ width: `${agent.containment}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {agent.containment}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartContainer>
    </div>
  );
}