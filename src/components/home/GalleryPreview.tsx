import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicAsset } from '../../lib/publicAssets';

const galleryImages = [
  {
    src: publicAsset('Ngo Images/Children in classroom.jpg'),
    alt: 'Children in a classroom',
    category: 'Education',
    frame: 'col-span-2 aspect-[16/10] md:col-span-4 md:row-span-2 md:aspect-auto md:h-full',
  },
  {
    src: publicAsset('Ngo Images/Women empowerment.jpg'),
    alt: 'Women in a skill development workshop',
    category: 'Women Empowerment',
    frame: 'aspect-[4/5] md:col-span-2 md:aspect-auto md:h-full',
  },
  {
    src: publicAsset('new-img/toy-distribution/opt/kids-gathering.jpg'),
    alt: 'Toys prepared for distribution',
    category: 'Kids',
    frame: 'aspect-[4/5] md:col-span-2 md:aspect-auto md:h-full',
    position: 'object-center',
  },
  {
    src: publicAsset('Ngo Images/Cleanliness Gallery.png'),
    alt: 'A community cleanliness drive',
    category: 'Environment',
    frame: 'aspect-[4/5] md:col-span-2 md:aspect-[5/4]',
  },
  {
    src: publicAsset('Ngo Images/IMG-20250525-WA0035.jpg'),
    alt: 'An outdoor trip with the children',
    category: 'Trip',
    frame: 'aspect-[4/5] md:col-span-2 md:aspect-[5/4]',
  },
  {
    src: publicAsset('Ngo Images/IMG-20250525-WA0003.jpg'),
    alt: 'Food distribution',
    category: 'Nutrition',
    frame: 'col-span-2 aspect-[16/10] md:col-span-2 md:aspect-[5/4]',
  },
];

const GalleryPreview: React.FC = () => {
  return (
    <section className="section bg-primary-50" aria-labelledby="gallery-preview-heading">
      <div className="container-custom">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary-700">
              In the field
            </p>
            <h2 id="gallery-preview-heading" className="mb-3 text-neutral-900">
              Our Gallery
            </h2>
            <p className="text-neutral-600">
              Images that tell the story of our journey, our impact, and the communities we serve.
            </p>
          </div>
          <Link to="/gallery" className="btn btn-primary w-fit shrink-0 px-6">
            Explore gallery
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-6 md:grid-rows-[11rem_11rem_13rem] md:gap-4">
          {galleryImages.map((image) => (
            <figure
              key={image.src}
              className={`group relative overflow-hidden rounded-2xl bg-primary-100 ${image.frame}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                  image.position ?? 'object-center'
                }`}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-neutral-900/75 via-neutral-900/25 to-transparent p-3 sm:p-4">
                <span className="text-xs font-medium uppercase tracking-wider text-white/80">
                  {image.category}
                </span>
                <span className="mt-0.5 hidden text-sm font-medium text-white sm:block">{image.alt}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;
