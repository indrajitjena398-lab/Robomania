import MainHeader from '@/components/MainHeader';
import CompetitionsSection from '@/components/CompetitionsSection';
import AccommodationSection from '@/components/AccommodationSection';

const Event = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <MainHeader />
      <main className="pt-28 md:pt-32">
        <CompetitionsSection />
        <AccommodationSection />
      </main>
    </div>
  );
};

export default Event;
