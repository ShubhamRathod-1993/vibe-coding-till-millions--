import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  
  await prisma.user.upsert({
    where: { email: 'admin@genzriot.com' },
    update: {},
    create: {
      email: 'admin@genzriot.com',
      username: 'admin',
      password: adminPassword,
      name: 'Admin User',
      role: 'ADMIN',
      emailVerified: true,
    },
  });

  // Create sample users
  const users = [
    { email: 'user1@genzriot.com', username: 'user1', name: 'User One' },
    { email: 'user2@genzriot.com', username: 'user2', name: 'User Two' },
    { email: 'user3@genzriot.com', username: 'user3', name: 'User Three' },
  ];

  for (const user of users) {
    const password = await bcrypt.hash('password123', 10);
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        email: user.email,
        username: user.username,
        password: password,
        name: user.name,
        emailVerified: true,
      },
    });
  }

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
