import SEO from "./SEO";

// Plain-words privacy page. It must match what the site really does:
// forms go through Formspree, chats go through WhatsApp, and the pages load Meta Pixel and Microsoft Clarity.
// If a tool is added or removed, update this page too.

const EMAIL = "info@cliffordsharpe.com";
const PHONE = "059 197 4504";

export default function Privacy() {
  return (
    <main className="min-h-screen bg-black text-white font-sans px-6 py-24">
      <SEO
        title="Privacy Policy | Sharpe Designed It"
        description="What information Sharpe Designed It collects when you visit the site or send a request, what we use it for, and how to ask us to delete it."
        image="/og/agency.jpg"
        path="/privacy"
      />
      <article className="max-w-2xl mx-auto space-y-8 text-white/70 leading-relaxed">
        <header className="space-y-3">
          <a href="/" className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#00ff00]">Sharpe.Designed.It</a>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="text-sm text-white/40">Last updated 3 December 2026</p>
        </header>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-white">Who we are</h2>
          <p>
            Sharpe Designed It is a web design business in Accra, Ghana, run by Clifford Sharpe. We follow
            Ghana's Data Protection Act, 2012 (Act 843). You can reach us at{" "}
            <a className="text-white underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> or on WhatsApp at {PHONE}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-white">What we collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong className="text-white">What you type in our request forms:</strong> your name, WhatsApp number,
              email (if you give one), your business name and what it does, and the details of the website you want.
            </li>
            <li>
              <strong className="text-white">Your WhatsApp messages</strong> if you chat with us. WhatsApp is run by Meta and has its own privacy rules.
            </li>
            <li>
              <strong className="text-white">How you use the site:</strong> pages you open, buttons you press, and your device and
              rough location. Two tools collect this: Microsoft Clarity (shows us recordings and heatmaps of visits) and the
              Meta Pixel (tells us which ads brought a request). Both may set cookies.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-white">What we use it for</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To reply to your request and to build and deliver your website.</li>
            <li>To see which pages and ads work, so we can make them better.</li>
          </ul>
          <p>We do not sell your information and we do not share it with anyone who is not helping us do the above.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-white">Who handles it for us</h2>
          <p>
            Formspree (receives form requests), WhatsApp / Meta (chats and ad measurement), Microsoft (Clarity) and
            Cloudflare (hosts this site). Some of these companies store data outside Ghana.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-white">How long we keep it</h2>
          <p>
            Requests that do not become a project are deleted within 12 months. Information about clients is kept while
            we work together and for the period the law requires after that.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-white">Your choices</h2>
          <p>
            You can ask to see, correct or delete what we hold about you, or ask us to stop contacting you, at any time.
            Message us on WhatsApp or write to{" "}
            <a className="text-white underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>. To stop cookies, you can block them in
            your browser settings.
          </p>
        </section>
      </article>
    </main>
  );
}
