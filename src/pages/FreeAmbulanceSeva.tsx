import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Heart, Phone } from 'lucide-react';
import FreeGlowText from '../components/ui/FreeGlowText';
import { publicAsset } from '../lib/publicAssets';

const collageImage = publicAsset('new-img/ambulance-seva/Aarna Foundation Ambulance Collage.png');

const storyParagraphs = [
  'Late at night, when everything is quiet, emergencies feel even more frightening.',
  'At Aarna Foundation, we receive calls during these hours, voices filled with panic. A loved one needs urgent help. They ask for an ambulance. But instead of immediate support, they are asked to pay a huge amount.',
  'In those moments, families are not just fighting for someone’s life — they are struggling to arrange money. They request time. They make calls. And with every passing minute, the situation becomes more critical.',
  'One such night stayed with us.',
  'A family called in tears. They needed an ambulance urgently, but they could not afford it. They kept saying, “Please wait… we are arranging money,” and all we could think was: what if help came first, without this delay.',
  'That question led to this mission.',
  'We realized that for many people, ambulances are simply not affordable when they are needed the most.',
  'And in an emergency, no one should have to think about money.',
];

const supportPoints = [
  {
    icon: Clock3,
    title: 'Fast response matters',
    description:
      'In emergencies, every minute matters. This seva is meant to remove delays caused by urgent fundraising in the middle of a crisis.',
  },
  {
    icon: Phone,
    title: 'Families need relief, not negotiation',
    description:
      'When loved ones are in danger, families should be able to call for help and receive support immediately, not be trapped in a conversation about cost.',
  },
  {
    icon: Heart,
    title: 'Your donation keeps the service ready',
    description:
      'Fuel, maintenance, and round-the-clock readiness all depend on community support. Each contribution helps keep an ambulance available when the next call comes in.',
  },
];

const ambulanceVideos = [
  {
    src: publicAsset('new-img/ambulance-seva/WhatsApp Video 2026-11-17 at 14.41.22.mp4'),
    title: 'Free Ambulance Seva in action',
  },
  {
    src: publicAsset('new-img/ambulance-seva/WhatsApp Video 2026-11-17 at 14.41.22 (1).mp4'),
    title: 'Community support for emergency care',
  },
];

const FreeAmbulanceSeva = () => {
  return (
    <>
      <section
        aria-labelledby="ambulance-hero"
        className="relative isolate flex min-h-[50vh] items-center overflow-hidden pt-24 md:min-h-[55vh] md:pt-28"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_40%)]" />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 opacity-[0.08] [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]"
        />

        <div className="container-custom py-12 md:py-16">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-wider text-primary-50 ring-1 ring-white/20 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
              Emergency support
            </p>
            <h1 id="ambulance-hero" className="mb-5 text-balance text-white">
              <FreeGlowText /> Ambulance Seva
            </h1>
            <p className="mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
              No family should lose precious time in an emergency because an ambulance is too expensive.
              This initiative is being built so help can reach people quickly, calmly, and without financial burden.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/donate/monetary" className="btn w-full bg-white text-primary-800 hover:bg-primary-50 sm:w-auto">
                Support This Service
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/programs"
                className="btn w-full border border-white/40 text-white hover:bg-white/10 sm:w-auto"
              >
                Back to Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="ambulance-story">
        <div className="container-custom grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              The story
            </p>
            <h2 id="ambulance-story" className="mb-6 text-neutral-900">
              Why we are starting this
            </h2>
            <div className="overflow-hidden rounded-3xl bg-neutral-100 shadow-md ring-1 ring-neutral-200/70">
              <img
                src={collageImage}
                alt="Aarna Foundation Free Ambulance Seva collage"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg lg:pt-10">
            {storyParagraphs.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'text-xl text-neutral-900 sm:text-2xl' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-neutral-50" aria-labelledby="ambulance-videos">
        <div className="container-custom">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              In motion
            </p>
            <h2 id="ambulance-videos" className="mb-3 text-neutral-900">
              See Free Ambulance Seva
            </h2>
            <p className="text-neutral-600">
              Watch how this seva is taking shape — and why community support keeps emergency help within reach.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {ambulanceVideos.map((video) => (
              <figure key={video.src} className="overflow-hidden rounded-3xl bg-neutral-900 shadow-md ring-1 ring-neutral-200/80">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full bg-black"
                  aria-label={video.title}
                >
                  <source src={video.src} type="video/mp4" />
                </video>
                <figcaption className="px-4 py-3 text-sm text-neutral-200">{video.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-primary-50" aria-labelledby="ambulance-support">
        <div className="container-custom">
          <div className="mb-8 max-w-2xl sm:mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              Your support
            </p>
            <h2 id="ambulance-support" className="mb-3 text-neutral-900">
              What your support makes possible
            </h2>
            <p className="text-neutral-600">
              This seva is about more than transport. It is about dignity, speed, and making sure a cry for help is met with action instead of delay.
            </p>
          </div>

          <ul className="grid grid-cols-1 overflow-hidden rounded-3xl bg-primary-100 md:grid-cols-3">
            {supportPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <li key={point.title} className="bg-white p-6 sm:p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold tracking-widest text-primary-400">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-neutral-900">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-600">{point.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="ambulance-cta">
        <div className="container-custom">
          <div className="rounded-3xl bg-gradient-to-br from-primary-800 via-primary-600 to-primary-700 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <h2 id="ambulance-cta" className="mx-auto mb-4 max-w-2xl text-white">
              Help keep an ambulance ready
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-base text-white/90 sm:text-lg">
              Fuel, maintenance, and a prepared response team all require steady support. Your donation can help us reach people in their most urgent hour.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/donate/monetary" className="btn w-full bg-white text-primary-800 hover:bg-primary-50 sm:w-auto">
                Donate Now
              </Link>
              <Link
                to="/get-involved/volunteer"
                className="btn w-full border border-white/40 text-white hover:bg-white/10 sm:w-auto"
              >
                Volunteer With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FreeAmbulanceSeva;
