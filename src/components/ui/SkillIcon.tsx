interface SkillIconProps {
  src: string;
}

export function SkillIcon({ src }: SkillIconProps) {
  return (
    <span
      aria-hidden
      className="inline-block h-5 w-5 shrink-0 bg-foreground"
      style={{
        maskImage: `url("${src}")`,
        WebkitMaskImage: `url("${src}")`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
      }}
    />
  );
}
