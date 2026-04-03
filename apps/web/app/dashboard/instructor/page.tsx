'use client'
import { useInstructorCourses, useDeleteCourse } from '../../../hooks/useCourses'
import { useAuthStore } from '../../../store/authStore'
import Link from 'next/link'

export default function InstructorPage() {
  const { userId } = useAuthStore()
  const { data: courses, isLoading } = useInstructorCourses(userId!)
  const deleteCourse = useDeleteCourse()

  if (isLoading) return <div>Loading...</div>

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Courses</h1>
        <Link
          href="/dashboard/instructor/courses/new"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Course
        </Link>
      </div>

      {courses?.length === 0 && <p>No courses yet. Create your first one!</p>}

      <div className="grid gap-4">
        {courses?.map((course) => (
          <div key={course.id} className="border p-4 rounded flex justify-between">
            <div>
              <h2 className="font-semibold">{course.title}</h2>
              <p className="text-sm text-gray-500">{course.description}</p>
              <span className={`text-xs ${course.published ? 'text-green-600' : 'text-yellow-600'}`}>
                {course.published ? 'Published' : 'Draft'}
              </span>
            </div>
            <div className="flex gap-2">
              <Link href={`/dashboard/instructor/courses/${course.id}/lessons`}
                className="text-blue-600 text-sm">
                Lessons
              </Link>
              <button
                onClick={() => deleteCourse.mutate(course.id)}
                className="text-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}