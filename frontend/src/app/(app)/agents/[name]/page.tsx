import TokenUsageCard, { type TokenUsage } from "@/components/agents/TokenUsageCard";

export const instant = false;

const agents: Record<string, { title: string; color: string; usage: TokenUsage }> = {
  claude: {
    title: "Claude",
    color: "#f97316",
    usage: { used: 128400, limit: 500000, inputTokens: 91200, outputTokens: 37200, resetsAt: "2027-01-01T00:00:00+05:30" },
  },
  chatgpt: {
    title: "ChatGPT",
    color: "#10b981",
    usage: { used: 312000, limit: 500000, inputTokens: 220000, outputTokens: 92000, resetsAt: "2027-01-01T00:00:00+05:30" },
  },
  grok: {
    title: "Grok",
    color: "#3b82f6",
    usage: { used: 462000, limit: 500000, inputTokens: 300000, outputTokens: 162000, resetsAt: "2027-01-01T00:00:00+05:30" },
  },
};

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const agent = agents[name];

  if (!agent) return <p className="text-white/60">Agent not found.</p>;

  return (
    <div className="relative -m-6 min-h-[calc(100%+3rem)] overflow-x-clip bg-[#070614] p-6">
       <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -left-[10%] -top-[8%] h-[36rem] w-[36rem] animate-liquid-a bg-gradient-to-br from-indigo-500/70 via-violet-500/60 to-fuchsia-500/65 opacity-65 blur-[110px] motion-reduce:animate-none" />
              <div className="absolute -right-[8%] top-[18%] h-[34rem] w-[34rem] animate-liquid-b bg-gradient-to-tr from-cyan-400/65 via-sky-500/60 to-blue-600/70 opacity-60 blur-[110px] motion-reduce:animate-none" />
              <div className="absolute bottom-[6%] left-[24%] h-[32rem] w-[32rem] animate-liquid-c bg-gradient-to-br from-fuchsia-500/55 via-pink-500/50 to-amber-400/45 opacity-50 blur-[115px] motion-reduce:animate-none" />
              <div className="absolute -bottom-[10%] right-[10%] h-[28rem] w-[28rem] animate-liquid-a bg-gradient-to-tl from-indigo-500/60 to-cyan-400/55 opacity-50 blur-[110px] motion-reduce:animate-none" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_60%)]" />
           </div>
      <h1 className="font-display text-2xl font-bold">{agent.title}</h1>
      <div className="max-w-xl">
        <TokenUsageCard agent={agent.title} color={agent.color} usage={agent.usage} tone="danger" />
      </div>
    </div>
  );
}