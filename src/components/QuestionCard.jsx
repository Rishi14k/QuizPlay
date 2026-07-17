import React from 'react'
import OptionCard from './OptionCard'

const QuestionCard = ({  question,
  selectedAnswer,
  onSelect,}) => {
  return (
    <div>
          <h2 className="text-2xl font-semibold mb-8">
        {question.question}
      </h2>

      <div>
        {
            question.options.map((option)=>(
                <OptionCard
                    key={option}
                    option={option}
                    selected={selectedAnswer === option}
                    onSelect={onSelect}
                />
            ))
        }
      </div>
    </div>
  )
}

export default QuestionCard