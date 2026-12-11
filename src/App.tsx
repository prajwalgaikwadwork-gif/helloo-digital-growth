import { ArrowUpRight, BarChart3, ChartNoAxesCombined, MousePointerClick, Workflow } from "lucide-react";
import { PrismaHero } from "@/components/ui/prisma-hero";

const services = [
  {
    icon: MousePointerClick,
    title: "Meta Ads",
    text: "Campaign planning, creative testing and lead-generation journeys across Facebook and Instagram.",
    detail: "Paid social",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Google Ads",
    text: "Search intent, keyword strategy and conversion-focused campaigns built around business goals.",
    detail: "Paid search",
  },
  {
    icon: Workflow,
    title: "Marketing automation",
    text: "Connect forms, spreadsheets and follow-up workflows so good leads do not get lost.",
    detail: "Connected workflows",
  },
  {
    icon: BarChart3,
    title: "Analytics & tracking",
    text: "Make campaign activity easier to understand with clean measurement and useful reporting.",
    detail: "Measurement",
  },
];

const projects = [
  { code: "A", name: "Meta lead generation", description: "Audience research, creative concepts, campaign structure and a conversion-focused landing page.", status: "In progress", href: "#contact" },
  { code: "B", name: "Google Search campaign", description: "Keyword mapping, search ad copy, landing page relevance and conversion measurement.", status: "Planned", href: "#contact" },
  { code: "C", name: "Lead automation system", description: "A practical workflow connecting website enquiries, Google Sheets and follow-up notifications.", status: "In progress", href: "#contact" },
  { code: "D", name: "CFI industrial marketing", description: "A B2B marketing case study focused on industrial products and qualified enquiries.", status: "Planned", href: "#contact" },
];

function App() {
  return (
    <main>
      <PrismaHero />

      <section id="services" className="bg-[#F5F6F3] px-5 py-24 text-[#123538] sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-8 border-b border-[#C9D9D5] pb-10 md:grid-cols-[1fr_0.65fr] md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#007880]">What we work on</p>
              <h2 className="max-w-[720px] font-display text-4xl font-semibold leading-[1.02] tracking-[-0.065em] sm:text-6xl">Good marketing connects every part of the journey.</h2>
            </div>
            <p className="max-w-[430px] text-sm leading-7 text-[#5B7372]">From the first click to the follow-up, we bring channels and systems together around a clear business objective.</p>
          </div>
          <div className="mt-5 grid divide-y divide-[#C9D9D5] md:grid-cols-2 md:divide-x md:divide-y-0">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article key={service.title} className={`group flex gap-5 py-8 md:px-8 ${index % 2 === 0 ? "md:pl-0" : ""} ${index < 2 ? "md:border-b md:border-[#C9D9D5]" : ""}`}>
                  <div className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#A9C8C2] text-[#007880] transition-colors group-hover:bg-[#007880] group-hover:text-white"><Icon size={20} strokeWidth={1.7} /></div>
                  <div>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#007880]">{service.detail}</p>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em]">{service.title}</h3>
                    <p className="mt-2 max-w-[440px] text-sm leading-6 text-[#5B7372]">{service.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="work" className="bg-[#E7F0EC] px-5 py-24 text-[#123538] sm:px-8 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#007880]">The workbench</p>
              <h2 className="max-w-[650px] font-display text-4xl font-semibold leading-[1.02] tracking-[-0.065em] sm:text-6xl">Real projects. Clear thinking. Honest results.</h2>
            </div>
            <p className="max-w-[350px] text-sm leading-7 text-[#5B7372]">Each project will show the brief, the build, the tools used and what the data actually tells us.</p>
          </div>
          <div className="border-t border-[#B7CCC6]">
            {projects.map((project) => (
              <a key={project.code} href={project.href} className="group grid gap-4 border-b border-[#B7CCC6] py-7 transition-colors hover:bg-white/40 md:grid-cols-[70px_0.9fr_1.4fr_130px_24px] md:items-center md:px-4">
                <span className="font-display text-sm font-semibold text-[#007880]">{project.code}</span>
                <h3 className="font-display text-xl font-semibold tracking-[-0.04em] sm:text-2xl">{project.name}</h3>
                <p className="max-w-[520px] text-sm leading-6 text-[#5B7372]">{project.description}</p>
                <span className="w-fit rounded-full border border-[#AFC7C0] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#55716C]">{project.status}</span>
                <ArrowUpRight className="text-[#007880] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={19} />
              </a>
            ))}
          </div>
          <p className="mt-5 text-xs leading-5 text-[#6B807B]">Project statuses describe the current portfolio build. No client performance claims are implied.</p>
        </div>
      </section>

      <section id="approach" className="bg-[#F5F6F3] px-5 py-24 text-[#123538] sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#007880]">How we think</p>
            <h2 className="font-display text-4xl font-semibold leading-[1.02] tracking-[-0.065em] sm:text-5xl">Strategy first. Execution with purpose.</h2>
            <p className="mt-5 max-w-[390px] text-sm leading-7 text-[#5B7372]">A practical approach that makes the work visible, measurable and easier to improve.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {[{ n: "01", t: "Understand", d: "Define the audience, business goal and the real problem to solve." }, { n: "02", t: "Plan", d: "Choose the right channel, message, journey and success measures." }, { n: "03", t: "Build", d: "Set up campaigns, landing pages, tracking and useful automations." }, { n: "04", t: "Learn", d: "Review the evidence, identify friction and improve the next iteration." }].map((item) => (
              <div key={item.n} className="border-t border-[#9BBAB2] pt-4">
                <span className="text-xs font-bold text-[#007880]">{item.n}</span>
                <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.04em]">{item.t}</h3>
                <p className="mt-2 max-w-[330px] text-sm leading-6 text-[#5B7372]">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#092E32] px-5 py-20 text-[#F5F6F3] sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#9FCBC5]">Start a conversation</p>
            <h2 className="max-w-[760px] font-display text-4xl font-semibold leading-[1.02] tracking-[-0.065em] sm:text-6xl">Have a growth challenge? Let’s make a plan.</h2>
            <p className="mt-5 max-w-[500px] text-sm leading-7 text-[#C2D9D4]">This is a portfolio demonstration. Replace the demo contact details before publishing.</p>
          </div>
          <a href="mailto:hello@example.com?subject=HELLO%20Digital%20Growth%20Enquiry" className="inline-flex w-fit items-center gap-4 border-b border-[#8AD6CD] pb-3 text-lg font-semibold text-white transition-colors hover:text-[#BCE5DD]">Email the team <ArrowUpRight size={20} /></a>
        </div>
      </section>
      <footer className="flex flex-col justify-between gap-3 bg-[#062326] px-5 py-6 text-xs text-[#A9C9C4] sm:flex-row sm:px-8 lg:px-12">
        <span><strong className="font-semibold text-white">HELLO Digital Growth</strong> · Powered by HELLO Online Store</span>
        <span>© {new Date().getFullYear()} · Portfolio demonstration</span>
      </footer>
    </main>
  );
}

export default App;
