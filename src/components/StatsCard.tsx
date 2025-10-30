import { Card } from "@/components/ui/card";

interface StatsCardProps {
  totalStars: number;
  totalCommits: number;
  totalIssues: number;
  contributions: number;
  currentStreak: number;
  longestStreak: number;
}

const StatsCard = ({
  totalStars,
  totalCommits,
  totalIssues,
  contributions,
  currentStreak,
  longestStreak,
}: StatsCardProps) => {
  return (
    <Card className="p-6 bg-card border-github-border">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">GitHub Stats</h3>
        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-xl font-bold text-primary">A</span>
        </div>
      </div>

      <div className="space-y-2 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">⭐ Total Stars Earned:</span>
          <span className="font-semibold text-foreground">{totalStars}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">💬 Total Commits (last year):</span>
          <span className="font-semibold text-foreground">{totalCommits}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">📝 Total Issues:</span>
          <span className="font-semibold text-foreground">{totalIssues}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">📊 Contributed to (last year):</span>
          <span className="font-semibold text-foreground">{contributions}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-github-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-foreground">{totalCommits}</div>
            <div className="text-xs text-muted-foreground mt-1">Total Contributions</div>
            <div className="text-xs text-muted-foreground">Oct 30, 2024 - Present</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-stat-orange">{currentStreak}</div>
            <div className="text-xs text-muted-foreground mt-1">Current Streak</div>
            <div className="text-xs text-muted-foreground">Oct 24</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{longestStreak}</div>
            <div className="text-xs text-muted-foreground mt-1">Longest Streak</div>
            <div className="text-xs text-muted-foreground">Aug 6, 2020 - Aug 25, 2020</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StatsCard;
