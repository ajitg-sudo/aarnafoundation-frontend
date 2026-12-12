export type GalleryKind = 'photo' | 'video';

export type GalleryShot = {
  src: string;
  alt: string;
  kind: GalleryKind;
};

export type GalleryAlbum = {
  id: string;
  title: string;
  summary: string;
  shots: GalleryShot[];
};

function folder(name: string, label: string, files: string[]): GalleryShot[] {
  const encodedFolder = name.split('/').map(encodeURIComponent).join('/');
  return files.map((file, index) => ({
    src: `/new-img/${encodedFolder}/${encodeURIComponent(file)}`,
    alt: `${label} ${index + 1}`,
    kind: 'photo' as const,
  }));
}

function photo(src: string, alt: string): GalleryShot {
  return { src, alt, kind: 'photo' };
}

function video(src: string, alt: string): GalleryShot {
  return { src, alt, kind: 'video' };
}

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: 'vidyadaan',
    title: 'Vidyadaan',
    summary: 'Learning centres, school supplies, and time spent studying with children.',
    shots: [
      photo('Ngo Images/Vidyadaan.webp', 'Vidyadaan class in session'),
      photo('Ngo Images/Children in classroom.webp', 'Children studying in a classroom'),
      photo('Ngo Images/School supplies distribution.png', 'School supplies being handed to children'),
      ...folder('vidyaadaan', 'Vidyadaan session', [
        'IMG-20261015-WA0065.jpg',
        'IMG-20261015-WA0060.jpg',
        'IMG-20261015-WA0061.jpg',
        'IMG-20261015-WA0062.jpg',
        'IMG-20261015-WA0063.jpg',
        'IMG-20261015-WA0064.jpg',
        'IMG-20261015-WA0066.jpg',
        'IMG-20261015-WA0067.jpg',
      ]),
    ],
  },
  {
    id: 'ann-daan',
    title: 'Ann Daan',
    summary: 'Grain kits packed and shared with families.',
    shots: [
      photo('Ngo Images/Annadaan.webp', 'Ann Daan food distribution'),
      ...folder('annadaan', 'Ann Daan drive', [
        'IMG-20261015-WA0045.jpg',
        'IMG-20261015-WA0050.jpg',
        'IMG-20261015-WA0038.jpg',
        'IMG-20261015-WA0044.jpg',
        'IMG-20261015-WA0046.jpg',
        'IMG-20261015-WA0048.jpg',
      ]),
    ],
  },
  {
    id: 'food-relief',
    title: 'Food Relief',
    summary: 'Ration support carried out during the COVID period.',
    shots: folder('food-donation-covid', 'Food relief distribution', [
      'IMG-20261015-WA0052.jpg',
      'IMG-20261015-WA0053.jpg',
      'IMG-20261015-WA0054.jpg',
      'IMG-20261015-WA0055.jpg',
      'IMG-20261015-WA0056.jpg',
      'IMG-20261015-WA0057.jpg',
      'IMG-20261015-WA0058.jpg',
      'IMG-20261015-WA0059.jpg',
    ]),
  },
  {
    id: 'empowerher',
    title: 'EmpowerHer',
    summary: 'Tailoring workshops where women learn a skill they can use for work.',
    shots: [
      photo('Ngo Images/Women empowerment.webp', 'Women at a skill workshop'),
      photo('Ngo Images/EmpowerHerworkshop 1.jpg', 'EmpowerHer sewing workshop'),
      photo('Ngo Images/EmpowerHerworkshop 2.jpg', 'Participants at sewing machines'),
      photo('Ngo Images/EmpowerHerworkshop 3.jpg', 'Tailoring class in progress'),
      photo('Ngo Images/EmpowerHerworkshop 4.jpg', 'Women learning garment making'),
      photo('Ngo Images/EmpowerHerworkshop 5.jpg', 'EmpowerHer training session'),
      photo('Ngo Images/IMG-20250526-WA0029.webp', 'Women gathered for a group meeting'),
      photo('Ngo Images/sample.jpg', 'Garment samples from the workshop'),
      ...folder('woman-empowerment', 'EmpowerHer workshop', [
        'IMG-20261015-WA0033.jpg',
        'IMG-20261015-WA0036.jpg',
        'IMG-20261015-WA0035.jpg',
        'IMG-20261015-WA0037.jpg',
        'IMG-20261015-WA0034.jpg',
        'IMG-20261015-WA0032.jpg',
      ]),
    ],
  },
  {
    id: 'donation-drive',
    title: 'Donation Drive',
    summary: 'Essentials and support shared during community donation drives.',
    shots: [
      ...folder('donation drive', 'Donation drive', [
        'img-1.jpg',
        'img-2.jpg',
        'img-3.jpg',
      ]),
      video('/new-img/donation%20drive/vid-1.mp4', 'Donation drive video 1'),
      video('/new-img/donation%20drive/vid-2.mp4', 'Donation drive video 2'),
    ],
  },
  {
    id: 'toy-distribution',
    title: 'Toy Distribution',
    summary: 'Toys shared with children during community drives.',
    shots: [
      photo('Ngo Images/IMG-20250526-WA0014.webp', 'Toys handed to children'),
      video(
        'https://www.youtube.com/embed/xVRmhVmSiQw?si=y3aKutFo_9_9dNIV',
        'Toy and clothes distribution film'
      ),
      ...folder('toy-distribution', 'Toy distribution', [
        'IMG-20261015-WA0006.jpg',
        'IMG-20261015-WA0007.jpg',
        'IMG-20261015-WA0008.jpg',
        'IMG-20261015-WA0009.jpg',
        'IMG-20261015-WA0010.jpg',
        'IMG-20261015-WA0011.jpg',
        'IMG-20261015-WA0012.jpg',
      ]),
    ],
  },
  {
    id: 'clothes-donation',
    title: 'Clothes Donation',
    summary: 'Clothes sorted and given to people who need them.',
    shots: folder('clothes-donation', 'Clothes donation', [
      'IMG-20261015-WA0019.jpg',
      'IMG-20261015-WA0020.jpg',
      'IMG-20261015-WA0021.jpg',
      'IMG-20261015-WA0022.jpg',
      'IMG-20261015-WA0023.jpg',
      'IMG-20261015-WA0024.jpg',
      'IMG-20261015-WA0025.jpg',
    ]),
  },
  {
    id: 'blanket-donation',
    title: 'Blanket Donation',
    summary: 'Blankets distributed for colder nights.',
    shots: folder('blanket-donation', 'Blanket donation', [
      'IMG-20261015-WA0026.jpg',
      'IMG-20261015-WA0027.jpg',
      'IMG-20261015-WA0028.jpg',
      'IMG-20261015-WA0029.jpg',
      'IMG-20261015-WA0030.jpg',
      'IMG-20261015-WA0031.jpg',
    ]),
  },
  {
    id: 'sanitary-pads',
    title: 'Sanitary Pad Donation',
    summary: 'Hygiene kits shared with women and girls.',
    shots: folder('sanitary-pad-donation', 'Sanitary pad donation', [
      'IMG-20261015-WA0068.jpg',
      'IMG-20261015-WA0069.jpg',
      'IMG-20261015-WA0070.jpg',
    ]),
  },
  {
    id: 'blood-donation',
    title: 'Blood Donation',
    summary: 'A community blood donation camp.',
    shots: folder('blood-donation', 'Blood donation camp', [
      'IMG-20261015-WA0078.jpg',
      'IMG-20261015-WA0079.jpg',
      'IMG-20261015-WA0080.jpg',
      'IMG-20261015-WA0081.jpg',
      'IMG-20261015-WA0082.jpg',
      'IMG-20261015-WA0083.jpg',
    ]),
  },
  {
    id: 'cleanup-drive',
    title: 'Cleanup Drive',
    summary: 'Volunteers clearing waste from the water’s edge.',
    shots: [
      photo('Ngo Images/Cleanliness Gallery.webp', 'A community cleanliness drive'),
      ...folder('cleanup-drive', 'Cleanup drive', [
        'IMG-20261015-WA0075.jpg',
        'IMG-20261015-WA0076.jpg',
        'IMG-20261015-WA0077.jpg',
      ]),
    ],
  },
  {
    id: 'beach-cleanup',
    title: 'Beach Cleanup',
    summary: 'A shoreline cleanup with volunteers and collected waste.',
    shots: folder('beach-cleanup', 'Beach cleanup', [
      'new-1.jpeg',
      'new-2.jpeg',
      'new-3.jpeg',
      'new-4.jpeg',
      'IMG-20261015-WA0039.jpg',
      'IMG-20261015-WA0040.jpg',
      'IMG-20261015-WA0041.jpg',
      'IMG-20261015-WA0042.jpg',
      'IMG-20261015-WA0043.jpg',
      'IMG-20261015-WA0047.jpg',
      'IMG-20261015-WA0049.jpg',
    ]),
  },
  {
    id: 'tree-plantation',
    title: 'Tree Plantation',
    summary: 'Saplings planted with the community.',
    shots: folder('tree-plantation', 'Tree plantation', [
      'IMG-20261015-WA0013.jpg',
      'IMG-20261015-WA0014.jpg',
      'IMG-20261015-WA0015.jpg',
      'IMG-20261015-WA0016.jpg',
      'IMG-20261015-WA0017.jpg',
      'IMG-20261015-WA0018.jpg',
    ]),
  },
  {
    id: 'clean-water',
    title: 'Clean Water',
    summary: 'Water points set up for families nearby.',
    shots: [
      photo('Ngo Images/Clean water.webp', 'A clean water point'),
      photo('Ngo Images/clean water 2.webp', 'Clean water initiative'),
    ],
  },
  {
    id: 'jeevan-daan',
    title: 'Jeevan Daan',
    summary: 'Support for people who need care and nutrition.',
    shots: [photo('Ngo Images/Jeevan daan.png', 'Jeevan Daan support camp')],
  },
  {
    id: 'celebrations',
    title: 'Celebrations',
    summary: 'Rakshabandhan, birthdays, and a day out with the children.',
    shots: [
      ...folder('celebrate-event', 'Event celebration', ['img-1.jpg']),
      ...folder('rakshabandhan', 'Rakshabandhan celebration', [
        'IMG-20261015-WA0071.jpg',
        'IMG-20261015-WA0072.jpg',
        'IMG-20261015-WA0073.jpg',
        'IMG-20261015-WA0074.jpg',
      ]),
      photo('Ngo Images/IMG-20250525-WA0035.webp', 'An outdoor trip with children'),
      video(
        'https://www.youtube.com/embed/YjwBjuhxuPk?si=jGtQA7FPIy5uYoCv',
        'Birthday celebration film'
      ),
    ],
  },
  {
    id: 'films',
    title: 'Films & Podcasts',
    summary: 'Conversations with the founders and the community.',
    shots: [
      photo('Ngo Images/Founder podcast.webp', 'Founders recording a podcast'),
      video(
        'https://www.youtube.com/embed/EVOk80JgX60?si=XLWb-002hCJLxyQR',
        'Founders podcast film'
      ),
      photo('Ngo Images/Trans podcast.webp', 'A podcast conversation on transgender lives'),
      video(
        'https://www.youtube.com/embed/A-6C2ueDie8?si=shHf4bE-IL_AtfK-',
        'Podcast film on transgender lives'
      ),
    ],
  },
];
