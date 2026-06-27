import { PadelCourt } from "@/components/brand/PadelCourt";

/** Atmospheric depth layer behind app content: a faint floodlit court in perspective
 * plus drifting light haze. Gives the app a multi-surface, dimensional feel. */
export function AmbientCourt() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* drifting floodlight haze */}
      <div className="absolute -top-40 left-1/3 h-[70vh] w-[70vh] rounded-full bg-blue/8 blur-[140px] animate-drift" />
      <div className="absolute bottom-[-20vh] right-[-10vw] h-[60vh] w-[60vh] rounded-full bg-teal/6 blur-[140px] animate-drift" style={{ animationDelay: "-8s" }} />
      {/* court in perspective, very faint, anchored bottom-right */}
      <div
        className="absolute -bottom-24 -right-24 w-[80vw] max-w-[900px] opacity-[0.06]"
        style={{ transform: "perspective(1200px) rotateX(58deg) rotateZ(-12deg)" }}
      >
        <PadelCourt glow={false} />
      </div>
      {/* faint top grid line texture */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at 50% 0%, black, transparent 70%)",
        }}
      />
    </div>
  );
}
