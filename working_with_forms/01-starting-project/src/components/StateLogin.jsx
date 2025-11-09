import { useState } from "react";
import Input from "./Input";
import { isEmail,isNotEmpty, hasMinLength } from "../util/validation";


export default function Login() {
  const [enteredValues, setEnteredValues] = useState({
    email: '',
    password: ''
  })
  const [didEdit, setDidEdit] = useState({
    email: false,
    password: false
  })

  const emailIsInvalid = didEdit.email && !isEmail(enteredValues.email) && !isNotEmpty(enteredValues.email)
  const passwordIsInvalid = didEdit.password && !hasMinLength(enteredValues.password, 6)

  function handleSubmit(event) {
    event.preventDefault();

    // setEnteredValues({

    //     email: '',                                       to rest values
    //     password: ''

    // })
  }

  function handleInputBlur(identifier) {
    setDidEdit(prevEdit => ({
      ...prevEdit,
      [identifier]: true
    }))

  }
  function handleInputChange(identifier, value) {
    setEnteredValues(
      preValues => ({
        ...preValues,
        [identifier]: value
      })
    )
    setDidEdit(prevEdit => ({
      ...prevEdit,
      [identifier]: true
    }))
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <div className="control-row">
        <Input
          label="email"
          id="email"
          type="email"
          name="email"
          onChange={(event) => handleInputChange('email', event.target.value)}
          value={enteredValues.email}
          onBlur={() => handleInputBlur('email')}
          error={emailIsInvalid && 'Please enter a Valid Email'}

        />
         <Input
          label="password"
          id="password"
          type="password"
          name="password"
          onChange={(event) => handleInputChange('password', event.target.value)}
          value={enteredValues.password}
          onBlur={() => handleInputBlur('password')}
          error={passwordIsInvalid && 'Please enter a valid password'}
        />
      </div>

      <p className="form-actions">
        <button className="button button-flat">Reset</button>
        <button className="button">Login</button>
      </p>
    </form>
  );
}
