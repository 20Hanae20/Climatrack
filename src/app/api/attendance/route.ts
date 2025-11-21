import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const courseId = searchParams.get('courseId')
    const studentId = searchParams.get('studentId')
    const date = searchParams.get('date')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')

    const skip = (page - 1) * limit

    const where: any = {}

    if (courseId) where.courseId = courseId
    if (studentId) where.studentId = studentId
    if (date) {
      const startDate = new Date(date)
      const endDate = new Date(date)
      endDate.setDate(endDate.getDate() + 1)
      where.date = {
        gte: startDate,
        lt: endDate
      }
    }

    const [attendances, total] = await Promise.all([
      db.attendance.findMany({
        where,
        skip,
        take: limit,
        include: {
          student: true,
          course: {
            include: {
              teacher: true
            }
          }
        },
        orderBy: { date: 'desc' }
      }),
      db.attendance.count({ where })
    ])

    return NextResponse.json({
      attendances,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching attendances:', error)
    return NextResponse.json(
      { error: 'Failed to fetch attendances' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { studentId, courseId, status, method, notes } = body

    if (!studentId || !courseId || !status) {
      return NextResponse.json(
        { error: 'Missing required fields: studentId, courseId, status' },
        { status: 400 }
      )
    }

    // Check if attendance record already exists for this student, course, and date
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const existingAttendance = await db.attendance.findFirst({
      where: {
        studentId,
        courseId,
        date: {
          gte: today,
          lt: tomorrow
        }
      }
    })

    if (existingAttendance) {
      // Update existing record
      const updatedAttendance = await db.attendance.update({
        where: { id: existingAttendance.id },
        data: {
          status,
          method: method || 'MANUAL',
          checkInTime: status === 'PRESENT' ? new Date() : existingAttendance.checkInTime,
          notes
        },
        include: {
          student: true,
          course: {
            include: {
              teacher: true
            }
          }
        }
      })

      return NextResponse.json(updatedAttendance)
    } else {
      // Create new record
      const attendance = await db.attendance.create({
        data: {
          studentId,
          courseId,
          date: new Date(),
          status,
          method: method || 'MANUAL',
          checkInTime: status === 'PRESENT' ? new Date() : null,
          notes
        },
        include: {
          student: true,
          course: {
            include: {
              teacher: true
            }
          }
        }
      })

      return NextResponse.json(attendance, { status: 201 })
    }
  } catch (error) {
    console.error('Error creating attendance:', error)
    return NextResponse.json(
      { error: 'Failed to create attendance' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status, method, notes } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Attendance ID is required' },
        { status: 400 }
      )
    }

    const attendance = await db.attendance.update({
      where: { id },
      data: {
        status,
        method,
        notes,
        updatedAt: new Date()
      },
      include: {
        student: true,
        course: {
          include: {
            teacher: true
          }
        }
      }
    })

    return NextResponse.json(attendance)
  } catch (error) {
    console.error('Error updating attendance:', error)
    return NextResponse.json(
      { error: 'Failed to update attendance' },
      { status: 500 }
    )
  }
}