
import { POST } from '../src/app/api/auth/register/route';
import { PrismaClient } from '@prisma/client';
import { NextRequest } from 'next/server';
import { setTokenCookie, createToken } from '../src/lib/auth';

const prisma = new PrismaClient();

jest.mock('../src/lib/auth', () => ({
  setTokenCookie: jest.fn(),
  createToken: jest.fn().mockResolvedValue('test-token'),
}));

describe('POST /api/auth/register', () => {
  afterEach(async () => {
    await prisma.user.deleteMany({
      where: { email: 'test@example.com' },
    });
  });

  it('should register a new user with a photo', async () => {
    const formData = new FormData();
    formData.append('firstName', 'Test');
    formData.append('lastName', 'User');
    formData.append('email', 'test@example.com');
    formData.append('password', 'password123');
    formData.append('role', 'STUDENT');
    const photo = new Blob(['test'], { type: 'image/jpeg' });
    formData.append('photo', photo, 'test.jpg');

    const request = new NextRequest('http://localhost/api/auth/register', {
      method: 'POST',
      body: formData,
    });

    const response = await POST(request);
    const { user } = await response.json();

    expect(response.status).toBe(200);
    expect(user).toHaveProperty('id');

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    expect(dbUser).toHaveProperty('photoUrl');
    expect(dbUser?.photoUrl).toContain('data:image/jpeg;base64,');
  });
});
