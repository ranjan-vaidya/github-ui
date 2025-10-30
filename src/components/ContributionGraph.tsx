import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionGraphProps {
  username: string;
}

const ContributionGraph = ({ username }: ContributionGraphProps) => {
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(2025);

  useEffect(() => {
    fetchContributions();
  }, [username, year]);

  const fetchContributions = async () => {
    try {
      setLoading(true);
      
      // Using a proxy service to fetch contribution data
      // GitHub doesn't provide a public API for contribution graphs, so we'll generate mock data
      // In a real application, you would use GitHub's GraphQL API with authentication
      const mockData = generateMockContributions(year);
      setContributions(mockData);
    } catch (error) {
      console.error("Error fetching contributions:", error);
      // Fallback to mock data
      setContributions(generateMockContributions(year));
    } finally {
      setLoading(false);
    }
  };

  const generateMockContributions = (year: number): ContributionDay[] => {
    const contributions: ContributionDay[] = [];
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const count = Math.floor(Math.random() * 15);
      const level = count === 0 ? 0 : count <= 3 ? 1 : count <= 6 ? 2 : count <= 9 ? 3 : 4;
      
      contributions.push({
        date: new Date(d).toISOString().split('T')[0],
        count,
        level: level as 0 | 1 | 2 | 3 | 4,
      });
    }

    return contributions;
  };

  const getContributionColor = (level: number) => {
    const colors = [
      "bg-contribution-0",
      "bg-contribution-1",
      "bg-contribution-2",
      "bg-contribution-3",
      "bg-contribution-4",
    ];
    return colors[level];
  };

  const groupByWeeks = () => {
    const weeks: ContributionDay[][] = [];
    let currentWeek: ContributionDay[] = [];

    contributions.forEach((day, index) => {
      currentWeek.push(day);
      if ((index + 1) % 7 === 0 || index === contributions.length - 1) {
        weeks.push([...currentWeek]);
        currentWeek = [];
      }
    });

    return weeks;
  };

  const weeks = groupByWeeks();
  const totalContributions = contributions.reduce((sum, day) => sum + day.count, 0);

  return (
    <Card className="p-6 bg-card border-github-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">
          {totalContributions} contributions in the last year
        </h3>
        <select
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="px-3 py-1 text-sm bg-secondary border border-github-border rounded text-foreground"
        >
          <option value={2025}>2025</option>
          <option value={2024}>2024</option>
          <option value={2023}>2023</option>
          <option value={2022}>2022</option>
        </select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-32">
          <p className="text-muted-foreground">Loading contributions...</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <div className="inline-flex gap-1">
              {weeks.map((week, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {week.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className={`w-3 h-3 rounded-sm ${getContributionColor(day.level)} hover:ring-2 hover:ring-primary transition-all cursor-pointer`}
                      title={`${day.count} contributions on ${day.date}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 mt-4 text-xs text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`w-3 h-3 rounded-sm ${getContributionColor(level)}`}
              />
            ))}
            <span>More</span>
          </div>
        </>
      )}
    </Card>
  );
};

export default ContributionGraph;
