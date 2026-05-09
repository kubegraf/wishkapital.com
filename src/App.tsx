import TopBar from "./components/TopBar";
import DashboardHero from "./components/DashboardHero";
import GoalStories from "./components/GoalStories";
import AutoInvest from "./components/AutoInvest";
import AdvisorRail from "./components/AdvisorRail";
import FeeTable from "./components/FeeTable";
import OpenAccount from "./components/OpenAccount";
import LegalLayer from "./components/LegalLayer";

export default function App() {
  return (
    <div className="min-h-screen paper-grain text-ink">
      <TopBar />
      <main>
        <DashboardHero />
        <GoalStories />
        <AutoInvest />
        <AdvisorRail />
        <FeeTable />
        <OpenAccount />
      </main>
      <LegalLayer />
    </div>
  );
}
