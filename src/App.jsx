import { getProject } from './data/projects';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProjectPage from './pages/ProjectPage';
import ResumePage from './pages/ResumePage';

export default function App({ route }) {
  if (route.page === 'home') return <HomePage />;
  if (route.page === 'resume') return <ResumePage />;
  if (route.page === 'project' && getProject(route.slug)) return <ProjectPage slug={route.slug} />;
  return <NotFoundPage />;
}
