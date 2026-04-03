import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '../lib/client'
import type { LessonInput } from '../../../packages/validators'

const supabase = createClient()

export function useLessons(courseId: string) {
  return useQuery({
    queryKey: ['lessons', courseId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('position', { ascending: true })
      if (error) throw error
      return data
    },
  })
}

export function useCreateLesson() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (input: LessonInput) => {
      const { data, error } = await supabase
        .from('lessons')
        .insert(input)
        .select()
        .single()
      if (error) throw error
      return data
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['lessons', data.course_id] })
    },
  })
}

export function useDeleteLesson() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ lessonId, courseId }: { lessonId: string, courseId: string }) => {
      const { error } = await supabase
        .from('lessons')
        .delete()
        .eq('id', lessonId)
      if (error) throw error
      return courseId
    },
    onSuccess: (courseId) => {
      queryClient.invalidateQueries({ queryKey: ['lessons', courseId] })
    },
  })
}