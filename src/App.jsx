function App() {
  return (
    <>
      <form className='max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md flex flex-col gap-5'>
        <div>
          <label className='block text-sm font-bold text-gray-700' htmlFor="name">Name</label>
          <input id='name' placeholder="Enter your name here" className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' type="text" />
        </div>
        <div>
          <label htmlFor="email" className='block text-sm font-bold text-gray-700'>Email</label>
          <input id='email' placeholder="Enter your email here" className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' type="email" />
        </div>
        <button className=' bg-indigo-600 text-white py-2 px-4 rounded-md font-medium hover:bg-indigo-700 focus:outline-none  focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-150 w-50 mx-auto'>Login</button>
      </form>
    </>
  )
}
export default App