import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Mail } from "lucide-react";

interface ClientHeaderProps {
  name: string;
  email?: string;
  image?: string | null;
  imageSize?: number;
  textSize?: string;
}

export default function ClientHeader({
  name,
  email,
  image,
  imageSize = 20,
  textSize = "text-3xl",
}: ClientHeaderProps) {
  return (
    <div className="flex items-center gap-6">
      <Avatar
        className={`h-${imageSize} w-${imageSize} border-4 border-background shadow-sm`}
      >
        <AvatarImage src={image || ""} alt={name} />
        <AvatarFallback className="text-lg bg-primary/10 text-primary">
          {name.charAt(0)}
        </AvatarFallback>
      </Avatar>

      <div className="space-y-1">
        <h1 className={`${textSize} font-bold tracking-tight`}>{name}</h1>
        {email && (
          <div className="flex items-center gap-1.5 text-sm">
            <Mail className="h-4 w-4" />
            {email}
          </div>
        )}
      </div>
    </div>
  );
}
