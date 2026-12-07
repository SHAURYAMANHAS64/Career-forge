import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from './features/auth/auth.provider.jsx'
import { InterviewProvider } from './features/interview/interview.context.jsx'
import { router } from './app.routes.jsx'
function App() {
  return (
    <AuthProvider>
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
  )
}

export default App