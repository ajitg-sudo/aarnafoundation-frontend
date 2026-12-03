import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/about/PageHero';

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: 'What is Income Tax Exemption in India? How does it work?',
    answer: (
      <p>
        Tax exemption is the deduction allowed by law that lowers the taxable income. You can gain
        complete relief from tax or avail decreased tax rates on a certain portion of your income,
        according to various provisions of the Income Tax Act for different types of income. Tax
        exemptions are offered to boost certain economic activities and to promote socially
        beneficial activities.
      </p>
    ),
  },
  {
    question: 'How can I save tax by donating to NGO?',
    answer: (
      <p>
        Section 80G of the Income Tax Act, 1961 offers tax deductions to the charitable trust as
        well as the associated donor, provided the NGO is registered under the Act. You can avail
        the deduction by presenting the receipt of the donation made to the NGO.
      </p>
    ),
  },
  {
    question: 'What is Section 80G of the Income Tax Act?',
    answer: (
      <p>
        Section 80G of the Income Tax Act allows the assessee to claim deductions from their
        taxable income for the donation they make to charitable entities that are approved by the
        Income Tax department. Aarna Foundation has the approval of the Income Tax department under
        the above section.
      </p>
    ),
  },
  {
    question: 'What tax exemption benefit do I get?',
    answer: (
      <p>
        Donations above ₹500 to Aarna Foundation will be eligible for a 50% deduction from one&apos;s
        taxable income under Section 80G of the Income Tax Act. By contributing to Aarna Foundation,
        you will help support our community programs and also benefit yourself with tax deductions.
      </p>
    ),
  },
  {
    question: 'What is the minimum amount that needs to be donated to get a tax exemption?',
    answer: (
      <p>
        To take care of documentation expenses, Aarna Foundation requests a minimum of ₹500 to be
        donated to avail tax exemption under Income Tax Section 80G.
      </p>
    ),
  },
  {
    question: 'What is the maximum amount for income tax exemption under 80G?',
    answer: (
      <p>
        The maximum limit for deduction depends on the category of donation. In some cases, the
        maximum limit for the deduction is not set; while in some others, 80G deductions can be
        claimed up to a limit of 10% of the adjusted gross total income of the donor.
      </p>
    ),
  },
  {
    question: 'Do you issue tax receipts? How long does it take for them to reach us?',
    answer: (
      <p>
        Yes, your tax receipts will be mailed to you within 3 working days of making the donation.
        Apart from the tax receipts, you will receive the tax exemption certificate via email within
        5 days upon your donation.
      </p>
    ),
  },
  {
    question: 'Is there a tax exemption on cash donations as well?',
    answer: (
      <p>
        We at Aarna Foundation primarily accept online donations through our{' '}
        <Link to="/donate/monetary" className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2">
          monetary donation page
        </Link>
        . Please use that channel to ensure proper documentation for tax exemption.
      </p>
    ),
  },
  {
    question: 'When can I get a tax exemption certificate?',
    answer: (
      <p>
        We at Aarna Foundation generate the tax certificate within 5 days from the date of making
        the online contribution. From the financial year 2021-22, under the latest Income Tax rules,
        Aarna Foundation would be required to upload all the donation details to the Income Tax
        website under form 10BD and generate a certificate as per form 10BE. Aarna Foundation would
        generate this certificate periodically and send an email to the donors.
      </p>
    ),
  },
  {
    question: 'What if the tax receipt is misplaced?',
    answer: (
      <p>
        We may not be able to provide you with a duplicate receipt. But we can send you a copy of
        the Income Tax exemption certificate along with the soft copy of the receipt for the same
        financial year as the donation. Write an email to us at{' '}
        <a
          href="mailto:corporate@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          corporate@aarnafoundation.org
        </a>{' '}
        or{' '}
        <a
          href="mailto:founders@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          founders@aarnafoundation.org
        </a>
        .
      </p>
    ),
  },
  {
    question: 'I am an NRI. Will I get a tax exemption on my donation?',
    answer: (
      <p>
        NRI (Non-Resident Indian) donors, who are Indian citizens holding an Indian passport, are
        eligible for tax exemption under Section 80G of the Income Tax Act. Don&apos;t forget to
        mention your Indian PAN Card Number on the{' '}
        <Link to="/donate/monetary" className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2">
          online donation form
        </Link>{' '}
        to avail the tax benefits. You can also write to{' '}
        <a
          href="mailto:corporate@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          corporate@aarnafoundation.org
        </a>{' '}
        or{' '}
        <a
          href="mailto:founders@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          founders@aarnafoundation.org
        </a>{' '}
        for any further queries.
      </p>
    ),
  },
  {
    question:
      'If I am a resident of the U.S. subject to US income tax, will I be eligible for tax exemption?',
    answer: (
      <p>
        Tax treatment under US law depends on your individual situation. You can still support Aarna
        Foundation through our{' '}
        <Link to="/donate/monetary" className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2">
          donate page
        </Link>
        . For guidance on US tax eligibility, please contact us at{' '}
        <a
          href="mailto:corporate@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          corporate@aarnafoundation.org
        </a>{' '}
        or{' '}
        <a
          href="mailto:founders@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          founders@aarnafoundation.org
        </a>{' '}
        and consult your tax advisor.
      </p>
    ),
  },
  {
    question:
      'If I am a resident of the U.K. and subject to UK income tax, will I be eligible for tax exemption?',
    answer: (
      <p>
        Tax treatment under UK law depends on your individual situation. You can support Aarna
        Foundation through our{' '}
        <Link to="/donate/monetary" className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2">
          donate page
        </Link>
        . For guidance on UK tax eligibility, please contact us at{' '}
        <a
          href="mailto:corporate@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          corporate@aarnafoundation.org
        </a>{' '}
        or{' '}
        <a
          href="mailto:founders@aarnafoundation.org"
          className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2"
        >
          founders@aarnafoundation.org
        </a>{' '}
        and consult your tax advisor.
      </p>
    ),
  },
  {
    question: 'What are the certificates required to claim tax exemption under Section 80G?',
    answer: (
      <>
        <p className="mb-3">
          Taxpayers should have all the following documents to claim deductions under Section 80G:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>The receipt of donations</li>
          <li>Photocopies of 80G Certificate</li>
          <li>Registration number of the charitable trust</li>
        </ul>
      </>
    ),
  },
  {
    question: 'Can I claim tax exemption under Section 80G through my employer?',
    answer: (
      <p>
        Yes, you can claim a deduction under Section 80G through your employer. For that, you will
        need a certificate from your employer stating that such a donation has been made from your
        salary.
      </p>
    ),
  },
  {
    question: 'Does Aarna Foundation accept in-kind donations?',
    answer: (
      <p>
        Yes. Aarna Foundation welcomes in-kind donations. You can contribute through our{' '}
        <Link to="/donate/in-kind" className="text-primary-600 font-medium hover:text-primary-700 underline underline-offset-2">
          in-kind donation page
        </Link>
        , or get involved by volunteering to support our operations.
      </p>
    ),
  },
  {
    question: 'What are the benefits of donating to NGOs?',
    answer: (
      <p>
        You can claim tax deductions on the donations made to an NGO provided the NGO is registered
        under Section 80G of the Income Tax Act, 1961. Not only that, helping those in need of your
        support also makes you happy and fulfilled.
      </p>
    ),
  },
  {
    question: 'How is 80G donation calculated?',
    answer: (
      <p>
        When you donate to Aarna Foundation, the benefit can be availed by reducing 50% of the
        donated amount from your taxable salary. For instance, if your taxable income per year is
        ₹200,000 and you make a donation of ₹5,000, then your net taxable income will become
        ₹197,500 (i.e. ₹200,000 – 50% of your donation). Your tax will now be calculated on this
        reduced taxable income based on the prevailing tax rates.
      </p>
    ),
  },
  {
    question: 'Will I (Individual/Company) get a CSR certificate? If yes, when will it be issued?',
    answer: (
      <p>
        We at Aarna Foundation will provide an Individual/Company with an 80G Certificate and
        Utilisation certificate for the CSR donations made.
      </p>
    ),
  },
  {
    question:
      'Will I get the Utilisation Certificate at the time of making the donation or will I receive it at the end of the year?',
    answer: (
      <p>
        All utilisation certificates will be provided to the donor at the end of the financial year.
      </p>
    ),
  },
];

function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border border-neutral-200 rounded-xl bg-white overflow-hidden">
      <button
        type="button"
        className="w-full flex items-start justify-between gap-4 px-4 sm:px-6 py-4 text-left"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span className="text-base sm:text-lg font-semibold text-neutral-900 leading-snug">
          {item.question}
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 mt-1 text-primary-600 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-6 pb-5 text-neutral-700 leading-relaxed text-sm sm:text-base">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TaxExemption() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHero
        title="Tax Exemption"
        subtitle="Learn how your donation to Aarna Foundation can qualify for tax benefits under Section 80G."
      />

      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto mb-8 sm:mb-10 text-center">
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed">
              Find answers to common questions about Income Tax exemptions, Section 80G benefits,
              receipts, and certificates for donations made to Aarna Foundation.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
            {faqs.map((item, index) => (
              <FaqAccordionItem
                key={item.question}
                item={item}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
              />
            ))}
          </div>

          <div className="max-w-3xl mx-auto mt-10 sm:mt-12 rounded-2xl bg-primary-600 text-white p-6 sm:p-8 text-center">
            <h2 className="text-xl sm:text-2xl font-semibold mb-3">Ready to donate?</h2>
            <p className="text-white/90 mb-6 text-sm sm:text-base">
              Support Aarna Foundation and help us continue our work across communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/donate/monetary"
                className="btn bg-white text-primary-700 hover:bg-neutral-100 px-6"
              >
                Monetary Donation
              </Link>
              <Link
                to="/donate/in-kind"
                className="btn bg-transparent border-2 border-white text-white hover:bg-white/10 px-6"
              >
                In-Kind Donation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
