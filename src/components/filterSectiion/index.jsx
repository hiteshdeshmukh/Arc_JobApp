import './index.css';
import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { useState } from 'react';

const FilterSection = ({ changeEmpType, onChangeSalary }) => {

    const [allValues, setValues] = useState({
        profile: []
    });

    const token = Cookies.get('myToken');

    const employementArr = [
        {
            id: 'FULLTIME',
            title: 'Full Time'
        },
        {
            id: 'PARTTIME',
            title: 'Part Time'
        },
        {   
            id: 'FREELANCE',
            title: 'Freelance'
        },
        {
            id: 'INTERNSHIP',
            title: 'Internship'
        }
    ];

    const salaryArr = [
        {
            id: '1000000',
            title: '10 LPA and above'
        },
        {
            id: '2000000',
            title: '20 LPA and above'
        },
        {
            id: '3000000',
            title: '30 LPA and above'
        },
        {
            id: '4000000',
            title: '40 LPA and above'
        }
    ];

    const displayProfile = () => (
        <div className='shadow bg-secondary text-white p-3'>
            <img src={allValues.profile.profile_image_url}
                width="100px" />
            <h5>{allValues.profile.name}</h5>
            <p>{allValues.profile.short_bio}</p>
        </div>
    );

    const displayEmpFilter = () => {

        const changeType = (event) => {
            changeEmpType(event.target.value, event.target.checked);
        }


        return (
            <ul className='p-0'>
                {employementArr.map((each) => (
                    <li key={each.id} className='mb-2' style={{listStyle:"none"}}>
                        <input onChange={changeType}
                        type="checkbox" id={each.id} value={each.id} />
                        <label htmlFor={each.id} className='ms-2'>{each.title}</label>
                    </li>
                ))}
            </ul>
        );
    }

    const displaySalaryFilter = () => {

        const onChangeRadioButton = (event) => {
            //console.log(event.target.value);
            onChangeSalary(event.target.value);
        }

        return (
            <ul className='p-0'>
                {salaryArr.map((each) => (
                    <li key={each.id} className='mb-2' style={{listStyle:"none"}}>
                        <input onChange={onChangeRadioButton} 
                            type="radio" id={each.id} name="salary" value={each.id} />
                        <label htmlFor={each.id} className='ms-2'>{each.title}</label>
                    </li>
                ))}
            </ul>
        );
    }

    useEffect(() => {
        const fetchJobsData = async () => {
            const api = 'https://apis.ccbp.in/profile';
            const options = {
                method: 'GET',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            };
            try {
                const response = await fetch(api, options);
                const data = await response.json();
                if (response.ok) {
                    setValues({ ...allValues, profile: data.profile_details });
                } else {
                    console.error('Error fetching profile data:', data);
                }
            } catch (error) {
                console.error('Error fetching profile data:', error);
            }
        };
        fetchJobsData();
    }, []);

    return (
        <div className='p-3'>

            {displayProfile()}
            <hr />
            <h3 className='filter-headings'>Type of Employment</h3>
            {displayEmpFilter()}
            <hr />
            <h3 className='filter-headings'>Salary Range</h3>
            {displaySalaryFilter()}

        </div>
    )
}

export default FilterSection;