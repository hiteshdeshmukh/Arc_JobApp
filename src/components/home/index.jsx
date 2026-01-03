import './index.css';
import Header from '../header';
import { Link } from 'react-router-dom';

const Home = () => {

    return (
        <div>
            <Header />
            <div style={{ height: "80vh" }}
                className="w-100 bg-secondary d-flex
			flex-column justify-content-center p-3">

                <div className='w-30 text-white'>
                    <h1>Find the Job that fits your life</h1>

                    <p>Millions of people are searching for jobs,salary information,company reviews. Find the job that fits your abilities and potential.
                    </p>

                    <br/><br/>
                    <Link to="/jobs" className='btn btn-info'>Find Jobs</Link>
                </div>

		    </div >
        </div >
    )
}

export default Home;