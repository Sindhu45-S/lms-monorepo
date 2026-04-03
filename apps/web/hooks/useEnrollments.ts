import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '../lib/client'

const supabase = createClient()

export function usePublishedCourses() {
  return useQuery({
    queryKey: ['published-courses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*, profiles(full_name)')
        .eq('published', true)
      if (error) throw error
      return data
    },
  })
}

export function useEnroll() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ studentId, courseId }: { studentId: string, courseId: string }) => {
      const { error } = await supabase
        .from('enrollments')
        .insert({ student_id: studentId, course_id: courseId })
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['enrollments'] })
    },
  })
}