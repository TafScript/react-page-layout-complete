import Homepage from './components/Homepage';
import EmployeePage from './components/EmployeePage';
import {useState} from 'react';


export default function App() {

    
    return (
        <div className='flex'>
            <Homepage/>
            <EmployeePage/>
        </div>
    )
}
