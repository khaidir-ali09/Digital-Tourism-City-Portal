import WelcomeExperience from '@/components/features/WelcomeExperience';
import HeroSection from '@/components/features/HeroSection';
import HighlightStats from '@/components/features/HighlightStats';
import WhyVisit from '@/components/features/WhyVisit';
import Storytelling from '@/components/features/Storytelling';
import HistoryTimeline from '@/components/features/HistoryTimeline';
import CultureSection from '@/components/features/CultureSection';
import CulinaryList from '@/components/features/CulinaryList';
import DestinationDirectory from '@/components/features/DestinationDirectory';
import InteractiveMap from '@/components/features/InteractiveMap';
import TripPlanner from '@/components/features/TripPlanner';
import DynamicRecommendation from '@/components/features/DynamicRecommendation';

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-slate-50">
      <WelcomeExperience />
      <HeroSection />
      <HighlightStats />
      <WhyVisit />
      <Storytelling />
      <HistoryTimeline />
      <CultureSection />
      <CulinaryList />
      <DestinationDirectory />
      <InteractiveMap />
      <TripPlanner />
      <DynamicRecommendation />
      
      {/* Nanti di bawah ini ada section User Account, Guide dll */}
      <div className="h-24"></div>
    </main>
  );
}
