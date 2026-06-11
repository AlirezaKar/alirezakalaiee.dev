import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { contact, profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/ContactIcons";
import { IconLink } from "@/components/ui/IconLink";

export function Sidebar() {
  return (
    <aside className="flex flex-col gap-6">
      <div className="overflow-hidden rounded-sm border border-border">
        <Image
          src={profile.image}
          alt={profile.name}
          width={240}
          height={320}
          priority
          className="h-auto w-full object-cover object-top"
          sizes="(max-width: 1024px) 200px, 240px"
        />
      </div>

      <div className="space-y-2">
        <h1 className="text-xl font-normal text-foreground">{profile.name}</h1>
        <p className="text-sm leading-relaxed text-muted">{profile.headline}</p>
        <p className="text-sm text-muted">{profile.location}</p>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-normal text-foreground underline decoration-foreground underline-offset-4">
          Contact Info
        </h2>
        <div className="flex flex-col gap-2">
          <IconLink href={contact.linkedin} icon={LinkedInIcon} external>
            LinkedIn
          </IconLink>
          <IconLink href={contact.github} icon={GitHubIcon} external>
            GitHub
          </IconLink>
          <IconLink href={`tel:${contact.phone}`} icon={Phone}>
            {contact.phone}
          </IconLink>
          <IconLink href={`mailto:${contact.email}`} icon={Mail}>
            {contact.email}
          </IconLink>
        </div>
      </div>
    </aside>
  );
}
