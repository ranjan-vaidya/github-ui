import { MapPin, Link as LinkIcon, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProfileSidebarProps {
  user: {
    avatar_url: string;
    name: string;
    login: string;
    bio: string;
    followers: number;
    following: number;
    location: string;
    blog: string;
  };
}

const ProfileSidebar = ({ user }: ProfileSidebarProps) => {
  const achievements = [
    { icon: "🎯", alt: "Achievement 1" },
    { icon: "🏆", alt: "Achievement 2" },
    { icon: "⭐", alt: "Achievement 3" },
    { icon: "🚀", alt: "Achievement 4" },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Picture */}
      <div>
        <img
          src={user.avatar_url}
          alt={user.name}
          className="w-full rounded-full border-2 border-github-border"
        />
      </div>

      {/* Name and Username */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">{user.name}</h1>
        <p className="text-xl text-muted-foreground">{user.login}</p>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <Button variant="secondary" className="flex-1">
          Follow
        </Button>
        <Button variant="secondary" size="icon">
          ❤️
        </Button>
      </div>

      {/* Bio */}
      {user.bio && <p className="text-foreground">{user.bio}</p>}

      {/* Followers */}
      <div className="flex items-center gap-4 text-sm">
        <a href="#" className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
          <Users size={16} />
          <span className="font-semibold text-foreground">{user.followers}</span> followers
        </a>
        <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
          <span className="font-semibold text-foreground">{user.following}</span> following
        </a>
      </div>

      {/* Location and Website */}
      <div className="space-y-2 text-sm">
        {user.location && (
          <div className="flex items-center gap-2 text-foreground">
            <MapPin size={16} className="text-muted-foreground" />
            {user.location}
          </div>
        )}
        {user.blog && (
          <div className="flex items-center gap-2">
            <LinkIcon size={16} className="text-muted-foreground" />
            <a href={user.blog} className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              {user.blog}
            </a>
          </div>
        )}
      </div>

      {/* Achievements */}
      <div>
        <h2 className="text-base font-semibold text-foreground mb-3">Achievements</h2>
        <div className="flex flex-wrap gap-2">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="w-16 h-16 flex items-center justify-center text-3xl bg-card border border-github-border rounded hover:scale-110 transition-transform cursor-pointer"
            >
              {achievement.icon}
            </div>
          ))}
        </div>
      </div>

      {/* Organizations */}
      <div>
        <h2 className="text-base font-semibold text-foreground mb-3">Organizations</h2>
        <div className="flex flex-wrap gap-2">
          <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center text-xs font-bold">
            @
          </div>
        </div>
        <button className="mt-2 text-sm text-muted-foreground hover:text-primary transition-colors">
          Block or Report
        </button>
      </div>
    </div>
  );
};

export default ProfileSidebar;
