import { POST } from '../route';
import { NextRequest } from 'next/server';
import { db } from '@/lib/db';
import { Readable } from 'stream';

// Mock the db
jest.mock('@/lib/db', () => ({
  db: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
    },
    student: {
      create: jest.fn(),
    },
  },
}));

describe('POST /api/auth/register', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should register a new user with a photo', async () => {
    // Mock the database calls
    (db.user.findUnique as jest.Mock).mockResolvedValue(null);
    (db.user.create as jest.Mock).mockResolvedValue({
      id: '123',
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      role: 'STUDENT',
    });
    (db.user.update as jest.Mock).mockResolvedValue({});
    (db.student.create as jest.Mock).mockResolvedValue({});

    // Create a mock FormData
    const formData = new FormData();
    formData.append('firstName', 'Test');
    formData.append('lastName', 'User');
    formData.append('email', 'test@example.com');
    formData.append('password', 'password123');
    formData.append('role', 'STUDENT');
    const photo = new Blob(['test'], { type: 'image/jpeg' });
    formData.append('photo', photo, 'test.jpg');

    // Create a mock NextRequest
    const request = new NextRequest('http://localhost/api/auth/register', {
      method: 'POST',
      body: formData,
    });

    // Call the route handler
    const response = await POST(request);
    const { user } = await response.json();

    // Assert the response
    expect(response.status).toBe(200);
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('firstName', 'Test');
    expect(user).toHaveProperty('lastName', 'User');
    expect(user).toHaveProperty('email', 'test@example.com');
    expect(user).toHaveProperty('role', 'STUDENT');

    // Assert that the user was updated with the photoUrl
    expect(db.user.update).toHaveBeenCalledWith({
      where: { id: '123' },
      data: {
        photoUrl: expect.stringContaining('data:image/jpeg;base64,'),
      },
    });
  });
});
