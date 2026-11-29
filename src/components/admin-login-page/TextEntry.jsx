import React from 'react';

/* Recibe cualquier propiedad de un input: type, value, onChange, etc. */
const TextEntry = (props) => {

    return (
        <div className="flex flex-col gap-1">
            <input className="text-m rounded-lg border border-gray-300 m-2 py-1 px-2 bg-white
            font-medium text-gray-700 text-center placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300 transition duration-300"
            aria-label={props.placeholder}
            {...props} />
        </div>
    )
}

export default TextEntry;
