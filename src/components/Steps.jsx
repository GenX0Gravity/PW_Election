import React, { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle, Circle, User, MapPin, FileText, Vote as VoteIcon } from 'lucide-react'

const Steps = () => {
  const [expandedStep, setExpandedStep] = useState(null)

  const steps = [
    {
      id: 1,
      title: "Check Your Eligibility",
      icon: <User size={24} />,
      description: "Verify you meet the requirements to vote in your jurisdiction",
      details: [
        "Be a U.S. citizen",
        "Meet your state's residency requirements",
        "Be at least 18 years old on or before Election Day",
        "Not be currently serving a prison sentence for a felony (varies by state)",
        "Not have been declared mentally incompetent by a court"
      ],
      completed: false
    },
    {
      id: 2,
      title: "Register to Vote",
      icon: <FileText size={24} />,
      description: "Complete voter registration before your state's deadline",
      details: [
        "Register online at your state's election website",
        "Complete a mail-in registration form",
        "Register in person at a government office",
        "Check your registration status regularly",
        "Update your address if you've moved"
      ],
      completed: false
    },
    {
      id: 3,
      title: "Find Your Polling Place",
      icon: <MapPin size={24} />,
      description: "Locate where you'll cast your ballot on Election Day",
      details: [
        "Visit your state's election website",
        "Enter your address to find your assigned polling place",
        "Check polling place hours and accessibility",
        "Plan your route and travel time",
        "Consider early voting options if available"
      ],
      completed: false
    },
    {
      id: 4,
      title: "Research Candidates & Issues",
      icon: <FileText size={24} />,
      description: "Learn about who and what is on your ballot",
      details: [
        "Review sample ballots before election day",
        "Research candidate positions and records",
        "Read about ballot measures and propositions",
        "Attend candidate forums or town halls",
        "Use non-partisan voter guides"
      ],
      completed: false
    },
    {
      id: 5,
      title: "Prepare for Election Day",
      icon: <CheckCircle size={24} />,
      description: "Get everything ready before you head to the polls",
      details: [
        "Bring required identification (varies by state)",
        "Know your polling place hours",
        "Plan for potential wait times",
        "Bring a sample ballot or notes",
        "Arrange transportation if needed"
      ],
      completed: false
    },
    {
      id: 6,
      title: "Cast Your Ballot",
      icon: <VoteIcon size={24} />,
      description: "Vote in person, by mail, or via absentee ballot",
      details: [
        "In-person voting at your polling place",
        "Early voting at designated locations",
        "Mail-in or absentee ballot voting",
        "Follow all instructions carefully",
        "Ask poll workers for help if needed"
      ],
      completed: false
    },
    {
      id: 7,
      title: "Track Your Ballot",
      icon: <CheckCircle size={24} />,
      description: "Verify your vote was counted (where available)",
      details: [
        "Check ballot status online in some states",
        "Confirm receipt of mail-in ballots",
        "Track absentee ballot processing",
        "Contact election officials with concerns",
        "Report any voting irregularities"
      ],
      completed: false
    }
  ]

  const toggleStep = (id) => {
    setExpandedStep(expandedStep === id ? null : id)
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Step-by-Step Voting Guide</h2>
        <p className="text-gray-600">Follow these steps to ensure your vote counts</p>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden"
          >
            <button
              onClick={() => toggleStep(step.id)}
              className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold">
                  {index + 1}
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-primary-600">{step.icon}</div>
                  <div className="text-left">
                    <h3 className="font-semibold text-gray-800">{step.title}</h3>
                    <p className="text-sm text-gray-500">{step.description}</p>
                  </div>
                </div>
              </div>
              {expandedStep === step.id ? (
                <ChevronUp className="text-gray-400" size={24} />
              ) : (
                <ChevronDown className="text-gray-400" size={24} />
              )}
            </button>

            {expandedStep === step.id && (
              <div className="px-6 pb-6 border-t border-gray-100">
                <ul className="space-y-3 mt-4">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start space-x-3">
                      <CheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={18} />
                      <span className="text-gray-600">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-3">✅ Completion Checklist</h3>
        <p className="text-green-100 mb-4">
          Use this interactive checklist to track your progress through the voting process.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {steps.map((step) => (
            <label
              key={step.id}
              className="flex items-center space-x-3 bg-white/20 rounded-lg p-3 cursor-pointer hover:bg-white/30 transition-colors"
            >
              <input
                type="checkbox"
                className="w-5 h-5 rounded"
              />
              <span className="text-sm">{step.title}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🆘 Need Help?</h3>
        <div className="space-y-3">
          <HelpItem
            question="What if I'm not registered?"
            answer="Some states offer same-day registration. Check your state's election website for options."
          />
          <HelpItem
            question="What ID do I need?"
            answer="ID requirements vary by state. Some require photo ID, others accept other forms. Check local requirements."
          />
          <HelpItem
            question="Can I vote if I'm away from home?"
            answer="Yes! Request an absentee ballot or use early voting if you'll be away on Election Day."
          />
          <HelpItem
            question="What if I make a mistake on my ballot?"
            answer="Ask a poll worker for a replacement ballot before submitting. Don't try to fix it yourself."
          />
        </div>
      </div>
    </div>
  )
}

const HelpItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="border border-gray-200 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50"
      >
        <span className="font-medium text-gray-800">{question}</span>
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && (
        <div className="px-4 pb-4 pt-0 text-gray-600">
          {answer}
        </div>
      )}
    </div>
  )
}

export default Steps
