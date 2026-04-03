import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient } from '../lib/client'

const supabase = createClient()

export function useLessonCompletions(studentId: string, courseId: string) {
  return useQuery({
    queryKey: ['completions', studentId, courseId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lesson_completions')
        .select('lesson_id')
        .eq('student_id', studentId)
      if (error) throw error
      return data.map((d) => d.lesson_id)
    },
  })
}

export function useMarkComplete() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ studentId, lessonId }: { studentId: string, lessonId: string }) => {
      const { error } = await supabase
        .from('lesson_completions')
        .insert({ student_id: studentId, lesson_id: lessonId })
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['completions'] })
    },
  })
}