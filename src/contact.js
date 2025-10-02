import React, { useState } from 'react'
import {useAuth0} from '@auth0/auth0-react'
import './contact.css'

const Contact = () => {
const {loginWithRedirect, logout, user, isAuthenticated} = useAuth0()
const [users, setUser] = useState({
    Name: '', Email: '', Subject: '', Message: ''
})

let name;
let value;

const data = (e) => {
    name = e.target.name;
    value = e.target.value;
    setUser({...users, [name]: value})
}

const sendData = async (e) => {
    const {Name, Email, Subject, Message} = users
    e.preventDefault()
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'aplication/json'
        },
        body: JSON.stringify({
            Name, Email, Subject, Message
        })
    }
const response = await fetch('https://e-commerce-contact-ba862-default-rtdb.firebaseio.com/Message.json, options')
response ? alert("Your Message sent") : alert("An error occured")
}
  return (
    <>
    <div className='contact_container'>
        <div className='content'>
        <h2>Contact us</h2>
            <div className='form'>
        <form method='POST'>
        <input type='text' name='Name' value={users.Name} placeholder='Enter your Full Name' 
        required autoComplete='on' onChange={data} />
        <br />
        <input type='email' name='Email' value={users.Email} placeholder='Enter your E-Mail' 
        required autoComplete='off' onChange={data} />
        <br />
        <input type='text' name='Subject' value={users.Subject} placeholder='Enter your Subject' 
        required autoComplete='off' onChange={data} />
        <br />
        <textarea name='Message' value={users.Message} placeholder='Enter your message' 
        required autoComplete='off' onChange={data} />
        <br />
        {
            isAuthenticated ?
            <button type='submit' onClick={() => sendData()}>Send</button>
            : 
            <button type='submit' onClick={() => loginWithRedirect()}>
            Login to Send</button>
        }
        </form>
            </div>
        </div>
    </div>
    </>
  )
}

export default Contact