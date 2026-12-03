import { Apple, BookOpen, Check, HeartPulse } from 'lucide-react';

type SevaKit = {
  id: string;
  title: string;
  amount: number;
  paysFor: string;
  detail: string;
};

type SevaGroup = {
  id: string;
  index: string;
  title: string;
  promise: string;
  tagline: string;
  icon: typeof Apple;
  kits: SevaKit[];
};

const sevaGroups: SevaGroup[] = [
  {
    id: 'anna-daan',
    index: '1',
    title: 'Anna Daan — Har Pet Ho Bhara',
    promise: 'Fighting Hunger, Nourishing Hope',
    tagline: 'Your gift becomes meals and monthly rations.',
    icon: Apple,
    kits: [
      {
        id: 'poshan-kit',
        title: 'Poshan Kit',
        amount: 2020,
        paysFor: 'Meals for 20 children for 1 day',
        detail: 'Nutritious daily meals for 20 underprivileged children. One day of fullness.',
      },
      {
        id: 'parivar-ration',
        title: 'Parivar Ration Suraksha Kit',
        amount: 2750,
        paysFor: 'One family’s food for 1 month',
        detail:
          '1 Family / 1 Month complete ration — Rice, Dal, Atta, Oil & Essentials. A month of security.',
      },
      {
        id: 'samudayik-bhandara',
        title: 'Samudayik Bhandara',
        amount: 11000,
        paysFor: 'A community meal for 100+ people',
        detail: 'Large-scale community feeding drive for 100+ beneficiaries. Feed a whole community.',
      },
    ],
  },
  {
    id: 'vidya-daan',
    index: '2',
    title: 'Vidya Daan — Har Haath Ho Saksham',
    promise: 'The Gift of Education That Lasts a Lifetime',
    tagline: 'Your gift keeps a child in school, or starts their first day.',
    icon: BookOpen,
    kits: [
      {
        id: 'vidya-aarambh',
        title: 'Vidya Aarambh Kit',
        amount: 3500,
        paysFor: 'School bag, uniform, books and stationery for 1 child',
        detail:
          "1 Child's academic kit — School Bag, Uniform, Books & Stationery. Gift a first day at school.",
      },
      {
        id: 'shiksha-nirantar',
        title: 'Shiksha Nirantar Program',
        amount: 6000,
        paysFor: '6 months of learning support for 1 child',
        detail: "1 Child / 6 Months of sustained learning support. Ensure they don't drop out.",
      },
      {
        id: 'annual-shiksha',
        title: 'Annual Shiksha Sponsorship',
        amount: 12000,
        paysFor: '1 full year of education for 1 child, with a focus on girls',
        detail:
          '1 Year comprehensive education support for 1 Child (Girl Child Focus). Sponsor a year, change a life.',
      },
      {
        id: 'digital-saksharta',
        title: 'Digital Saksharta Kit',
        amount: 15000,
        paysFor: 'An MS-CIT e-learning course for 1 learner',
        detail: 'Advanced course (MS-CIT) for e-learning. Gift a career, not just a class.',
      },
    ],
  },
  {
    id: 'jeevan-daan',
    index: '3',
    title: 'Jeevan Daan — Har Dil Ho Swasth',
    promise: 'Health, Dignity & Warmth',
    tagline: 'Your gift pays for care, nutrition, or warmth for someone in need.',
    icon: HeartPulse,
    kits: [
      {
        id: 'vridh-seva',
        title: 'Vridh Seva Kit',
        amount: 1500,
        paysFor: '3 months of basic healthcare and medicines for 1 senior',
        detail: '1 Senior / 3 Months primary healthcare & medicines. Care for those who cared for us.',
      },
      {
        id: 'nari-shakti',
        title: 'Nari Shakti Kit',
        amount: 2100,
        paysFor: 'Health, hygiene, screening and livelihood support for 1 woman',
        detail: "1 Woman's health, hygiene, screening & livelihood linkage. Restore health and dignity.",
      },
      {
        id: 'tb-mukti',
        title: 'TB Mukti Poshan Kit',
        amount: 2750,
        paysFor: '1 month of nutrition for 1 TB patient',
        detail: '1 TB Patient / 1 Month nutrition support for faster recovery.',
      },
      {
        id: 'sukoon-winter',
        title: 'Sukoon Winter Kit',
        amount: 3000,
        paysFor: 'Warm kits for 10 people living on the street',
        detail: 'Thermal relief kits for 10 street-dwelling individuals. Gift warmth this winter.',
      },
    ],
  },
];

const formatRupee = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

const STAR_DONOR_AMOUNT = 51000;

const starDonorHonours = [
  {
    title: 'Lifetime Membership',
    detail: 'An exclusive Lifetime Member Card of Aarna Foundation',
  },
  {
    title: '80G Tax Benefit',
    detail: 'Complete tax exemption certificate',
  },
  {
    title: 'Hall of Fame Honour',
    detail:
      "Featured as 'Donor of the Month' on our Website, Social Media & Felicitated at our Annual Function",
  },
];

type SevaSankalpPickerProps = {
  onBecomeStarDonor?: () => void;
};

export default function SevaSankalpPicker({ onBecomeStarDonor }: SevaSankalpPickerProps) {
  return (
    <div>
      <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 px-5 py-7 text-center sm:px-8 sm:py-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_42%)]" />
        <p className="relative text-xs font-semibold uppercase tracking-[0.16em] text-secondary-200 sm:text-sm">
          Small gifts. Big impact. Choose your seva.
        </p>
        <h2 className="relative mt-2 text-2xl text-white sm:text-3xl">Aarna Seva Sankalp</h2>
        <p className="relative mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
          Every donation at Aarna Foundation is not just a contribution — it&apos;s a promise of a better life.
          Choose a cause close to your heart and see your impact directly.
        </p>
      </header>

      <div className="mt-5 space-y-5 sm:mt-6">
        {sevaGroups.map((group) => {
          const Icon = group.icon;
          const threeAcross = group.kits.length === 3;

          return (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="rounded-2xl border border-primary-100 bg-primary-50/50 p-3.5 sm:p-5"
            >
              <div className="mb-4 flex items-start gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary-600 shadow-sm ring-1 ring-primary-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary-700">
                    {group.index}. {group.promise}
                  </p>
                  <h3 id={`${group.id}-heading`} className="text-lg font-semibold leading-snug text-neutral-900 sm:text-xl">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600">{group.tagline}</p>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 gap-3 ${
                  threeAcross ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'
                }`}
              >
                {group.kits.map((kit, index) => (
                  <article
                    key={kit.id}
                    className={`flex h-full flex-col rounded-xl bg-white p-4 shadow-sm ring-1 ring-primary-100/80 sm:p-5 ${
                      threeAcross && index === 2 ? 'sm:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary-700">
                      Contribution
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold leading-none tracking-tight text-primary-700">
                      {formatRupee(kit.amount)}
                    </p>
                    <h4 className="mt-4 text-base font-semibold text-neutral-900">{kit.title}</h4>
                    <p className="mt-2 text-sm font-medium leading-snug text-primary-800">{kit.paysFor}</p>
                    <p className="mt-auto border-t border-neutral-100 pt-3 text-sm leading-relaxed text-neutral-600">
                      {kit.detail}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <section
        aria-labelledby="star-donor-heading"
        className="mt-5 rounded-2xl border-2 border-secondary-500 bg-transparent px-5 py-6 sm:mt-6 sm:px-7 sm:py-7"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <h3 id="star-donor-heading" className="min-w-0 text-xl font-semibold leading-snug text-neutral-900 sm:text-2xl">
            Aarna Star Donor — The Heart of Our Family
          </h3>
          <div className="inline-flex shrink-0 flex-col items-start self-start rounded-xl border-2 border-secondary-500 bg-transparent px-4 py-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary-600">Contribution</p>
            <p className="mt-1 font-display text-3xl font-bold leading-none tracking-tight text-secondary-500 sm:text-4xl">
              {formatRupee(STAR_DONOR_AMOUNT)}
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 sm:text-base">
          For those who wish to stand with us for life. Our highest honour for our most cherished supporters.
        </p>

        <h4 className="mt-5 text-base font-semibold text-neutral-900">As a Star Donor, You Receive:</h4>
        <ul className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {starDonorHonours.map((honour) => (
            <li key={honour.title} className="rounded-xl border border-secondary-500 bg-transparent px-4 py-3.5">
              <p className="flex items-start gap-2 text-sm font-semibold leading-snug text-neutral-900">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary-600" aria-hidden />
                {honour.title}
              </p>
              <p className="mt-1.5 pl-6 text-sm leading-relaxed text-neutral-600">{honour.detail}</p>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onBecomeStarDonor}
          className="btn btn-secondary mt-5 px-6 uppercase tracking-wide"
        >
          Become a Star Donor
        </button>

        <div className="mt-5 rounded-xl border border-secondary-500 px-4 py-4">
          <h4 className="text-base font-semibold text-neutral-900">Our Promise of Transparency:</h4>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            100% of your contribution is 80G &amp; CSR Compliant. You will receive a detailed Impact Report with
            Beneficiary Photographs &amp; Stories for every donation you make.
          </p>
        </div>
      </section>
    </div>
  );
}
