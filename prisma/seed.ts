import { PrismaClient } from "@prisma/client";
import { hashSync } from "bcryptjs";

const prisma = new PrismaClient();

const projects = [
  {
    title: "Royal Heritage Residency",
    slug: "royal-heritage-residency",
    description:
      "Luxurious apartments inspired by Rajasthani architecture in the heart of Bhilwara's prime residential zone.",
    longDescription:
      "Royal Heritage Residency brings the grandeur of Rajasthan's royal legacy to modern living. Located in the rapidly developing Pur Road area of Bhilwara, these premium apartments feature Rajasthani jharokha-style balconies, spacious interiors with Italian marble flooring, and modular kitchens. The gated community offers a swimming pool, landscaped gardens with traditional fountains, a well-equipped gymnasium, and a grand clubhouse inspired by Rajput architecture. With proximity to schools, hospitals, and the textile market hub, it's the perfect blend of heritage and convenience.",
    price: 3500000,
    priceLabel: "Starting from ₹35 Lakhs",
    location: "Pur Road, Bhilwara",
    city: "Bhilwara",
    state: "Rajasthan",
    type: "Apartment",
    status: "Ready to Move",
    bedrooms: "2, 3 BHK",
    area: "1100 - 1800 sq.ft.",
    amenities: JSON.stringify([
      "Swimming Pool",
      "Gym",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "24/7 Security",
      "Power Backup",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop",
    ]),
    featured: true,
  },
  {
    title: "Mewar Lake View Villas",
    slug: "mewar-lake-view-villas",
    description:
      "Exclusive lakeside villas offering breathtaking views of Lake Pichola in the City of Lakes.",
    longDescription:
      "Mewar Lake View Villas is an ultra-premium villa project nestled in the Aravalli foothills overlooking the majestic Lake Pichola in Udaipur. Each villa is a masterpiece of contemporary design fused with traditional Mewari craftsmanship — featuring hand-carved stone facades, private courtyards with water features, and rooftop terraces with panoramic lake and palace views. The community includes a spa and wellness center, an infinity pool, concierge services, and curated heritage walks. Perfect for those who desire a lifestyle reminiscent of Udaipur's royal past.",
    price: 25000000,
    priceLabel: "Starting from ₹2.5 Crores",
    location: "Fatehsagar Area, Udaipur",
    city: "Udaipur",
    state: "Rajasthan",
    type: "Villa",
    status: "Under Construction",
    bedrooms: "4, 5 BHK",
    area: "3500 - 5200 sq.ft.",
    amenities: JSON.stringify([
      "Lake View",
      "Private Courtyard",
      "Infinity Pool",
      "Spa & Wellness",
      "Concierge Service",
      "Rooftop Terrace",
      "Valet Parking",
      "24/7 Security",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    ]),
    featured: true,
  },
  {
    title: "Chittorgarh Fort View Heights",
    slug: "chittorgarh-fort-view-heights",
    description:
      "Premium apartments with stunning views of the historic Chittorgarh Fort, blending history with modern living.",
    longDescription:
      "Chittorgarh Fort View Heights offers a once-in-a-lifetime opportunity to live in the shadow of India's largest fort. These thoughtfully designed apartments feature large windows framing the iconic fort, premium Kotah stone flooring, and spacious balconies perfect for enjoying spectacular sunsets over the Aravalli range. The project includes a heritage-themed clubhouse, a jogging track with fort views, a swimming pool, and a multi-purpose sports court. Located near the Gambhiri River and well-connected to the city center, this is where history meets modern comfort.",
    price: 2800000,
    priceLabel: "Starting from ₹28 Lakhs",
    location: "Fort Road, Chittorgarh",
    city: "Chittorgarh",
    state: "Rajasthan",
    type: "Apartment",
    status: "Ready to Move",
    bedrooms: "2, 3 BHK",
    area: "950 - 1600 sq.ft.",
    amenities: JSON.stringify([
      "Fort View",
      "Swimming Pool",
      "Jogging Track",
      "Clubhouse",
      "Sports Court",
      "Parking",
      "24/7 Security",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&h=600&fit=crop",
    ]),
    featured: true,
  },
  {
    title: "Pink City Paradise",
    slug: "pink-city-paradise",
    description:
      "Opulent residential towers in Jaipur's most coveted neighborhood with world-class amenities.",
    longDescription:
      "Pink City Paradise is Jaipur's most anticipated luxury residential project, located in the upscale Vaishali Nagar area. These high-rise towers offer panoramic views of the Nahargarh hills and the city's stunning pink-hued skyline. Each apartment features designer interiors with Jaipur's signature blue pottery accents, smart home automation, VRV air conditioning, and imported fixtures. Residents enjoy access to a temperature-controlled swimming pool, a rooftop lounge bar, a state-of-the-art fitness center, yoga studio, and a vibrant retail arcade on the ground floor. Excellent connectivity to Jaipur International Airport and the metro line.",
    price: 8500000,
    priceLabel: "Starting from ₹85 Lakhs",
    location: "Vaishali Nagar, Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    type: "Apartment",
    status: "Under Construction",
    bedrooms: "3, 4 BHK",
    area: "1800 - 3200 sq.ft.",
    amenities: JSON.stringify([
      "Rooftop Lounge",
      "Swimming Pool",
      "Smart Home",
      "Gym",
      "Yoga Studio",
      "Retail Arcade",
      "Metro Connectivity",
      "Valet Parking",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop",
    ]),
    featured: true,
  },
  {
    title: "Blue City Haveli Plots",
    slug: "blue-city-haveli-plots",
    description:
      "Premium residential plots in a gated township near Jodhpur's iconic Mehrangarh Fort.",
    longDescription:
      "Blue City Haveli Plots offers an exclusive collection of residential plots in a meticulously planned gated township on Pali Road, Jodhpur. Each plot comes with pre-laid underground utilities, wide sandstone-paved roads, and lush green boulevards. The township features a grand haveli-style clubhouse, a swimming pool, jogging and cycling tracks, and a dedicated meditation garden. With the majestic Mehrangarh Fort as your backdrop and the Thar Desert's golden sunsets as your evening view, Blue City Haveli Plots is the canvas for your dream Rajasthani home.",
    price: 2200000,
    priceLabel: "Starting from ₹22 Lakhs",
    location: "Pali Road, Jodhpur",
    city: "Jodhpur",
    state: "Rajasthan",
    type: "Plot",
    status: "Upcoming",
    bedrooms: null,
    area: "1200 - 3000 sq.ft.",
    amenities: JSON.stringify([
      "Gated Community",
      "Clubhouse",
      "Swimming Pool",
      "Jogging Track",
      "Meditation Garden",
      "Children's Play Area",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1448630360428-65456659e5ab?w=800&h=600&fit=crop",
    ]),
    featured: false,
  },
  {
    title: "Textile City Business Hub",
    slug: "textile-city-business-hub",
    description:
      "Modern commercial office and retail spaces in Bhilwara's emerging business district.",
    longDescription:
      "Textile City Business Hub is Bhilwara's first Grade-A commercial complex, strategically located on the bustling Ajmer Road. Designed to serve the city's thriving textile and trading community, it offers premium office spaces, showrooms, and retail units with contemporary glass facades, high-speed elevators, and intelligent building management systems. The complex features ample parking, a food court, conference facilities, and 24/7 power backup. Its prime location ensures excellent visibility and footfall, making it ideal for businesses looking for a prestigious commercial address in Rajasthan's textile capital.",
    price: 4500000,
    priceLabel: "Starting from ₹45 Lakhs",
    location: "Ajmer Road, Bhilwara",
    city: "Bhilwara",
    state: "Rajasthan",
    type: "Commercial",
    status: "Ready to Move",
    bedrooms: null,
    area: "500 - 5000 sq.ft.",
    amenities: JSON.stringify([
      "High-Speed Elevators",
      "Power Backup",
      "Central AC",
      "Food Court",
      "Conference Room",
      "Ample Parking",
      "24/7 Security",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
    ]),
    featured: false,
  },
  {
    title: "Aravalli Green Valley",
    slug: "aravalli-green-valley",
    description:
      "Eco-friendly apartments surrounded by the Aravalli hills, offering a serene lifestyle in Udaipur.",
    longDescription:
      "Aravalli Green Valley is a thoughtfully designed eco-friendly residential project set amidst the lush greenery of the Aravalli hills on Kodiyat Road, Udaipur. The project emphasizes sustainable living with rainwater harvesting, solar panels, an organic kitchen garden, and extensive green landscaping. Each apartment features large French windows for natural light and ventilation, bamboo flooring options, and terrace gardens. Residents enjoy access to nature trails, a yoga pavilion, a swimming pool fed by natural springs, and a community organic farm. The perfect retreat for those who value nature without compromising on modern conveniences.",
    price: 5500000,
    priceLabel: "Starting from ₹55 Lakhs",
    location: "Kodiyat Road, Udaipur",
    city: "Udaipur",
    state: "Rajasthan",
    type: "Apartment",
    status: "Under Construction",
    bedrooms: "2, 3 BHK",
    area: "1100 - 2000 sq.ft.",
    amenities: JSON.stringify([
      "Nature Trails",
      "Organic Garden",
      "Solar Powered",
      "Rainwater Harvesting",
      "Swimming Pool",
      "Yoga Pavilion",
      "Cycling Track",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    ]),
    featured: false,
  },
  {
    title: "Shekhawati Heritage Villas",
    slug: "shekhawati-heritage-villas",
    description:
      "Luxurious villas with hand-painted fresco facades inspired by Shekhawati's legendary havelis.",
    longDescription:
      "Shekhawati Heritage Villas in Jaipur's Mansarovar Extension brings the legendary art of Shekhawati to your doorstep. Each villa features a stunning hand-painted fresco facade, a private courtyard with a traditional water feature, and interiors adorned with local artisan craftsmanship. The gated community includes a heritage art gallery, a swimming pool, a wellness spa with traditional Rajasthani therapies, and a community hall for celebrations. Built with local Jodhpur sandstone and equipped with modern amenities including smart home systems and solar power, these villas are a celebration of Rajasthan's rich cultural heritage.",
    price: 18000000,
    priceLabel: "Starting from ₹1.8 Crores",
    location: "Mansarovar Extension, Jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    type: "Villa",
    status: "Upcoming",
    bedrooms: "4, 5 BHK",
    area: "3500 - 5500 sq.ft.",
    amenities: JSON.stringify([
      "Private Courtyard",
      "Art Gallery",
      "Swimming Pool",
      "Wellness Spa",
      "Smart Home",
      "Solar Power",
      "Community Hall",
      "24/7 Security",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
    ]),
    featured: false,
  },
  {
    title: "Mandore Garden Residency",
    slug: "mandore-garden-residency",
    description:
      "Affordable luxury apartments near Jodhpur's historic Mandore Gardens with modern amenities.",
    longDescription:
      "Mandore Garden Residency offers the perfect combination of affordability and luxury in Jodhpur's serene Mandore area. Inspired by the nearby historic Mandore Gardens, the project features beautifully landscaped common areas with traditional Rajasthani chhatri-style pavilions, water channels, and native desert plants. Each apartment is designed to maximize natural light and ventilation with cross-ventilation design suited to Jodhpur's climate. Amenities include a temperature-controlled swimming pool, a gym, indoor games room, and a rooftop party area with panoramic views of the Blue City. Close to schools, hospitals, and the Jodhpur-Jaisalmer highway.",
    price: 3200000,
    priceLabel: "Starting from ₹32 Lakhs",
    location: "Mandore Road, Jodhpur",
    city: "Jodhpur",
    state: "Rajasthan",
    type: "Apartment",
    status: "Ready to Move",
    bedrooms: "1, 2, 3 BHK",
    area: "650 - 1500 sq.ft.",
    amenities: JSON.stringify([
      "Swimming Pool",
      "Gym",
      "Rooftop Party Area",
      "Indoor Games",
      "Landscaped Garden",
      "Parking",
      "Power Backup",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
    ]),
    featured: false,
  },
  {
    title: "Mewad Lakeshore Plots",
    slug: "mewad-lakeshore-plots",
    description:
      "Exclusive villa plots near Rajsamand Lake with panoramic Aravalli views in Bhilwara district.",
    longDescription:
      "Mewad Lakeshore Plots is a premium plotted development located on the Bhilwara-Rajsamand highway, offering stunning views of the Aravalli range and proximity to the historic Rajsamand Lake. Each plot is part of a gated community with wide tree-lined internal roads, underground utility lines, and dedicated green buffer zones. The township features a lakeside clubhouse, a swimming pool, tennis and badminton courts, and a scenic jogging trail along the ridge. With excellent connectivity to both Bhilwara and Udaipur via NH-48, this is the ideal investment for those seeking a peaceful yet connected lifestyle in the Mewad region.",
    price: 1800000,
    priceLabel: "Starting from ₹18 Lakhs",
    location: "Bhilwara-Rajsamand Highway, Bhilwara",
    city: "Bhilwara",
    state: "Rajasthan",
    type: "Plot",
    status: "Under Construction",
    bedrooms: null,
    area: "1500 - 4000 sq.ft.",
    amenities: JSON.stringify([
      "Lake Proximity",
      "Gated Community",
      "Clubhouse",
      "Swimming Pool",
      "Tennis Court",
      "Jogging Trail",
      "24/7 Security",
    ]),
    images: JSON.stringify([
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    ]),
    featured: false,
  },
];

async function main() {
  console.log("Seeding database...");

  // Clear existing data
  await prisma.interest.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  await prisma.user.create({
    data: {
      name: "Admin",
      email: "demo@realestate.com",
      password: hashSync("password123", 10),
      phone: "+91 9876543210",
      role: "admin",
    },
  });

  // Create projects
  for (const project of projects) {
    await prisma.project.create({ data: project });
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
