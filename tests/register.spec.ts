import { test, expect } from '@playwright/test';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

test.describe('Registration API', () => {
  test.afterEach(async () => {
    await prisma.user.deleteMany({
      where: { email: 'test@example.com' },
    });
  });

  test('should register a new user with a photo', async ({ request }) => {
    test.setTimeout(120000);
    const response = await request.post('/api/auth/register', {
      multipart: {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'password123',
        role: 'STUDENT',
        photo: {
          name: 'test.jpg',
          mimeType: 'image/jpeg',
          buffer: Buffer.from('test'),
        },
      },
    });

    expect(response.status()).toBe(200);
    const { user } = await response.json();
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('firstName', 'Test');
    expect(user).toHaveProperty('lastName', 'User');
    expect(user).toHaveProperty('email', 'test@example.com');
    expect(user).toHaveProperty('role', 'STUDENT');

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    expect(dbUser).toHaveProperty('photoUrl');
    expect(dbUser?.photoUrl).toContain('data:image/jpeg;base64,');
  });
});
