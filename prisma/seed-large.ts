import { db } from '@/db';
import seedData from './fixtures/large_data.json';

// Generate a random date between now and maxDays in the future
function getRandomFutureDate(maxDays: number = 365): Date {
  const futureDate = new Date();
  const randomDays = Math.floor(Math.random() * maxDays) + 1;
  futureDate.setDate(futureDate.getDate() + randomDays);
  return futureDate;
}

async function main() {
  console.log('Starting large database seed (50 conferences)...');

  // Clear existing data
  await db.registration.deleteMany();
  await db.favorite.deleteMany();
  await db.conference.deleteMany();
  await db.speaker.deleteMany();
  await db.session.deleteMany();
  await db.account.deleteMany();
  await db.user.deleteMany();

  console.log('Cleared existing data');

  // Create users
  const userMap = new Map<string, string>();
  
  for (const userData of seedData.users) {
    const { id: tempId, emailVerified, ...data } = userData;
    const user = await db.user.create({ 
      data: {
        ...data,
        emailVerified: emailVerified ? new Date(emailVerified) : null
      }
    });
    userMap.set(tempId, user.id);
  }

  console.log(`Created ${seedData.users.length} users`);

  // Create speakers
  const speakerMap = new Map<string, string>();
  
  for (const speakerData of seedData.speakers) {
    const { id: tempId, ...data } = speakerData;
    const speaker = await db.speaker.create({ 
      data: {
        ...data,
        avatarUrl: null,
      }
    });
    speakerMap.set(tempId, speaker.id);
  }

  console.log(`Created ${seedData.speakers.length} speakers`);

  // Create conferences with speaker connections
  const conferenceIds: string[] = [];

  for (const conferenceData of seedData.conferences) {
    const { speakerIds, category, ...data } = conferenceData as any;
    
    const conference = await db.conference.create({
      data: {
        ...data,
        category: category, // Already a JSON string in the fixture
        imageUrl: null,
        date: getRandomFutureDate(365), // Random date within next year
        speakers: {
          connect: speakerIds.map((id: string) => ({ 
            id: speakerMap.get(id) 
          }))
        }
      }
    });
    conferenceIds.push(conference.id);
  }

  console.log(`Created ${seedData.conferences.length} conferences`);

  // Create registrations
  for (const regData of seedData.registrations) {
    const { userId, conferenceId, name, email, phone, company, registeredAt } = regData as any;
    await db.registration.create({
      data: {
        userId: userMap.get(userId)!,
        conferenceId: conferenceIds[conferenceId],
        name,
        email,
        phone: phone || null,
        company: company || null,
        registeredAt: new Date(registeredAt)
      }
    });
  }

  console.log(`Created ${seedData.registrations.length} registrations`);

  // Create favorites
  for (const favData of seedData.favorites) {
    await db.favorite.create({
      data: {
        userId: userMap.get(favData.userId)!,
        conferenceId: conferenceIds[favData.conferenceId],
      }
    });
  }

  console.log(`Created ${seedData.favorites.length} favorites`);
  console.log('Large database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
