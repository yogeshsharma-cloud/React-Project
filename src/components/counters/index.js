import React, { useState } from "react";
import Counter from "../counter";
import './styles.scss';

const Counters = () => {
    const Counters = [{ id: 1, value: 4 }, { id: 2, value: 1 }, { id: 3, value: 0 }, { id: 4, value: 0 }];
    const [allCounters, setAllCounters] = useState(Counters);


    const onHandleDelete = (counterId) => {
        console.log("Raised Handle Delete is called:- " + counterId)
        const updatedCounters = allCounters.filter(c => c.id !== counterId);
        setAllCounters(updatedCounters);
    }
    const onHandleReset = () => {
       const countersValue = allCounters.map(c => {
        c.value = 0; 
        return c;
    });
    console.log(countersValue);
       setAllCounters(countersValue);
    }

    const onHandleIncrement = (counter) => {

        const counters = [...allCounters];
        const index = counters.indexOf(counter);
        counters[index] = { ...counter };
        counters[index].value++;
        setAllCounters(counters);
    }
    const onHandleDecrement = (counter) => {

        const counters = [...allCounters];
        const index = counters.indexOf(counter);
        counters[index] = { ...counter };
        counters[index].value--;
        setAllCounters(counters);
    }
    return (

        <div className="counters-container">
            <button onClick={onHandleReset} className="reset-btn">Reset</button>
            <div className="counters">


                {allCounters.map(con =>
                    <Counter key={con.id} onHandleIncrement={onHandleIncrement} onHandleDecrement={onHandleDecrement} onHandleDelete={onHandleDelete} counter={con} selected={true}>

                        <h4>Product #{con.id}</h4>
                        <p>Hi, I am text for counter.</p>
                    </Counter>)}
            </div>
        </div>
    );
}
export default Counters;
