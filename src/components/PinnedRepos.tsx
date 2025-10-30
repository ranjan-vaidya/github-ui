import { Card } from "@/components/ui/card";
import { Star, GitFork } from "lucide-react";

const PinnedRepos = () => {
  const repos = [
    {
      name: "node-opcua/node-opcua",
      description: "Node.js full framework for the OPC-UA protocol with TypeScript and Node.js",
      language: "TypeScript",
      stars: "1.4k",
      forks: "622",
      visibility: "Public",
    },
    {
      name: "eclipse-thingweb/node-wot",
      description: "A fast and extensible framework to connect any device as a Web of Things with TypeScript.",
      language: "TypeScript",
      stars: "173",
      forks: "82",
      visibility: "Public",
    },
    {
      name: "node-opcua/node-opcua",
      description: "Tools for bringing opcua to node-wot.",
      language: "TypeScript",
      stars: "1.4k",
      forks: "622",
      visibility: "Public",
    },
    {
      name: "eclipse-thingweb/node-wot",
      description: "Repository for testing and development",
      language: "TypeScript",
      stars: "173",
      forks: "82",
      visibility: "Public",
    },
  ];

  return (
    <div>
      <h3 className="text-base font-semibold text-foreground mb-4">Pinned</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {repos.map((repo, index) => (
          <Card key={index} className="p-4 bg-card border-github-border hover:border-primary/50 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-muted-foreground" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
                </svg>
                <a href="#" className="text-sm font-semibold text-primary hover:underline">
                  {repo.name}
                </a>
              </div>
              <span className="px-2 py-0.5 text-xs border border-github-border rounded-full text-muted-foreground">
                {repo.visibility}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{repo.description}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                {repo.language}
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} />
                {repo.stars}
              </div>
              <div className="flex items-center gap-1">
                <GitFork size={14} />
                {repo.forks}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PinnedRepos;
