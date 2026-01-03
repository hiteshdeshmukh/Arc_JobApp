import { useEffect } from 'react';
import './index.css';
import Cookies from 'js-cookie';
import { useState } from 'react';

import FilterSection from '../filterSectiion';
import DisplayJobsCard from '../displayJobsCard';
import Headers from '../header';

const Jobs = () => {

    const [allValues, setValues] = useState({
        userArr: [],
        empType: [],
        salary: "",
        userIn: ""
    });

    useEffect(() => {
        const fetchJobsData = async () => {
            const token = Cookies.get('myToken');
            const {empType, salary, userIn} = allValues;

            const api = `https://apis.ccbp.in/jobs?employment_type=${empType}&minimum_package=${salary}&search=${userIn}`;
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
                    setValues({ ...allValues, userArr: data.jobs});
                } else {
                    console.error('Error fetching jobs data:', data);
                }
            } catch (error) {
                console.error('Network error:', error);
            }

        };

        fetchJobsData();
    }, [allValues.userIn, allValues.empType, allValues.salary]);


    const onChangeUserIn = (event) => {
        if(event.key === 'Enter'){
            setValues({...allValues, userIn: event.target.value});
        }
    };

    const onChangeSalary = (value) => {
        //console.log(value);
        setValues({...allValues, salary: value});
    }

    const changeEmpType = (value, isChecked) => {
        //console.log(value, isChecked);

        if(isChecked){
            setValues({...allValues, empType:[...allValues.empType, value]});
        } else {
            const filteredEmpType = allValues.empType.filter(each => each !== value);
            setValues({...allValues, empType: filteredEmpType});
        }

    };

    return (
        <>
        
            <Headers/>
            
            <div className='container'>
                <div className='row'>
                    <div className='col-4'>
                        <FilterSection changeEmpType={changeEmpType} onChangeSalary={onChangeSalary} />
                    </div>
                    <div className='col-8'>
                        <br/>
                        <input onKeyUp={onChangeUserIn} type="search" className='form-control' placeholder='Search' />
                        <br/>
                        <ul>
                            {
                                allValues.userArr.map(each => <DisplayJobsCard key={each.id} eachCard={each} />)
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Jobs;