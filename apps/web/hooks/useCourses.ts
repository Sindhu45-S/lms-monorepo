import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '../lib/client'
import type { CourseInput } from '../../../packages/validators'

const supabase = createClient()

export function useInstructorCourses(instructorId: string) {
  return useQuery({
    queryKey: ['courses', instructorId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('instructor_id', instructorId)
        .order('created_at', { ascending: false })
      if (error) throw error
      return data
    },
  })
}

export function useCreateCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: CourseInput & { instructor_id: string }) => {
      const { data, error } = await supabase
        .from('courses')
        .insert(input)
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] })
    },
  })
}

export function useDeleteCourse() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (courseId: string) => {
      const { error } = await supabase
        .from('courses')
        .delete()
        .eq('id', courseId)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses'] })
    },
  })
}