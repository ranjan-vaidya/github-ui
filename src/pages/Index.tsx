import { useState, useEffect } from "react";
import ProfileHeader from "@/components/ProfileHeader";
import ProfileSidebar from "@/components/ProfileSidebar";
import StatsCard from "@/components/StatsCard";
import AchievementBadges from "@/components/AchievementBadges";
import ContributionGraph from "@/components/ContributionGraph";
import PinnedRepos from "@/components/PinnedRepos";
import ActivityTimeline from "@/components/ActivityTimeline";
import { useToast } from "@/hooks/use-toast";
import { Menu, X } from "lucide-react";

interface GitHubUser {
  avatar_url: string;
  name: string;
  login: string;
  bio: string;
  followers: number;
  following: number;
  location: string;
  blog: string;
  public_repos: number;
}

const Index = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const response = await fetch("https://api.github.com/users/shreeramk");
      if (!response.ok) throw new Error("Failed to fetch user data");
      
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error("Error fetching user data:", error);
      toast({
        title: "Error",
        description: "Failed to load user data. Using fallback data.",
        variant: "destructive",
      });
      
      // Fallback user data
      setUser({
        avatar_url: "https://avatars.githubusercontent.com/u/1234567",
        name: "Shreeram K",
        login: "shreeramk",
        bio: "Full Stack Developer | Open Source Enthusiast",
        followers: 256,
        following: 323,
        location: "India",
        blog: "https://example.com",
        public_repos: 97,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-github-border bg-github-canvas">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                {/* Left Section - Logo + Search */}
                <div className="flex items-center gap-3">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
                  </svg>
      
                  {/* Search Input (hidden on small screens) */}
                  <div className="relative hidden sm:block">
                    <input
                      type="search"
                      placeholder="Search or jump to..."
                      className="w-64 px-3 py-1 text-sm bg-secondary border border-github-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
      
                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-4">
                  <button className="text-foreground hover:text-primary transition-colors">Pull requests</button>
                  <button className="text-foreground hover:text-primary transition-colors">Issues</button>
                  <button className="text-foreground hover:text-primary transition-colors">Codespaces</button>
                  <button className="text-foreground hover:text-primary transition-colors">Marketplace</button>
                </div>
      
                {/* Mobile Menu Toggle */}
                <button
                  className="md:hidden text-foreground"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
      
              {/* Mobile Menu Dropdown */}
              {isMenuOpen && (
                <div className="md:hidden border-t border-github-border mt-2 pb-3 space-y-2">
                  <input
                    type="search"
                    placeholder="Search or jump to..."
                    className="w-full px-3 py-2 text-sm bg-secondary border border-github-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <div className="flex flex-col gap-2 mt-2">
                    <button className="text-left text-foreground hover:text-primary transition-colors">Pull requests</button>
                    <button className="text-left text-foreground hover:text-primary transition-colors">Issues</button>
                    <button className="text-left text-foreground hover:text-primary transition-colors">Codespaces</button>
                    <button className="text-left text-foreground hover:text-primary transition-colors">Marketplace</button>
                  </div>
                </div>
              )}
            </div>
          </header>

      {/* Profile Navigation */}
      <div className="border-b border-github-border">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <ProfileHeader
            activeTab={activeTab}
            onTabChange={setActiveTab}
            repoCount={user.public_repos}
            starCount={868}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <aside className="lg:col-span-3">
            <ProfileSidebar user={user} />
          </aside>

          {/* Main Content Area */}
          <main className="lg:col-span-9 space-y-6">
            {activeTab === "overview" && (
              <>
                {/* Stats Card */}
                <StatsCard
                  totalStars={210}
                  totalCommits={338}
                  totalIssues={40}
                  contributions={13}
                  currentStreak={0}
                  longestStreak={18}
                />

                {/* Achievement Badges */}
                <div>
                  <h3 className="text-base font-semibold text-foreground mb-4">Achievement Badges</h3>
                  <AchievementBadges />
                </div>

                {/* Contribution Graph */}
                <ContributionGraph username={user.login} />

                {/* Pinned Repos */}
                <PinnedRepos />

                {/* Activity Timeline */}
                <ActivityTimeline />
              </>
            )}

            {activeTab === "repositories" && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Repositories content coming soon...</p>
              </div>
            )}

            {activeTab === "projects" && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Projects content coming soon...</p>
              </div>
            )}

            {activeTab === "packages" && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Packages content coming soon...</p>
              </div>
            )}

            {activeTab === "stars" && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Starred repositories coming soon...</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
