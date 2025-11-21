import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''

    const skip = (page - 1) * limit

    const where = search
      ? {
          OR: [
            { firstName: { contains: search, mode: 'insensitive' as const } },
            { lastName: { contains: search, mode: 'insensitive' as const } },
            { email: { contains: search, mode: 'insensitive' as const } },
            { subject: { contains: search, mode: 'insensitive' as const } }
          ]
        }
      : {}

    const [teachers, total] = await Promise.all([
      db.teacher.findMany({
        where,
        skip,
        take: limit,
        include: {
          courses: {
            include: {
              enrollments: {
                include: {
                  student: true
                }
              }
            }
          }
        },
        orderBy: { lastName: 'asc' }
      }),
      db.teacher.count({ where })
    ])

    return NextResponse.json({
      teachers,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching teachers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch teachers' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, subject, teacherId } = body

    if (!firstName || !lastName || !email || !subject || !teacherId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if teacher with same email or teacherId already exists
    const existingTeacher = await db.teacher.findFirst({
      where: {
        OR: [
          { email },
          { teacherId }
        ]
      }
    })

    if (existingTeacher) {
      return NextResponse.json(
        { error: 'Teacher with this email or teacher ID already exists' },
        { status: 409 }
      )
    }

    const teacher = await db.teacher.create({
      data: {
        firstName,
        lastName,
        email,
        subject,
        teacherId
      },
      include: {
        courses: {
          include: {
            enrollments: {
              include: {
                student: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json(teacher, { status: 201 })
  } catch (error) {
    console.error('Error creating teacher:', error)
    return NextResponse.json(
      { error: 'Failed to create teacher' },
      { status: 500 }
    )
  }
}