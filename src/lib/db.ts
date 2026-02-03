import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DB_PATH, 'users.json');
const CAMPAIGNS_FILE = path.join(DB_PATH, 'campaigns.json');
const SUBSCRIBERS_FILE = path.join(DB_PATH, 'subscribers.json');

// Ensure data directory exists
if (!fs.existsSync(DB_PATH)) {
  fs.mkdirSync(DB_PATH, { recursive: true });
}

// Initialize files if they don't exist
const initFile = (filePath: string, defaultData: unknown[] = []) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
  }
};

initFile(USERS_FILE);
initFile(CAMPAIGNS_FILE);
initFile(SUBSCRIBERS_FILE);

// Types
export interface User {
  id: string;
  email: string;
  name: string | null;
  password: string;
  createdAt: string;
  updatedAt: string;
}

export interface Campaign {
  id: string;
  name: string;
  slug: string;
  headline: string;
  description: string | null;
  logoUrl: string | null;
  bgColor: string;
  textColor: string;
  buttonColor: string;
  buttonText: string;
  successMessage: string;
  referralEnabled: boolean;
  referralReward: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface Subscriber {
  id: string;
  email: string;
  referralCode: string;
  referredBy: string | null;
  referralCount: number;
  position: number;
  createdAt: string;
  campaignId: string;
}

// Helper functions
const readJSON = <T>(filePath: string): T[] => {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
};

const writeJSON = <T>(filePath: string, data: T[]): void => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

const generateId = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

// User operations
export const db = {
  users: {
    findByEmail: (email: string): User | undefined => {
      const users = readJSON<User>(USERS_FILE);
      return users.find(u => u.email === email);
    },
    findById: (id: string): User | undefined => {
      const users = readJSON<User>(USERS_FILE);
      return users.find(u => u.id === id);
    },
    create: (data: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User => {
      const users = readJSON<User>(USERS_FILE);
      const now = new Date().toISOString();
      const user: User = {
        ...data,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      users.push(user);
      writeJSON(USERS_FILE, users);
      return user;
    },
  },
  campaigns: {
    findBySlug: (slug: string): Campaign | undefined => {
      const campaigns = readJSON<Campaign>(CAMPAIGNS_FILE);
      return campaigns.find(c => c.slug === slug);
    },
    findById: (id: string): Campaign | undefined => {
      const campaigns = readJSON<Campaign>(CAMPAIGNS_FILE);
      return campaigns.find(c => c.id === id);
    },
    findByUserId: (userId: string): Campaign[] => {
      const campaigns = readJSON<Campaign>(CAMPAIGNS_FILE);
      return campaigns.filter(c => c.userId === userId);
    },
    create: (data: Omit<Campaign, 'id' | 'createdAt' | 'updatedAt'>): Campaign => {
      const campaigns = readJSON<Campaign>(CAMPAIGNS_FILE);
      const now = new Date().toISOString();
      const campaign: Campaign = {
        ...data,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      campaigns.push(campaign);
      writeJSON(CAMPAIGNS_FILE, campaigns);
      return campaign;
    },
    update: (id: string, data: Partial<Campaign>): Campaign | undefined => {
      const campaigns = readJSON<Campaign>(CAMPAIGNS_FILE);
      const index = campaigns.findIndex(c => c.id === id);
      if (index === -1) return undefined;
      campaigns[index] = {
        ...campaigns[index],
        ...data,
        updatedAt: new Date().toISOString(),
      };
      writeJSON(CAMPAIGNS_FILE, campaigns);
      return campaigns[index];
    },
    delete: (id: string): boolean => {
      const campaigns = readJSON<Campaign>(CAMPAIGNS_FILE);
      const index = campaigns.findIndex(c => c.id === id);
      if (index === -1) return false;
      campaigns.splice(index, 1);
      writeJSON(CAMPAIGNS_FILE, campaigns);
      // Also delete associated subscribers
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      const filtered = subscribers.filter(s => s.campaignId !== id);
      writeJSON(SUBSCRIBERS_FILE, filtered);
      return true;
    },
  },
  subscribers: {
    findByCampaignId: (campaignId: string): Subscriber[] => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      return subscribers.filter(s => s.campaignId === campaignId);
    },
    findByEmail: (email: string, campaignId: string): Subscriber | undefined => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      return subscribers.find(s => s.email === email && s.campaignId === campaignId);
    },
    findByReferralCode: (referralCode: string): Subscriber | undefined => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      return subscribers.find(s => s.referralCode === referralCode);
    },
    create: (data: Omit<Subscriber, 'id' | 'createdAt' | 'position' | 'referralCode' | 'referralCount'>): Subscriber => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      const campaignSubscribers = subscribers.filter(s => s.campaignId === data.campaignId);
      const position = campaignSubscribers.length + 1;
      const referralCode = generateId().substring(0, 8).toUpperCase();
      const subscriber: Subscriber = {
        ...data,
        id: generateId(),
        position,
        referralCode,
        referralCount: 0,
        createdAt: new Date().toISOString(),
      };
      subscribers.push(subscriber);
      writeJSON(SUBSCRIBERS_FILE, subscribers);
      return subscriber;
    },
    incrementReferral: (referralCode: string): void => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      const index = subscribers.findIndex(s => s.referralCode === referralCode);
      if (index !== -1) {
        subscribers[index].referralCount++;
        writeJSON(SUBSCRIBERS_FILE, subscribers);
      }
    },
    count: (campaignId: string): number => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      return subscribers.filter(s => s.campaignId === campaignId).length;
    },
    getStats: (campaignId: string) => {
      const subscribers = readJSON<Subscriber>(SUBSCRIBERS_FILE);
      const campaignSubs = subscribers.filter(s => s.campaignId === campaignId);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayISO = today.toISOString();

      const signupsToday = campaignSubs.filter(s => s.createdAt >= todayISO).length;
      const referrals = campaignSubs.filter(s => s.referredBy).length;

      // Daily signups for last 7 days
      const dailySignups: { date: string; count: number }[] = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);
        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);

        const count = campaignSubs.filter(s => {
          const subDate = new Date(s.createdAt);
          return subDate >= date && subDate < nextDate;
        }).length;

        dailySignups.push({
          date: date.toLocaleDateString('en-US', { weekday: 'short' }),
          count,
        });
      }

      return {
        total: campaignSubs.length,
        signupsToday,
        referrals,
        dailySignups,
      };
    },
  },
};
