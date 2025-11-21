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
            { studentId: { contains: search, mode: 'insensitive' as const } }
          ]
        }
      : {}

    const [students, total] = await Promise.all([
      db.student.findMany({
        where,
        skip,
        take: limit,
        include: {
          attendances: {
            take: 5,
            orderBy: { date: 'desc' }
          },
          courseEnrollments: {
            include: {
              course: {
                include: {
                  teacher: true
                }
              }
            }
          }
        },
        orderBy: { lastName: 'asc' }
      }),
      db.student.count({ where })
    ])

    return NextResponse.json({
      students,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching students:', error)
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, studentId, photoUrl } = body

    if (!firstName || !lastName || !email || !studentId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if student with same email or studentId already exists
    const existingStudent = await db.student.findFirst({
      where: {
        OR: [
          { email },
          { studentId }
        ]
      }
    })

    if (existingStudent) {
      return NextResponse.json(
        { error: 'Student with this email or student ID already exists' },
        { status: 409 }
      )
    }

    const student = await db.student.create({
      data: {
        firstName,
        lastName,
        email,
        studentId,
        photoUrl
      },
      include: {
        attendances: true,
        courseEnrollments: {
          include: {
            course: true
          }
        }
      }
    })

    return NextResponse.json(student, { status: 201 })
  } catch (error) {
    console.error('Error creating student:', error)
    return NextResponse.json(
      { error: 'Failed to create student' },
      { status: 500 }
    )
  }
}