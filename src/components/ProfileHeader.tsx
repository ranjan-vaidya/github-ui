import { Button } from "@/components/ui/button";

interface ProfileHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  repoCount: number;
  starCount: number;
}

const ProfileHeader = ({ activeTab, onTabChange, repoCount, starCount }: ProfileHeaderProps) => {
  const tabs = [
    { name: "Overview", id: "overview" },
    { name: "Repositories", id: "repositories", count: repoCount },
    { name: "Projects", id: "projects" },
    { name: "Packages", id: "packages" },
    { name: "Stars", id: "stars", count: starCount },
  ];

  return (
    <div className="border-b border-github-border bg-github-canvas">
      <div className="flex items-center gap-4 px-4 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-2 py-3 px-2 text-sm font-medium whitespace-nowrap transition-colors relative ${
              activeTab === tab.id
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.name}
            {tab.count !== undefined && (
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-secondary text-foreground">
                {tab.count}
              </span>
            )}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-stat-orange rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProfileHeader;
