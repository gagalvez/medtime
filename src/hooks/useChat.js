import { useState, useCallback } from 'react';
import { chatService } from '../services/chatService';

export function useChat(context = {}) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [appointmentData, setAppointmentData] = useState(null);

  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    setIsLoading(true);
    setError(null);

    const userMsg = {
      role: 'user',
      content: userMessage,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);

    try {
      const response = await chatService.sendMessage(userMessage, context);

      const assistantMsg = {
        role: 'assistant',
        content: response.message,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMsg]);

      // Si la acción es create_appointment, actualizar appointmentData y guardar
      if (response.action?.action === 'create_appointment') {
        setAppointmentData({
          ...response.action.data,
          confirmed: true
        });
      }

    } catch (err) {
      setError(err.message);
      
      const errorMsg = {
        role: 'assistant',
        content: 'Lo siento, hubo un error. ¿Podrías intentar de nuevo?',
        timestamp: new Date().toISOString(),
        isError: true
      };

      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [context]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setAppointmentData(null);
    setError(null);
    chatService.clearHistory();
  }, []);

  const startConversation = useCallback(() => {
    const welcomeMsg = {
      role: 'assistant',
      content: '¡Hola! Soy tu asistente médico virtual 👨‍⚕️\n\n¿Qué especialidad médica necesitas?',
      timestamp: new Date().toISOString()
    };

    setMessages([welcomeMsg]);
  }, []);

  return {
    messages,
    isLoading,
    error,
    appointmentData,
    sendMessage,
    clearChat,
    startConversation
  };
}
