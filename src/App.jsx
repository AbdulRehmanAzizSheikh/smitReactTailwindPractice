import { useState } from "react"
import Input from "./components/Input"

function App() {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" })
  return (
    <>
      <form className='max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md flex flex-col gap-5'>
        <Input label="Username" name="username" setState={setFormData} state={formData} value={formData.username} />
        <Input label="Email" name="email" setState={setFormData} state={formData} value={formData.email} />
        <Input label="Password" name="password" setState={setFormData} state={formData} value={formData.password} />
        <button type="button" onClick={()=>{console.log(formData)}} className=' bg-indigo-600 text-white py-2 px-4 rounded-md font-medium hover:bg-indigo-700 focus:outline-none  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-150 w-50 mx-auto'>Login</button>
      </form>
    </>
  )
}
export default App