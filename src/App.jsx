import Home from './components/home';
import Jobs from './components/jobs';
import Login from './components/login';
import NotFound from './components/notfound';
import ProtectedRoute from './components/protectedRoute';
import DetailedJobsItem from './components/detailedJobItem';

import {Routes, Route} from 'react-router-dom';


const App = () => (

    <Routes>
        <Route path="/" element={<ProtectedRoute Component={Home} />} />
        <Route path="/jobs" element={<ProtectedRoute Component={Jobs} />} />
        <Route path="/login" element={<Login />} />

        <Route path="/jobs/:id" 
        element={<ProtectedRoute Component={DetailedJobsItem} />} />

        <Route path="*" element={<NotFound />} />
    </Routes>
);

export default App;
