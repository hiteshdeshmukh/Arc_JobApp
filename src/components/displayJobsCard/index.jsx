import './index.css';
import { FaStar } from 'react-icons/fa';
import { FaLocationDot, FaBriefcase } from 'react-icons/fa6';
import { Link } from 'react-router-dom';


const DisplayJobsCard = ({ eachCard }) => {


    return (
        <Link style={{ textDecoration: 'none', color: 'inherit' }} to={`/jobs/${eachCard.id}`}>
            <li style={{ listStyle: 'none' }} className='p-3 mb-3 border rounded'>
                <div className='d-flex align-items-center'>
                    <img width="80px" src={eachCard.company_logo_url} alt="company logo" className='company-logo' />

                    <div className='border' style={{ width: '2px', height: '50px', marginLeft: '15px', marginRight: '15px' }}></div>
                    <div className='ml-3'>
                        <h3>{eachCard.title}</h3>
                        <FaStar className='ml-2' style={{ color: "gold" }} />
                        <span>{eachCard.rating}</span>
                    </div>
                </div>
                <div className="d-flex justify-content-between ml-5 mt-4 align-items-center">
                    <div>
                        <FaLocationDot />
                        <span className='m-2'>{eachCard.location}</span>

                        <FaBriefcase />
                        <span className='m-2'>{eachCard.employment_type}</span>
                    </div>

                    <h4>{eachCard.package_per_annum}</h4>
                </div>

                <hr />

                <h4>Job Description</h4>
                <p>{eachCard.job_description}</p>

            </li>
        </Link>
    )
}

export default DisplayJobsCard;