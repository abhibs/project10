import GoldHeroBanner from "../GoldHeroBanner";
import "../home.css";
import "../banner-form.css";
import { getPageSeoMetadata } from "@/lib/seo-metadata";
import { Manrope, Playfair_Display } from "next/font/google";
import Brand from "@/app/Brand";
import GoogleLeadForm from "./GoogleLeadForm";
import styles from "./googleleads.module.css";
import Script from "next/script";

const bodyFont = Manrope({ subsets: ["latin"], variable: "--font-google-lead-body", display: "swap" });
const displayFont = Playfair_Display({ subsets: ["latin"], variable: "--font-google-lead-display", display: "swap" });

const defaultMetadata = {
  title: "Sell Gold for Instant Cash | Aryan Gold Buyers",
  description: "Get a free, transparent gold valuation and quick payment from Aryan Gold Buyers. Share your details for a callback from our gold expert.",
};

export async function generateMetadata() {
  return getPageSeoMetadata("/googleleads", defaultMetadata);
}

function BenefitIcon({ type }) {
  if (type === "shield") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8 20 6v5.5c0 4.8-3.2 8.2-8 10-4.8-1.8-8-5.2-8-10V6l8-3.2Z"/><path d="m8.6 12 2.1 2.1 4.8-5"/></svg>;
  if (type === "cash") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.8" y="5.5" width="18.4" height="13" rx="2"/><path d="M7 9h.01M17 15h.01M12 9.2c1.7 0 3 1.2 3 2.8s-1.3 2.8-3 2.8-3-1.2-3-2.8 1.3-2.8 3-2.8Z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 15.5 8.5 11l3 3L20 5.5"/><path d="M14.5 5.5H20V11"/><path d="M4 20h16"/></svg>;
}

export default function GoogleLeadsPage() {
  return (
    <div className={`${styles.page} ${bodyFont.variable} ${displayFont.variable}`}>
      {/* Meta Pixel Code — Google leads page only. */}
      <Script id="googleleads-meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1476722997210919');
fbq('init', '2194327534459621');
fbq('trackSingle', '1476722997210919', 'Lead');
fbq('trackSingle', '2194327534459621', 'Lead');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=1476722997210919&ev=Lead&noscript=1"
          alt=""
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src="https://www.facebook.com/tr?id=2194327534459621&ev=Lead&noscript=1"
          alt=""
        />
      </noscript>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Brand className={styles.brand} />
          <div className={styles.headerActions}>
            <div className={styles.headerPromise}><span>✓</span> Trusted gold buyers</div>
            <a href="#lead-form">Free valuation <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </header>

      <main>
        <div className={`aryan-home ${styles.banner}`} data-theme="light">
          <div className={styles.glitter} aria-hidden="true">
            {Array.from({ length: 9 }, (_, index) => <svg key={index} viewBox="0 0 32 32" fill="currentColor"><path d="M16 0 20 12 32 16 20 20 16 32 12 20 0 16 12 12Z" /></svg>)}
          </div>
          <GoldHeroBanner
            copy={
              <div className={styles.heroCopy}>
                <div className={styles.heroIntro}>
                  <span className={styles.eyebrow}>Gold buyers in Bengaluru &amp; Chennai</span>
                  <h1 id="hero-title">Your gold.<br />Its true value.<br /><em>Paid quickly.</em></h1>
                  <p className={styles.heroLead}>A transparent gold valuation, completed in front of you. No cutting, no hidden steps, and no obligation to sell.</p>
                </div>

                <div className={styles.benefits} aria-label="Aryan Gold Buyers benefits">
                  <div><span><BenefitIcon type="shield" /></span><p><strong>Non-destructive testing</strong><small>Your jewellery stays intact</small></p></div>
                  <div><span><BenefitIcon type="rate" /></span><p><strong>Transparent valuation</strong><small>Purity, weight and rate explained</small></p></div>
                  <div><span><BenefitIcon type="cash" /></span><p><strong>Quick payment</strong><small>After verification and formalities</small></p></div>
                </div>
              </div>
            }
            portrait={false}
            mandalaAspectRatio="xMidYMid meet"
          >
            <GoogleLeadForm />
          </GoldHeroBanner>
        </div>

        <section className={styles.steps} aria-labelledby="steps-title">
          <div className={styles.stepsInner}>
            <div className={styles.stepsHeading}><span>HOW IT WORKS</span><h2 id="steps-title">Your gold&apos;s true value in 3 simple steps.</h2></div>
            <ol>
              <li><span>01</span><div><h3>Share your details</h3><p>Tell us how to reach you and what service you need.</p></div></li>
              <li><span>02</span><div><h3>Get a transparent valuation</h3><p>Your gold is checked for purity and weight in front of you.</p></div></li>
              <li><span>03</span><div><h3>Receive quick payment</h3><p>Accept the offer and complete the required verification.</p></div></li>
            </ol>
          </div>
        </section>
      </main>

      <footer className={styles.footer}><p>© 2026 Aryan Gold Buyers. Free valuation. No obligation to sell.</p></footer>
    </div>
  );
}
