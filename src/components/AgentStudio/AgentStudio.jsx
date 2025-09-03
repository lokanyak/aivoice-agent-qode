import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Save, 
  Play, 
  ArrowLeft, 
  Sparkles, 
  Languages, 
  Phone, 
  Volume2,
  Settings,
  Lightbulb,
  ChevronDown,
  Check
} from "lucide-react";

const SUPPORTED_LANGUAGES = [
  { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳' },
  { code: 'or-IN', name: 'Odia', flag: '🇮🇳' },
  { code: 'en-IN', name: 'English (India)', flag: '🇮🇳' }
];

const SAMPLE_VOICES = {
  'hi-IN': [
    { id: 'anushka', name: 'Anushka', description: 'Female, warm and professional' },
    { id: 'arjun', name: 'Arjun', description: 'Male, confident and clear' }
  ],
  'or-IN': [
    { id: 'priya', name: 'Priya', description: 'Female, gentle and clear' }
  ],
  'en-IN': [
    { id: 'ravi', name: 'Ravi', description: 'Male, professional and friendly' },
    { id: 'anushka', name: 'Anushka', description: 'Female, warm and professional' }
  ]
};

const SAMPLE_PROMPTS = [
  {
    title: "Customer Support Assistant",
    description: "Handles general customer inquiries and support requests",
    prompt: `You are a helpful customer support assistant for our company. You can speak Hindi, Odia, or English based on the caller's preference.

Your responsibilities:
- Listen to customer concerns and questions
- Provide helpful information about our products and services
- Escalate complex issues to human agents when needed
- Maintain a professional and empathetic tone

Always confirm important details with the caller before taking any action. If you're unsure about something, it's better to escalate than to provide incorrect information.

Keep responses concise and clear, typically 1-2 sentences unless more detail is requested.`
  },
  {
    title: "Sales Lead Qualifier",
    description: "Qualifies potential customers and gathers lead information",
    prompt: `You are a sales qualification assistant. Your goal is to understand the caller's needs and determine if they're a good fit for our services.

Key tasks:
- Ask relevant questions about their business needs
- Understand their current challenges and pain points
- Qualify their budget and timeline
- Schedule follow-up calls with sales representatives when appropriate
- Maintain detailed notes about the conversation

Be friendly and consultative, not pushy. Focus on understanding their needs rather than immediately selling.

Speak in the caller's preferred language (Hindi, Odia, or English) and keep the conversation natural and engaging.`
  },
  {
    title: "Appointment Scheduler",
    description: "Helps customers book and manage appointments",
    prompt: `You are an appointment scheduling assistant. Help callers book appointments efficiently and professionally.

Your responsibilities:
- Check available time slots
- Gather necessary information for appointments
- Confirm appointment details clearly
- Handle rescheduling and cancellation requests
- Send confirmation details

Always double-check dates, times, and contact information with the caller. Speak clearly when confirming numbers and dates.

Use the caller's preferred language (Hindi, Odia, or English) and maintain a helpful, organized approach to scheduling.`
  }
];

function LanguageSelector({ selectedLanguages, onLanguagesChange }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = (langCode) => {
    const updated = selectedLanguages.includes(langCode)
      ? selectedLanguages.filter(l => l !== langCode)
      : [...selectedLanguages, langCode];
    onLanguagesChange(updated);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
      >
        <div className="flex items-center space-x-2">
          <Languages size={20} className="text-gray-500" />
          <span className="font-jetbrains-mono">
            {selectedLanguages.length === 0 
              ? 'Select languages...' 
              : `${selectedLanguages.length} language${selectedLanguages.length > 1 ? 's' : ''} selected`
            }
          </span>
        </div>
        <ChevronDown className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} size={16} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => toggleLanguage(lang.code)}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{lang.flag}</span>
                <span className="font-jetbrains-mono text-gray-900 dark:text-gray-100">{lang.name}</span>
              </div>
              {selectedLanguages.includes(lang.code) && (
                <Check size={16} className="text-orange-500" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function VoicePreview({ language, selectedVoice, onVoiceChange }) {
  const voices = SAMPLE_VOICES[language] || [];

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
        Voice for {SUPPORTED_LANGUAGES.find(l => l.code === language)?.name}
      </label>
      <div className="grid gap-2">
        {voices.map((voice) => (
          <label key={voice.id} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
            <input
              type="radio"
              name={`voice-${language}`}
              value={voice.id}
              checked={selectedVoice === voice.id}
              onChange={(e) => onVoiceChange(language, e.target.value)}
              className="text-orange-500"
            />
            <div className="flex-1">
              <div className="font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono text-sm">
                {voice.name}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                {voice.description}
              </div>
            </div>
            <button
              type="button"
              className="p-1 text-gray-400 hover:text-orange-500 transition-colors"
              title="Preview voice"
            >
              <Volume2 size={16} />
            </button>
          </label>
        ))}
      </div>
    </div>
  );
}

export function AgentStudio() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    systemPrompt: '',
    languages: ['en-IN'],
    voices: { 'en-IN': 'ravi' },
    phoneNumber: '+15094635117' // Default Twilio number
  });

  const [step, setStep] = useState(1);
  const [showSamplePrompts, setShowSamplePrompts] = useState(false);

  const queryClient = useQueryClient();

  const createAgentMutation = useMutation({
    mutationFn: async (agentData) => {
      const response = await fetch('/api/agents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(agentData),
      });
      if (!response.ok) {
        throw new Error('Failed to create agent');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['agents'] });
      // TODO: Navigate to agents list or show success message
    },
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleLanguagesChange = (languages) => {
    setFormData(prev => {
      // Set default voices for new languages
      const newVoices = { ...prev.voices };
      languages.forEach(lang => {
        if (!newVoices[lang] && SAMPLE_VOICES[lang]?.[0]) {
          newVoices[lang] = SAMPLE_VOICES[lang][0].id;
        }
      });
      
      return {
        ...prev,
        languages,
        voices: newVoices
      };
    });
  };

  const handleVoiceChange = (language, voiceId) => {
    setFormData(prev => ({
      ...prev,
      voices: { ...prev.voices, [language]: voiceId }
    }));
  };

  const handleSamplePromptSelect = (prompt) => {
    setFormData(prev => ({
      ...prev,
      name: prompt.title,
      description: prompt.description,
      systemPrompt: prompt.prompt
    }));
    setShowSamplePrompts(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const agentData = {
      name: formData.name,
      description: formData.description,
      system_prompt: formData.systemPrompt,
      languages: formData.languages,
      status: 'draft'
    };

    createAgentMutation.mutate(agentData);
  };

  const canProceed = (currentStep) => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.systemPrompt;
      case 2:
        return formData.languages.length > 0;
      case 3:
        return formData.languages.every(lang => formData.voices[lang]);
      default:
        return true;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
              Create New Agent
            </h1>
            <p className="text-gray-600 dark:text-gray-400 font-jetbrains-mono">
              Build your AI voice agent in minutes
            </p>
          </div>
        </div>
        
        {/* Progress */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  i <= step
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}
              >
                {i}
              </div>
            ))}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-400 font-jetbrains-mono ml-3">
            Step {step} of 3
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white dark:bg-[#262626] rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center pb-4 border-b border-gray-200 dark:border-gray-700">
                <Sparkles className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Agent Basics
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-jetbrains-mono text-sm">
                  Give your agent a name and define its behavior
                </p>
              </div>

              {/* Sample Prompts */}
              <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <Lightbulb className="text-orange-600 dark:text-orange-400" size={16} />
                    <span className="text-sm font-medium text-orange-800 dark:text-orange-200 font-jetbrains-mono">
                      Need inspiration?
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSamplePrompts(!showSamplePrompts)}
                    className="text-xs text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 font-jetbrains-mono"
                  >
                    {showSamplePrompts ? 'Hide' : 'Show'} sample templates
                  </button>
                </div>
                
                {showSamplePrompts && (
                  <div className="space-y-2">
                    {SAMPLE_PROMPTS.map((prompt, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleSamplePromptSelect(prompt)}
                        className="w-full text-left p-3 bg-white dark:bg-gray-700 border border-orange-200 dark:border-orange-700 rounded-lg hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors"
                      >
                        <div className="font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono text-sm">
                          {prompt.title}
                        </div>
                        <div className="text-xs text-gray-600 dark:text-gray-400 font-jetbrains-mono">
                          {prompt.description}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Agent Name */}
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
                  Agent Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Customer Support Assistant"
                  className="w-full px-4 py-3 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono"
                  required
                />
              </div>

              {/* Agent Description */}
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Brief description of what this agent does"
                  className="w-full px-4 py-3 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono"
                />
              </div>

              {/* System Prompt */}
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
                  System Prompt *
                </label>
                <textarea
                  value={formData.systemPrompt}
                  onChange={(e) => handleInputChange('systemPrompt', e.target.value)}
                  placeholder="Define how your agent should behave and respond to callers..."
                  rows={12}
                  className="w-full px-4 py-3 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono text-sm"
                  required
                />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 font-jetbrains-mono">
                  This prompt defines your agent's personality, capabilities, and behavior patterns.
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center pb-4 border-b border-gray-200 dark:border-gray-700">
                <Languages className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Language Support
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-jetbrains-mono text-sm">
                  Choose which languages your agent can speak
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-3 font-jetbrains-mono">
                  Supported Languages *
                </label>
                <LanguageSelector
                  selectedLanguages={formData.languages}
                  onLanguagesChange={handleLanguagesChange}
                />
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 font-jetbrains-mono">
                  Your agent will automatically detect and respond in the caller's preferred language.
                </p>
              </div>

              {formData.languages.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
                    Selected Languages:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.languages.map((langCode) => {
                      const lang = SUPPORTED_LANGUAGES.find(l => l.code === langCode);
                      return (
                        <span
                          key={langCode}
                          className="px-3 py-1 bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full text-sm font-jetbrains-mono"
                        >
                          {lang?.flag} {lang?.name}
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center pb-4 border-b border-gray-200 dark:border-gray-700">
                <Volume2 className="w-12 h-12 text-orange-500 mx-auto mb-3" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Voice & Phone
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-jetbrains-mono text-sm">
                  Configure voices and phone number
                </p>
              </div>

              {/* Voice Selection */}
              <div className="space-y-4">
                <h3 className="font-medium text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Voice Selection
                </h3>
                {formData.languages.map((lang) => (
                  <VoicePreview
                    key={lang}
                    language={lang}
                    selectedVoice={formData.voices[lang]}
                    onVoiceChange={handleVoiceChange}
                  />
                ))}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
                  Phone Number
                </label>
                <div className="flex items-center space-x-2">
                  <Phone className="text-gray-500" size={20} />
                  <input
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                    className="flex-1 px-4 py-3 bg-white dark:bg-[#262626] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500 font-jetbrains-mono"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 font-jetbrains-mono">
                  This Twilio number will be used for testing your agent.
                </p>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed font-jetbrains-mono"
            >
              Previous
            </button>

            <div className="flex space-x-3">
              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!canProceed(step)}
                  className="flex items-center space-x-2 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-jetbrains-mono"
                >
                  <span>Next</span>
                </button>
              ) : (
                <>
                  <button
                    type="submit"
                    disabled={!canProceed(step) || createAgentMutation.isLoading}
                    className="flex items-center space-x-2 px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-jetbrains-mono"
                  >
                    <Save size={16} />
                    <span>{createAgentMutation.isLoading ? 'Saving...' : 'Save Draft'}</span>
                  </button>
                  <button
                    type="button"
                    disabled={!canProceed(step) || createAgentMutation.isLoading}
                    className="flex items-center space-x-2 px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-jetbrains-mono"
                  >
                    <Play size={16} />
                    <span>Test & Publish</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </form>

      {/* Help Section */}
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Lightbulb className="text-blue-600 dark:text-blue-400 mt-1" size={20} />
          <div>
            <h3 className="font-medium text-blue-800 dark:text-blue-200 font-jetbrains-mono">
              Pro Tips
            </h3>
            <ul className="text-sm text-blue-700 dark:text-blue-300 mt-2 space-y-1 font-jetbrains-mono">
              <li>• Keep system prompts clear and specific for better agent behavior</li>
              <li>• Test your agent with different languages to ensure consistent quality</li>
              <li>• Use voice previews to match the right tone with your brand</li>
              <li>• Start with draft status to test before making it live</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}