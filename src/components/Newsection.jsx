import React from 'react'

const Newsection = () => {
    let myName = "Ajiboye Sofiyat Ajoke"
    let myProfession = "Web Developer"
    let myHobby = "Coding"
    let myAge = 20

    const increaseAge = ()=>{
        myAge ++;
        console.log(`I am ${myAge} today`);
        document.getElementById("show2").innerHTML = `I am ${myAge} today`;
        
    }

    const clickMe = (num) => {
        let display = `${num} is already here`
        console.log(display);
        document.getElementById("show").innerHTML = display;

    }

    return (
        <>
            <div className='container bg-body-secondary shadow w-50 mx-auto text-center ' >
                <h1>My name is {myName}</h1>
                <h2>I am a {myProfession}</h2>
                <h3>I am {myAge} years old</h3>
                <h4>I love {myHobby} a lot</h4>
                <button onClick={increaseAge} className='btn btn-outline-secondary w-25 mx-auto my-3 '>My birthday</button> <br />
                <button onClick={() => clickMe(12)} className='btn btn-outline-secondary w-25 mx-auto'>check</button>
                <div id='show'></div>
                <div id='show2'></div>
                <p>{Math.random()}</p>
            </div>
        </>
    )
}

export default Newsection
