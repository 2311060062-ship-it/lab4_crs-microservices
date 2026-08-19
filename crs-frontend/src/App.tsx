import { useEffect, useState } from 'react'
import { getCourses } from './api/courseApi'
import type { Course } from './types/course'

function App() {
  const [courses, setCourses] = useState<Course[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getCourses()
      .then((response) => {
        setCourses(response.data.content)
      })
      .catch((requestError: unknown) => {
        console.error(requestError)
        setError(
          'Không kết nối được tới hệ thống. Hãy kiểm tra api-gateway đã chạy chưa.',
        )
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  return (
    <main
      style={{
        maxWidth: 960,
        margin: '0 auto',
        padding: 24,
        fontFamily: 'sans-serif',
      }}
    >
      <h1>Kiểm tra kết nối CRS qua Gateway</h1>

      {isLoading && <p>Đang tải danh sách môn học...</p>}
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}

      {!isLoading && !error && (
        <pre
          style={{
            overflowX: 'auto',
            padding: 16,
            borderRadius: 8,
            background: '#ffffff',
            border: '1px solid #d1d5db',
          }}
        >
          {JSON.stringify(courses, null, 2)}
        </pre>
      )}
    </main>
  )
}

export default App
