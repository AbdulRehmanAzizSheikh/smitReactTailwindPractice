import { memo } from 'react';

const Input = ({ name, setState, label, value, state }) => {
    const placeholder = `Enter your ${name} here`
    return (
        <div>
            <label className='block text-sm font-bold text-gray-700' htmlFor={name}>{label}</label>
            <input
                type={name}
                id={name}
                onChange={(e) => { setState({ ...state, [name]: e.target.value }) }}
                value={value}
                placeholder={placeholder}
                className='w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' />
        </div>
    );
};

export default memo(Input);