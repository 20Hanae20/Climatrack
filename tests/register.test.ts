
import { POST } from '../src/app/api/auth/register/route';
import { NextRequest } from 'next/server';
import { connectDB } from '../src/lib/db';
import User from '../src/models/User';

jest.mock('../src/lib/auth', () => ({
  setTokenCookie: jest.fn(),
  createToken: jest.fn().mockResolvedValue('test-token'),
}));

describe('POST /api/auth/register', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterEach(async () => {
    await User.deleteMany({ email: 'test@example.com' });
  });

  afterAll(async () => {
    // Force close any open handles
    await new Promise<void>((resolve) => {
      setTimeout(() => {
        resolve();
      }, 100);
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

    const dbUser = await User.findById(user.id).lean();
    expect(dbUser).toHaveProperty('photoUrl');
    expect(dbUser?.photoUrl).toContain('data:image/jpeg;base64,');
  });
});
