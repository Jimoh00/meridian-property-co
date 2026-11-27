import { cn } from "../../utils"

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  horizontalOnMobile = false,
  repeat = 4,
  ...props
}) {
  return (
    <div
      {...props}
      className={cn(
        "group flex gap-(--gap) overflow-hidden p-8 [--duration:40s] [--gap:1rem]",
        {
          "flex-row": !vertical || horizontalOnMobile,
          "flex-col": vertical && !horizontalOnMobile,
          "sm:flex-col": vertical && horizontalOnMobile,
        },
        className
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            style={{ animationDirection: reverse ? "reverse" : "normal" }}
            className={cn("flex shrink-0 justify-around gap-(--gap)", {
              "animate-marquee flex-row": !vertical || horizontalOnMobile,
              "animate-marquee-vertical flex-col": vertical && !horizontalOnMobile,
              "sm:animate-marquee-vertical sm:flex-col": vertical && horizontalOnMobile,
              "group-hover:[animation-play-state:paused]": pauseOnHover,
            })}
          >
            {children}
          </div>
        ))}
    </div>
  )
}
