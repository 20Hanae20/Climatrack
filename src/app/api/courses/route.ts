import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const teacherId = searchParams.get('teacherId')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const skip = (page - 1) * limit

    const where = teacherId ? { teacherId } : {}

    const [courses, total] = await Promise.all([
      db.course.findMany({
        where,
        skip,
        take: limit,
        include: {
          teacher: true,
          attendances: {
            take: 5,
            orderBy: { date: 'desc' }
          },
          enrollments: {
            include: {
              student: true
            }
          }
        },
        orderBy: { name: 'asc' }
      }),
      db.course.count({ where })
    ])

    return NextResponse.json({
      courses,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching courses:', error)
    return NextResponse.json(
      { error: 'Failed to fetch courses' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, schedule, room, teacherId } = body

    if (!name || !teacherId) {
      return NextResponse.json(
        { error: 'Missing required fields: name, teacherId' },
        { status: 400 }
      )
    }

    // Verify teacher exists
    const teacher = await db.teacher.findUnique({
      where: { id: teacherId }
    })

    if (!teacher) {
      return NextResponse.json(
        { error: 'Teacher not found' },
        { status: 404 }
      )
    }

    const course = await db.course.create({
      data: {
        name,
        description,
        schedule,
        room,
        teacherId
      },
      include: {
        teacher: true,
        attendances: true,
        enrollments: {
          include: {
            student: true
          }
        }
      }
    })

    return NextResponse.json(course, { status: 201 })
  } catch (error) {
    console.error('Error creating course:', error)
    return NextResponse.json(
      { error: 'Failed to create course' },
      { status: 500 }
    )
  }
}