import { FaBookOpen, FaHandHoldingHeart, FaPeopleGroup } from "react-icons/fa6";
import DonationForm from "../Donation/Donation-Form";

const POINTS = [
  { icon: FaBookOpen, text: "Quality Islamic education for underprivileged children" },
  { icon: FaHandHoldingHeart, text: "Support qualified teachers and our growing institute" },
  { icon: FaPeopleGroup, text: "Spread knowledge and transform communities" },
];

// Donation page hero: message on the left, donation form on the right
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 pattern-stars opacity-70" aria-hidden="true" />
      <div className="absolute -left-32 -bottom-40 h-96 w-96 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow !text-gold-light">Support Our Mission</p>
          <h1 className="mt-3 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Your donation spreads the light of knowledge
          </h1>
          <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-xl">
            Every contribution helps a student learn the Quran and the teachings of Islam. Tell us
            about your donation, then transfer via Easypaisa or bank — details are just below.
          </p>
          <ul className="mt-8 space-y-4">
            {POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                  <Icon />
                </span>
                <span className="text-white/85 font-medium">{text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div id="donate-form" className="scroll-mt-28">
          <DonationForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;
