import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import RecentNotes from "../components/RecentNotes";
import QuickActions from "../components/QuickActions";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-purple-900">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Continue your learning journey.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

            <StatCard title="Total Notes" value="18" />
            <StatCard title="AI Chats" value="41" />
            <StatCard title="PDFs" value="7" />
            <StatCard title="Quizzes" value="23" />

          </div>

          <RecentNotes />

          <QuickActions />

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
