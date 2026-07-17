import React from 'react'

const OptionCard = ({
    option,
    selected,
    onSelect
}) => {
  return (
    <button
        onClick={()=>onSelect(option)}
         className={`
      w-full
      text-left
      p-4
      rounded-xl
      border
      transition-all

      ${
        selected
          ? "bg-indigo-600 text-white border-indigo-600"
          : "bg-white dark:bg-slate-900 hover:border-indigo-500"
      }
      `}
    >
        {option}
    </button>
  )
}

export default OptionCard