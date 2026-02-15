import { useState } from 'react'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { isValidPhoneNumber } from 'libphonenumber-js'

const PhoneNumberValidation = () => {
    const [phoneNumber, setPhoneNumber] = useState("")
    const [valid, setValid] = useState(true)
    const handleChange = (value) => {
        setPhoneNumber(value)

        // manual validation which is not correct for every country
        // setValid(phoneNumberValidation(value))

        // package validation which is correct fro every country
        // Add + because react-phone-input-2 gives number without +
        const fullNumber = "+" + value
        setValid(isValidPhoneNumber(fullNumber))
    }

    // Manual Validation function
    // const phoneNumberValidation = (phoneNumber) => {
    //     const phoneNumberRegex = /^\d{10}$/
    //     return phoneNumberRegex.test(phoneNumber)
    // }
  return (
    <div>
        <label htmlFor="">Phone Number:</label>
        <PhoneInput 
            country={'us'}
            placeholder="Enter phone number"
            value={phoneNumber} 
            onChange={handleChange}
            enableSearch={true}
        />
        {/* error message of phone number regex validation */}
        {!valid && <p style={{color: 'red'}}>Please enter a valid 10 digit number !</p>}
    </div>
  )
}

export default PhoneNumberValidation