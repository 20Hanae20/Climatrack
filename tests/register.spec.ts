import { test, expect } from '@playwright/test';
import { connectDB } from '../src/lib/db';
import User from '../src/models/User';

test.describe('Registration API', () => {
  test.beforeAll(async () => {
    await connectDB();
  });

  test.afterEach(async () => {
    await User.deleteMany({ email: 'test@example.com' });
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

    const dbUser = await User.findById(user.id).lean();

    expect(dbUser).toHaveProperty('photoUrl');
    expect((dbUser as any)?.photoUrl).toContain('data:image/jpeg;base64,');
  });
});
