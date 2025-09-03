import { LiveCallsMonitor } from "../../components/LiveCalls/LiveCallsMonitor";
import { Header } from "../../components/Header/Header";
import { Sidebar } from "../../components/Sidebar/Sidebar";

export default function CallsPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#1E1E1E] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6">
          <LiveCallsMonitor />
        </main>
      </div>
    </div>
  );
}