import { Card } from "@/components/ui/card";
import { GitCommit, GitPullRequest, MessageSquare } from "lucide-react";

const ActivityTimeline = () => {
  const activities = [
    {
      type: "commit",
      repo: "node-opcua/node-opcua-alt",
      message: "Created 3 commits in 1 repository",
      date: "Oct 15",
      details: "+256 -4 lines • 6 comments",
      icon: <GitCommit className="w-4 h-4" />,
    },
    {
      type: "pr",
      repo: "eclipse-thingweb/node-wot",
      message: "Created a pull request that received 6 comments",
      date: "Oct 15",
      details: "chore(binding-opcua): fix application/octet-stream encoding/decoding #...",
      icon: <GitPullRequest className="w-4 h-4" />,
    },
    {
      type: "pr",
      repo: "eclipse-thingweb/node-wot",
      message: "Reviewed 1 pull request in 1 repository",
      date: "Oct 17",
      details: "chore(binding-opcua): fix application/octet-stream encoding/decoding #...",
      icon: <MessageSquare className="w-4 h-4" />,
    },
    {
      type: "issue",
      repo: "eclipse-thingweb/node-wot",
      message: "Created an issue that received 1 comment",
      date: "Oct 15",
      details: "Hard to find typescript error in tests - and proposal",
      icon: <MessageSquare className="w-4 h-4" />,
    },
  ];

  return (
    <Card className="p-6 bg-card border-github-border">
      <h3 className="text-base font-semibold text-foreground mb-4">Contribution activity</h3>
      <div className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-3">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    {activity.message}{" "}
                    <a href="#" className="text-primary hover:underline font-semibold">
                      {activity.repo}
                    </a>
                  </p>
                  {activity.details && (
                    <p className="text-xs text-muted-foreground mt-1">{activity.details}</p>
                  )}
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="mt-6 text-sm text-primary hover:underline">Show more activity</button>
    </Card>
  );
};

export default ActivityTimeline;
