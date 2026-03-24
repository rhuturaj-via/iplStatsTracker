import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/ipl/summary', async (req, res) => {
  try {
    const [teams, orangeCap, purpleCap] = await Promise.all([
      prisma.teamStanding.findMany({ orderBy: [{ points: 'desc' }, { nrr: 'desc' }] }),
      prisma.orangeCapEntry.findMany({ orderBy: { rank: 'asc' } }),
      prisma.purpleCapEntry.findMany({ orderBy: { rank: 'asc' } }),
    ]);

    res.json({
      overview: {
        matchesTracked: teams.reduce((sum, team) => sum + team.played, 0) / 2,
        teams: teams.length,
      },
      pointsTable: teams,
      orangeCap,
      purpleCap,
    });
  } catch (error) {
    console.error('Failed to load IPL summary', error);
    res.status(500).json({ error: 'Failed to load IPL summary' });
  }
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening on port 3001');
});
