import image0_1 from '@/assets/room-references/bedroom-1.jpg.asset.json';
import image0_2 from '@/assets/room-references/bedroom-2.jpg.asset.json';
import image0_3 from '@/assets/room-references/bedroom-3.jpg.asset.json';
import image0_4 from '@/assets/room-references/bedroom-4.jpg.asset.json';
import image1_1 from '@/assets/room-references/hall-1.jpg.asset.json';
import image1_2 from '@/assets/room-references/hall-2.jpg.asset.json';
import image1_3 from '@/assets/room-references/hall-3.jpg.asset.json';
import image1_4 from '@/assets/room-references/hall-4.jpg.asset.json';
import image2_1 from '@/assets/room-references/bathroom-1.jpg.asset.json';
import image2_2 from '@/assets/room-references/bathroom-2.jpg.asset.json';
import image2_3 from '@/assets/room-references/bathroom-3.jpg.asset.json';
import image2_4 from '@/assets/room-references/bathroom-4.jpg.asset.json';
import image3_1 from '@/assets/room-references/kitchen-1.jpg.asset.json';
import image3_2 from '@/assets/room-references/kitchen-2.jpg.asset.json';
import image3_3 from '@/assets/room-references/kitchen-3.jpg.asset.json';
import image3_4 from '@/assets/room-references/kitchen-4.jpg.asset.json';
import image4_1 from '@/assets/room-references/parking-1.jpg.asset.json';
import image4_2 from '@/assets/room-references/parking-2.jpg.asset.json';
import image4_3 from '@/assets/room-references/parking-3.jpg.asset.json';
import image4_4 from '@/assets/room-references/parking-4.jpg.asset.json';
import image5_1 from '@/assets/room-references/puja-room-1.jpg.asset.json';
import image5_2 from '@/assets/room-references/puja-room-2.jpg.asset.json';
import image5_3 from '@/assets/room-references/puja-room-3.jpg.asset.json';
import image5_4 from '@/assets/room-references/puja-room-4.jpg.asset.json';
import image6_1 from '@/assets/room-references/dining-1.jpg.asset.json';
import image6_2 from '@/assets/room-references/dining-2.jpg.asset.json';
import image6_3 from '@/assets/room-references/dining-3.jpg.asset.json';
import image6_4 from '@/assets/room-references/dining-4.jpg.asset.json';
import image7_1 from '@/assets/room-references/guest-room-1.jpg.asset.json';
import image7_2 from '@/assets/room-references/guest-room-2.jpg.asset.json';
import image7_3 from '@/assets/room-references/guest-room-3.jpg.asset.json';
import image7_4 from '@/assets/room-references/guest-room-4.jpg.asset.json';
import image8_1 from '@/assets/room-references/living-room-1.jpg.asset.json';
import image8_2 from '@/assets/room-references/living-room-2.jpg.asset.json';
import image8_3 from '@/assets/room-references/living-room-3.jpg.asset.json';
import image8_4 from '@/assets/room-references/living-room-4.jpg.asset.json';
import image9_1 from '@/assets/room-references/house-elevation-1.jpg.asset.json';
import image9_2 from '@/assets/room-references/house-elevation-2.jpg.asset.json';
import image9_3 from '@/assets/room-references/house-elevation-3.jpg.asset.json';
import image9_4 from '@/assets/room-references/house-elevation-4.jpg.asset.json';
import image10_1 from '@/assets/room-references/outdoor-space-1.jpg.asset.json';
import image10_2 from '@/assets/room-references/outdoor-space-2.jpg.asset.json';
import image10_3 from '@/assets/room-references/outdoor-space-3.jpg.asset.json';
import image10_4 from '@/assets/room-references/outdoor-space-4.jpg.asset.json';
import image11_1 from '@/assets/room-references/utility-1.jpg.asset.json';
import image11_2 from '@/assets/room-references/utility-2.jpg.asset.json';
import image11_3 from '@/assets/room-references/utility-3.jpg.asset.json';
import image11_4 from '@/assets/room-references/utility-4.jpg.asset.json';
import image12_1 from '@/assets/room-references/study-1.jpg.asset.json';
import image12_2 from '@/assets/room-references/study-2.jpg.asset.json';
import image12_3 from '@/assets/room-references/study-3.jpg.asset.json';
import image12_4 from '@/assets/room-references/study-4.jpg.asset.json';

export type RoomReference = { id: string; title: string; subtitle: string; image: string };

export const roomReferences = {
  "Bedroom": [
    { id: "oak", title: "Warm oak retreat", subtitle: "Oak headboard, cream linen, tall windows", image: image0_1.url },
    { id: "sage", title: "Soft sage bedroom", subtitle: "Sage walls, cane bed, soft cotton", image: image0_2.url },
    { id: "airy", title: "Light and airy", subtitle: "White plaster arches, light ash wood bed", image: image0_3.url },
    { id: "walnut", title: "Earthy walnut", subtitle: "Walnut bed, terracotta linen, layered lamps", image: image0_4.url },
  ],
  "Hall": [
    { id: "hall-1", title: "Sunlit entrance", subtitle: "Bright entrance hall with oak console and stone floor", image: image1_1.url },
    { id: "hall-2", title: "Timber welcome", subtitle: "Indian foyer with fluted timber wall and brass lamp", image: image1_2.url },
    { id: "hall-3", title: "Smart storage hall", subtitle: "Narrow entry corridor with built-in shoe storage", image: image1_3.url },
    { id: "hall-4", title: "Skylit double height", subtitle: "Open double-height hall with skylight and stair", image: image1_4.url },
  ],
  "Bathroom": [
    { id: "bathroom-1", title: "Natural stone calm", subtitle: "Beige stone bathroom, walk-in shower, oak vanity", image: image2_1.url },
    { id: "bathroom-2", title: "Sage tile refresh", subtitle: "Compact Indian bathroom with sage tile and brass fixtures", image: image2_2.url },
    { id: "bathroom-3", title: "Terrazzo and arches", subtitle: "White terrazzo bathroom with arched mirror", image: image2_3.url },
    { id: "bathroom-4", title: "Slate and walnut", subtitle: "Dark slate bathroom with glass shower and walnut vanity", image: image2_4.url },
  ],
  "Kitchen": [
    { id: "kitchen-1", title: "Warm oak kitchen", subtitle: "Warm oak U-shaped kitchen with cream stone countertop", image: image3_1.url },
    { id: "kitchen-2", title: "Sage parallel kitchen", subtitle: "Sage green parallel kitchen, daylight, brass handles", image: image3_2.url },
    { id: "kitchen-3", title: "Compact L-shaped kitchen", subtitle: "White and timber L-shaped compact Indian kitchen", image: image3_3.url },
    { id: "kitchen-4", title: "Earthy island kitchen", subtitle: "Terracotta and walnut kitchen with island and pantry", image: image3_4.url },
  ],
  "Parking": [
    { id: "parking-1", title: "Covered home porch", subtitle: "Covered single-car porch beside an Indian home, tiled floor", image: image4_1.url },
    { id: "parking-2", title: "Timber canopy carport", subtitle: "Modern two-car residential carport with timber canopy", image: image4_2.url },
    { id: "parking-3", title: "Pergola parking", subtitle: "Compact shaded home parking with pergola and planters", image: image4_3.url },
    { id: "parking-4", title: "Open stilt parking", subtitle: "Ground floor stilt parking of a small Indian house, neat columns", image: image4_4.url },
  ],
  "Puja room": [
    { id: "puja-room-1", title: "Marble sanctuary", subtitle: "White marble home mandir with carved screen and brass lamps", image: image5_1.url },
    { id: "puja-room-2", title: "Timber puja alcove", subtitle: "Warm timber puja alcove with subtle backlighting", image: image5_2.url },
    { id: "puja-room-3", title: "Compact stone mandir", subtitle: "Compact cream stone puja room with lotus brass accessories", image: image5_3.url },
    { id: "puja-room-4", title: "Traditional teak shrine", subtitle: "Traditional Indian puja room with carved teak shrine and sunlight", image: image5_4.url },
  ],
  "Dining": [
    { id: "dining-1", title: "Oak and cane dining", subtitle: "Oak dining table with cane chairs beside sunlit windows", image: image6_1.url },
    { id: "dining-2", title: "Walnut gathering", subtitle: "Walnut dining table under simple pendant, cream room", image: image6_2.url },
    { id: "dining-3", title: "Compact round dining", subtitle: "Small round dining table in bright compact Indian apartment", image: image6_3.url },
    { id: "dining-4", title: "Garden-facing dining", subtitle: "Stone dining table with upholstered chairs and garden outlook", image: image6_4.url },
  ],
  "Guest room": [
    { id: "guest-room-1", title: "Twin-bed welcome", subtitle: "Compact guest bedroom with twin beds and warm linen", image: image7_1.url },
    { id: "guest-room-2", title: "Soft blue guest suite", subtitle: "Simple queen guest bed with muted blue textiles", image: image7_2.url },
    { id: "guest-room-3", title: "Flexible guest space", subtitle: "Guest bedroom with wall bed and compact reading nook", image: image7_3.url },
    { id: "guest-room-4", title: "Teak and linen retreat", subtitle: "Indian guest suite with teak bed and woven rug", image: image7_4.url },
  ],
  "Living room": [
    { id: "living-room-1", title: "Light neutral lounge", subtitle: "Cream sofa living room with oak joinery and morning light", image: image8_1.url },
    { id: "living-room-2", title: "Terracotta gathering", subtitle: "Warm terracotta living room with cane chairs and plants", image: image8_2.url },
    { id: "living-room-3", title: "Sage reading lounge", subtitle: "Sage and timber living room with low bookcase", image: image8_3.url },
    { id: "living-room-4", title: "Stone and walnut living", subtitle: "Contemporary Indian living room with stone floor and walnut furniture", image: image8_4.url },
  ],
  "House elevation": [
    { id: "house-elevation-1", title: "Timber-screen facade", subtitle: "Two-storey Indian house facade with cream plaster and timber screens", image: image9_1.url },
    { id: "house-elevation-2", title: "Brick and concrete home", subtitle: "Contemporary compact house with brick and concrete facade", image: image9_2.url },
    { id: "house-elevation-3", title: "Courtyard roofline", subtitle: "Indian courtyard home elevation with tiled roof and stone walls", image: image9_3.url },
    { id: "house-elevation-4", title: "Green balcony facade", subtitle: "Modern three-storey home with recessed balconies and greenery", image: image9_4.url },
  ],
  "Outdoor space": [
    { id: "outdoor-space-1", title: "Planted courtyard", subtitle: "Planted Indian courtyard with stone paving and bench", image: image10_1.url },
    { id: "outdoor-space-2", title: "Balcony garden", subtitle: "Small residential balcony garden with cane seating", image: image10_2.url },
    { id: "outdoor-space-3", title: "Rooftop retreat", subtitle: "Rooftop terrace with pergola, planters and evening light", image: image10_3.url },
    { id: "outdoor-space-4", title: "Shaded garden patio", subtitle: "Garden patio with terracotta paving and shaded dining", image: image10_4.url },
  ],
  "Utility": [
    { id: "utility-1", title: "Organised laundry", subtitle: "Clean laundry utility room with washer and wall cabinets", image: image11_1.url },
    { id: "utility-2", title: "Utility balcony", subtitle: "Compact Indian utility balcony with sink and drying rail", image: image11_2.url },
    { id: "utility-3", title: "Storage and mudroom", subtitle: "Utility room with mudroom bench and tall storage", image: image11_3.url },
    { id: "utility-4", title: "Sunlit service area", subtitle: "Sunlit home service area with laundry counter and plants", image: image11_4.url },
  ],
  "Study": [
    { id: "study-1", title: "Garden-facing oak desk", subtitle: "Oak home study desk facing garden window", image: image12_1.url },
    { id: "study-2", title: "Sage library study", subtitle: "Compact Indian study with built-in shelves and sage walls", image: image12_2.url },
    { id: "study-3", title: "Walnut work corner", subtitle: "Walnut study desk with task lamp and cream walls", image: image12_3.url },
    { id: "study-4", title: "Shared daylight study", subtitle: "Light-filled two-person home study with white cabinetry", image: image12_4.url },
  ],
} satisfies Record<string, RoomReference[]>;
