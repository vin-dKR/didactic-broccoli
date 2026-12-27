import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT } from "@/content/contact";
import { type Cue, type Feature, FEATURED, REST } from "@/content/showcase";
import { DUDHI, GERU, HARA, KAALI, NEEL, PEELI } from "./mural";
import { Row, Send, Tick } from "./Picks";
import { THUMBS } from "./thumbs";

const BIG = FEATURED.length;
const MORE = REST.reduce((n, r) => n + r.ideas.length, 0);
const title = `${BIG} video ideas for Rajeev Kachhap`;
const description = `Every idea has a title, a thumbnail and a hook. ${MORE} more are listed at the end.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

const WRAP = "mx-auto max-w-[1240px] px-4 sm:px-8";
const TALL = "font-tall leading-[0.92] uppercase";
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const Line = ({ cue }: { cue: Cue }) =>
  cue[0] === "see" ? (
    <p className="text-[16.5px] leading-[1.4] text-[#cdbba6]">{cue[1]}</p>
  ) : cue[0] === "you" ? (
    <p className="text-[20px] leading-[1.35] font-bold text-sub">“{cue[1]}”</p>
  ) : (
    <p className="text-[20px] leading-[1.35] font-bold text-white">{cue[1]}: “{cue[2]}”</p>
  );

function Idea({ f, no }: { f: Feature; no: number }) {
  return (
    <article id={f.id} className="scroll-mt-6 lg:grid lg:grid-cols-[minmax(0,1.08fr)_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-12">
      <svg viewBox="0 0 480 270" className="block w-full rounded-xl border-[3px] border-[#17110f]" role="img" aria-label={`Thumbnail for: ${f.title}`}><g id={`t-${f.id}`}>{THUMBS[f.id]}</g></svg>
      <div className="mt-4 lg:col-start-2 lg:row-span-2 lg:mt-0">
        <h3 className="text-[clamp(27px,2.7vw,37px)] leading-[1.08] font-extrabold text-balance"><span className="text-[#b8432a] tabular-nums">{no}.</span> {f.title}</h3>
        <p className="mt-2.5 text-[18.5px] leading-[1.5]">{f.what}</p>
        <div className="mt-4 grid gap-2.5 rounded-xl bg-[#17110f] px-5 pt-3.5 pb-5">
          <h4 className="text-[17px] font-bold text-[#f0764f]">The hook, first 15 seconds</h4>
          {f.hook.map((c) => <Line key={c.join()} cue={c} />)}
        </div>
      </div>
      <div className="mt-4 text-[17.5px] leading-[1.48] lg:mt-5">
        <p><b>Why it fits you:</b> {f.why}</p>
        <p className="mt-1.5"><b>About {rupees(f.cost)}.</b> {f.needs}</p>
        <Tick no={no} title={f.title} />
      </div>
    </article>
  );
}

const Head = ({ children }: { children: string }) => <h2 className={`${TALL} mb-6 text-[clamp(62px,17vw,112px)]`}>{children}</h2>;
const COLOUR = { prank: [GERU, "#fff"], sarkari: [HARA, "#fff"], heart: [PEELI, KAALI], test: [NEEL, "#fff"] } as const;

export default function Page() {
  return (
    <main className="overflow-x-clip pb-24" style={{ background: DUDHI, color: KAALI, colorScheme: "light" }}>
      <header className={`${WRAP} grid items-center gap-x-12 gap-y-6 pt-7 pb-12 lg:grid-cols-[1fr_minmax(0,1.08fr)] lg:pt-12 lg:pb-16`}>
        <div>
          <h1>
            <span className={`${TALL} block text-[clamp(104px,33vw,190px)] whitespace-nowrap lg:text-[clamp(150px,13.4vw,196px)]`}>{BIG} video ideas</span>{" "}
            <span className="mt-2 block text-[clamp(24px,3vw,36px)] leading-[1.1] font-extrabold">for Rajeev Kachhap’s channel</span>
          </h1>
          <p className="mt-3 max-w-[34em] text-[19px] leading-[1.48]">Every idea has a title, a thumbnail and a hook. If you only read three, read the first three. Tick the ones you like and send them to me in one tap.</p>
        </div>
        <nav aria-label="Jump to an idea" className="grid grid-cols-3 gap-2 lg:grid-cols-6">
          {FEATURED.map((f, i) => (
            <a key={f.id} href={`#${f.id}`} aria-label={`${i + 1}. ${f.title}`} className="relative block overflow-hidden rounded-md border-2 border-[#17110f] hover:-rotate-1 hover:scale-[1.04]">
              <svg viewBox="0 0 480 270" className="block w-full" aria-hidden><use href={`#t-${f.id}`} /></svg>
              <span className="absolute right-0 bottom-0 rounded-tl-md bg-[#17110f] px-1.5 text-[15px] leading-[1.35] font-bold text-white tabular-nums">{i + 1}</span>
            </a>
          ))}
          <a href="#more" className="col-span-2 grid place-items-center rounded-md border-2 border-[#17110f] bg-[#17110f] text-[clamp(19px,2vw,26px)] leading-none font-extrabold text-sub hover:bg-black" aria-label={`${MORE} more ideas, by type`}>+{MORE} more</a>
        </nav>
      </header>

      <section className={`${WRAP} grid gap-16 lg:gap-20`}><h2 className="sr-only">Start with these three</h2>{FEATURED.slice(0, 3).map((f, i) => <Idea key={f.id} f={f} no={i + 1} />)}</section>

      <section className={`${WRAP} mt-20 lg:mt-28`}>
        <Head>{`Then these ${BIG - 3}`}</Head>
        <div className="grid gap-16 lg:gap-20">{FEATURED.slice(3).map((f, i) => <Idea key={f.id} f={f} no={i + 4} />)}</div>
      </section>

      <section id="more" className={`${WRAP} mt-20 scroll-mt-6 lg:mt-28`}>
        <Head>{`${MORE} more, by type`}</Head>
        <div className="grid items-start gap-x-12 gap-y-12 lg:grid-cols-2">
          {REST.map((r) => (
            <div key={r.kind}>
              <h3 className="rounded-lg border-[3px] border-[#17110f] px-4 py-2 text-[24px] leading-tight font-extrabold" style={{ background: COLOUR[r.kind][0], color: COLOUR[r.kind][1] }}>{r.name}</h3>
              <ul className="mt-1.5 [&>li:first-child]:border-t-0">{r.ideas.map((i) => <Row key={i.no} {...i} />)}</ul>
            </div>
          ))}
        </div>
      </section>

      <footer className={`${WRAP} mt-20 lg:mt-28`}>
        <Head>Say a number</Head>
        <p className="max-w-[36em] text-[19px] leading-[1.5]">
          Tell me which one you want and I’ll write the full script. <a className="font-bold underline underline-offset-4" href={`https://wa.me/${CONTACT.phone}`} target="_blank" rel="noreferrer">WhatsApp</a>, call <a className="font-bold whitespace-nowrap underline underline-offset-4" href={`tel:+${CONTACT.phone}`}>+91 91429 92036</a>, or mail <a className="font-bold break-words underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
        </p>
        <p className="mt-2 text-[19px]">Vinod</p>
        <p className="mt-10 max-w-[46em] border-t border-[#17110f]/25 pt-4 text-[16px] leading-[1.5] text-[#5b4636]">Costs are rough guesses, and the numbers inside the hooks are examples until the day of the shoot. The drawings are my try at Sohrai, the wall painting of Hazaribagh. <Link href="/" className="underline underline-offset-4">The film is still here</Link> too.</p>
      </footer>
      <Send />
    </main>
  );
}
