export const AchievementsBar = () => {
  const achievements = [
    "#1 Trending Song in Kenya",
    "50M+ Streams Produced", 
    "Studio of Choice for A-List Artists",
    "GRAMMY-Nominated Engineering",
    "Platinum-Certified Hits",
    "East Africa's Premier Studio",
  ];

  return (
    <section className="bg-card/30 backdrop-blur-sm border-y border-border/30 py-4 overflow-hidden">
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...achievements, ...achievements].map((achievement, index) => (
            <div key={index} className="flex items-center mx-8">
              <div className="w-2 h-2 rounded-full bg-primary mr-4 flex-shrink-0" />
              <span className="text-lg font-semibold text-foreground/90">
                {achievement}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};