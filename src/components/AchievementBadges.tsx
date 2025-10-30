const AchievementBadges = () => {
  const badges = [
    { title: "Beta", color: "bg-purple-500" },
    { title: "Starstruck", color: "bg-yellow-500" },
    { title: "Quickdraw", color: "bg-green-500" },
    { title: "Pair Extraordinaire", color: "bg-blue-500" },
    { title: "Pull Shark", color: "bg-teal-500" },
    { title: "YOLO", color: "bg-red-500" },
    { title: "Arctic Code Vault", color: "bg-cyan-500" },
    { title: "Public Sponsor", color: "bg-pink-500" },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((badge, index) => (
        <div
          key={index}
          className="flex flex-col items-center p-2 bg-card border border-github-border rounded hover:scale-105 transition-transform cursor-pointer"
        >
          <div className={`w-12 h-12 ${badge.color} rounded-full flex items-center justify-center mb-1`}>
            <span className="text-white text-xl">🏆</span>
          </div>
          <span className="text-xs text-muted-foreground text-center">{badge.title}</span>
        </div>
      ))}
    </div>
  );
};

export default AchievementBadges;
