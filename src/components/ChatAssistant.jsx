import { useState, useEffect, useRef, useMemo } from 'react';
import { useChat } from '../hooks/useChat';
import { useAuth } from '../context/AuthContext';
import { chatService } from '../services/chatService';

const ChatAssistant = ({ onAppointmentReady }) => {
  const { user } = useAuth();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  const {
    messages,
    isLoading,
    error,
    appointmentData,
    sendMessage,
    clearChat,
    startConversation
  } = useChat({
    userName: user?.name,
    userEmail: user?.email
  });

  const handleQuickAction = (action) => {
    sendMessage(action.value);
  };

  // Calcular acciones rápidas basadas en la última pregunta del asistente
  const quickActions = useMemo(() => {
    const lastMessage = messages[messages.length - 1];
    if (!lastMessage || lastMessage.role !== 'assistant' || isLoading) {
      return [];
    }

    const content = lastMessage.content.toLowerCase();

    // Detectar si está preguntando por especialidad
    if (content.includes('especialidad') || content.includes('qué tipo de doctor') || content.includes('médico necesitas')) {
      const specialties = chatService.getAvailableSpecialties();
      return specialties.map(s => ({ type: 'specialty', value: s, label: s }));
    }

    // Detectar si está preguntando por doctor (necesitamos saber la especialidad primero)
    if ((content.includes('doctor') || content.includes('médico') || content.includes('prefieres')) && 
        content.includes('qué') || content.includes('con quién') || content.includes('cuál')) {
      // Obtener la especialidad del estado de la conversación
      const appointmentState = chatService.getAppointmentState();
      if (appointmentState.specialty) {
        const doctors = chatService.getDoctorsBySpecialty(appointmentState.specialty);
        return doctors.map(d => ({ 
          type: 'doctor', 
          value: d.name, 
          label: `${d.name} ⭐${d.rating}`,
          doctorId: d.id 
        }));
      }
    }

    // Detectar si está preguntando por fecha (necesitamos doctor)
    if ((content.includes('qué día') || content.includes('fecha') || content.includes('cuándo')) && 
        !content.includes('hora')) {
      const appointmentState = chatService.getAppointmentState();
      if (appointmentState.doctorId) {
        const dates = chatService.getAvailableDatesForDoctor(appointmentState.doctorId);
        return dates.slice(0, 7).map(d => ({ type: 'date', value: d.display, label: d.display }));
      }
    }

    // Detectar si está preguntando por hora (necesitamos doctor y fecha)
    if (content.includes('qué hora') || content.includes('horario') || (content.includes('a las') && content.includes('qué'))) {
      const appointmentState = chatService.getAppointmentState();
      if (appointmentState.doctorId && appointmentState.date) {
        const times = chatService.getAvailableTimesForDoctor(appointmentState.doctorId, appointmentState.date);
        return times.slice(0, 12).map(t => ({ type: 'time', value: t.time, label: t.time }));
      }
    }

    // No mostrar botones de confirmación - se confirma automáticamente
    return [];
  }, [messages, isLoading]);

  // Scroll automático al último mensaje
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Iniciar conversación al montar
  useEffect(() => {
    if (messages.length === 0) {
      startConversation();
    }
  }, [messages.length, startConversation]);

  // Notificar cuando hay datos de cita listos
  useEffect(() => {
    if (appointmentData && onAppointmentReady) {
      onAppointmentReady(appointmentData);
    }
  }, [appointmentData, onAppointmentReady]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-xl border border-slate-200">
      {/* Header */}
      <div className="bg-linear-to-r from-teal-600 to-cyan-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-lg">Asistente Médico AI</h3>
            <p className="text-sm text-teal-100">
              {isLoading ? 'Escribiendo...' : 'En línea'}
            </p>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="text-white/80 hover:text-white transition-colors"
          title="Limpiar conversación"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-linear-to-r from-teal-600 to-cyan-600 text-white'
                  : msg.isError
                  ? 'bg-red-100 text-red-800 border border-red-200'
                  : 'bg-white text-slate-800 shadow-md border border-slate-200'
              }`}
            >
              {msg.role === 'assistant' && !msg.isError && (
                <div className="flex items-center gap-2 mb-2 text-teal-600">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                  </svg>
                  <span className="text-xs font-medium">Asistente</span>
                </div>
              )}
              <p className="whitespace-pre-wrap leading-relaxed">
                {msg.content.replace(/```json[\s\S]*?```/, '')}
              </p>
              <span className="text-xs opacity-70 mt-2 block">
                {new Date(msg.timestamp).toLocaleTimeString('es-ES', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
          </div>
        ))}

        {/* Quick Actions */}
        {quickActions.length > 0 && !isLoading && (
          <div className="flex flex-wrap gap-2 p-3 bg-linear-to-r from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
            <div className="w-full text-xs text-teal-700 font-medium mb-1 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              Respuestas sugeridas:
            </div>
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => handleQuickAction(action)}
                className="px-3 py-1.5 bg-white hover:bg-teal-50 border border-teal-300 rounded-lg text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors shadow-sm hover:shadow-md"
              >
                {action.label}
              </button>
            ))}
          </div>
        )}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white rounded-2xl px-4 py-3 shadow-md border border-slate-200">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-teal-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error Display */}
      {error && (
        <div className="px-4 py-2 bg-red-50 border-t border-red-200 text-red-700 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Appointment Ready Notification */}
      {appointmentData && (
        <div className="px-4 py-3 bg-emerald-50 border-t border-emerald-200">
          <div className="flex items-center gap-2 text-emerald-800">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-medium">
              ¡Datos de cita listos! Revisa el formulario.
            </span>
          </div>
        </div>
      )}

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white rounded-b-2xl">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe tu mensaje..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="px-6 py-3 bg-linear-to-r from-teal-600 to-cyan-600 text-white font-semibold rounded-xl hover:from-teal-700 hover:to-cyan-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatAssistant;
