import { useParams } from 'react-router-dom';
import './index.css';
import { useState } from 'react';
import Cookies from 'js-cookie';
import Headers from '../header';

const DisplayJobsCard = () => {

    const { id } = useParams();

    const [allValues, setValues] = useState({
        jobDetails: {},
        similarJobs: []
    });


    useState(() => {

        const fetchJobDetails = async () => {

            const token = Cookies.get('myToken');
            const api = `https://apis.ccbp.in/jobs/${id}`;

            const options = {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            };

            try {
                const response = await fetch(api, options);
                const data = await response.json();

                console.log(data);

                if (response.ok) {
                    setValues({ ...allValues, jobDetails: data.job_details, similarJobs: data.similar_jobs });
                } else {
                    console.error('Error fetching job details:', data);
                }
            }
            catch (error) {
                console.error('Network error:', error);
            }

        }
        fetchJobDetails();
    }, []);







    return (

        <>

            <Headers />

            <div className='container border p-2 mt-5 rounded bg-gray'>

                {/* img, title, rating, star */}
                <div >
                    {/* <img src="" alt="company logo" /> */}
                    <h2>{allValues.jobDetails.title}</h2>
                    {/* <h4>{allValues.jobDetails}</h4> */}
                    {/* <h4>{allValues.similarJobs}</h4> */}
                </div>

                <h1>Job Details for ID: {id}</h1>
            </div>

        </>

    );

}

export default DisplayJobsCard;