import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const teams = [
  { name: 'Rajasthan Royals', played: 14, won: 9, lost: 5, points: 18, nrr: '+0.412' },
  { name: 'Kolkata Knight Riders', played: 14, won: 9, lost: 5, points: 18, nrr: '+0.318' },
  { name: 'Sunrisers Hyderabad', played: 14, won: 8, lost: 6, points: 16, nrr: '+0.271' },
  { name: 'Chennai Super Kings', played: 14, won: 8, lost: 6, points: 16, nrr: '+0.184' },
  { name: 'Royal Challengers Bengaluru', played: 14, won: 7, lost: 7, points: 14, nrr: '+0.102' },
  { name: 'Delhi Capitals', played: 14, won: 7, lost: 7, points: 14, nrr: '-0.021' },
  { name: 'Lucknow Super Giants', played: 14, won: 6, lost: 8, points: 12, nrr: '-0.145' },
  { name: 'Punjab Kings', played: 14, won: 5, lost: 9, points: 10, nrr: '-0.233' },
  { name: 'Mumbai Indians', played: 14, won: 5, lost: 9, points: 10, nrr: '-0.301' },
  { name: 'Gujarat Titans', played: 14, won: 4, lost: 10, points: 8, nrr: '-0.488' },
];

const orangeCap = [
  { rank: 1, name: 'Virat Kohli', team: 'RCB', value: '741 runs' },
  { rank: 2, name: 'Ruturaj Gaikwad', team: 'CSK', value: '671 runs' },
  { rank: 3, name: 'Travis Head', team: 'SRH', value: '567 runs' },
  { rank: 4, name: 'Sanju Samson', team: 'RR', value: '531 runs' },
  { rank: 5, name: 'KL Rahul', team: 'LSG', value: '520 runs' },
];

const purpleCap = [
  { rank: 1, name: 'Harshal Patel', team: 'PBKS', value: '24 wickets' },
  { rank: 2, name: 'Varun Chakaravarthy', team: 'KKR', value: '21 wickets' },
  { rank: 3, name: 'Jasprit Bumrah', team: 'MI', value: '20 wickets' },
  { rank: 4, name: 'T Natarajan', team: 'SRH', value: '19 wickets' },
  { rank: 5, name: 'Yuzvendra Chahal', team: 'RR', value: '18 wickets' },
];

async function main() {
  await prisma.teamStanding.deleteMany();
  await prisma.orangeCapEntry.deleteMany();
  await prisma.purpleCapEntry.deleteMany();

  await prisma.teamStanding.createMany({ data: teams });
  await prisma.orangeCapEntry.createMany({ data: orangeCap });
  await prisma.purpleCapEntry.createMany({ data: purpleCap });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
