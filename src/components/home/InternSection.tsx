import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicAsset } from '../../lib/publicAssets';

const internshipVideos = [
  {
    src: publicAsset('videos/volunteer-vid-1.mp4'),
    title: 'Internship experience at Aarna Foundation',
  },
  {
    src: publicAsset('videos/volunteer-vid-2.mp4'),
    title: 'Students contributing to community projects',
  },
];

const InternSection: React.FC = () => {
  return (
    <section className="section bg-neutral-50" aria-labelledby="internship-heading">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
            Internships
          </p>
          <h2 id="internship-heading" className="mb-6 text-neutral-900">
            Internship Programs with Aarna Foundation: Empowering 1,00,000+ Students Since 2014
          </h2>

          <div className="space-y-5 text-base leading-relaxed text-neutral-700 sm:text-lg">
            <p>
              Since 2014, Aarna Foundation has given students a way to learn by contributing to real
              social change. More than 1,00,000 students have completed internships with us, gaining
              practical experience while supporting our work in women&apos;s empowerment, education
              and sustainable development across India.
            </p>
            <p>
              Our internships let students apply what they study to real community projects. Under
              the guidance of experienced mentors, interns build professional skills, develop
              leadership and teamwork, and see first-hand how an NGO creates lasting impact. Whether
              you study social work, management, IT, communication, education or any other field, an
              internship with Aarna Foundation adds meaningful experience and a valuable certificate
              to your resume.
            </p>
            <p>
              With 10+ years of experience and a community of 1,00,000+ interns, Aarna Foundation is
              a trusted name for NGO internships in India. Join us, learn with purpose and help
              transform lives.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-2">
          {internshipVideos.map((video) => (
            <figure
              key={video.src}
              className="overflow-hidden rounded-3xl bg-neutral-900 shadow-md ring-1 ring-neutral-200/80"
            >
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

        <div className="mx-auto mt-8 max-w-3xl">
          <Link to="/get-involved/intern" className="btn btn-primary w-fit px-6">
            Apply for Internship
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default InternSection;
