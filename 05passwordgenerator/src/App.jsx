import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  //  States for password options
  const [length, setLength] = useState(8) // Default password length = 8
  const [numberAllowed, setNumberAllowed] = useState(false) // Numbers toggle
  const [charAllowed, setCharAllowed] = useState(false) // Special characters toggle
  const [password, setPassword] = useState("") // Generated password

  //  useRef for selecting input text (used for copy functionality)
  const passwordRef = useRef(null)

  //  Password generator function
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    // If numbers are allowed → add numbers to string
    if (numberAllowed) str += "0123456789"

    // If special characters are allowed → add special chars to string
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    // Loop to generate random characters based on length
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    // Update password state
    setPassword(pass)
  }, [length, numberAllowed, charAllowed, setPassword])

  // Copy password to clipboard
  const copyPasswordToClipboard = useCallback(() => {
    // Select the password in input box
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 999)

    // Copy password to clipboard
    window.navigator.clipboard.writeText(password)
  }, [password])

  //  useEffect → Run passwordGenerator whenever settings change
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
      {/* Heading */}
      <h1 className='text-white text-center my-3'>Password Generator</h1>

      {/*  Password input + Copy button */}
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password} // Show generated password
          className="outline-none w-full py-1 px-3 bg-white text-black" //  Added: White input background + black text
          placeholder="Password"
          readOnly // Prevent manual editing
          ref={passwordRef} // For copy functionality
        />
        <button
          onClick={copyPasswordToClipboard} //  Copy password when clicked
          className='outline-none bg-blue-700 hover:bg-blue-800 text-white px-3 py-1 shrink-0 transition-all duration-200' // ✅ Added hover effect + smooth transition
        >
          Copy
        </button>
      </div>

      {/* Settings section */}
      <div className='flex text-sm gap-x-2'>

        {/* Password length slider */}
        <div className='flex items-center gap-x-1'>
          <input
            type="range"
            min={6} // Minimum password length
            max={100} // Maximum password length
            value={length} // Bind slider value to state
            className='cursor-pointer accent-orange-500' // 
            onChange={(e) => { setLength(e.target.value) }} // Update length
          />
          <label>Length: {length}</label>
        </div>

        {/* Numbers checkbox */}
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={numberAllowed} // Initially unchecked
            id="numberInput"
            onChange={() => {
              setNumberAllowed((prev) => !prev) // Toggle numberAllowed
            }}
            className="cursor-pointer accent-orange-500"
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>

        {/*  Special characters checkbox */}
        <div className="flex items-center gap-x-1">
          <input
            type="checkbox"
            defaultChecked={charAllowed} // Initially unchecked
            id="characterInput"
            onChange={() => {
              setCharAllowed((prev) => !prev) // Toggle charAllowed
            }}
            className="cursor-pointer accent-orange-500" 
          />
          <label htmlFor="characterInput">Characters</label>
        </div>
      </div>
    </div>
  )
}

export default App
