import { Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import PostList from './pages/PostList'
import PostDetail from './pages/PostDetail'
import NewPost from './pages/NewPost'
import About from './pages/About'
import NotFound from './pages/NotFound'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<PostList />} />
        <Route path="posts/:id" element={<PostDetail />} />
        <Route path="new" element={<NewPost />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App