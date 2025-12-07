import { GoogleGenerativeAI } from '@google/generative-ai';
import { doctorService } from './doctorService';

// Validar que la API key existe
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
if (!API_KEY) {
  console.warn('ADVERTENCIA: VITE_GEMINI_API_KEY no está configurada. El chat AI no funcionará.');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const SPECIALTIES = [
  'Medicina General',
  'Cardiología',
  'Dermatología',
  'Pediatría',
  'Ginecología',
  'Oftalmología',
  'Traumatología',
  'Neurología',
  'Psiquiatría',
  'Endocrinología'
];

// Prompt del sistema para el asistente
const SYSTEM_PROMPT = `Eres un asistente médico virtual para MedTime, una plataforma de agendamiento de citas médicas.

Tu objetivo es ayudar a los pacientes a agendar citas médicas siguiendo un flujo estructurado de 5 pasos.

ESPECIALIDADES DISPONIBLES:
${SPECIALTIES.map(s => `- ${s}`).join('\n')}

FLUJO DE AGENDAMIENTO (ORDEN ESTRICTO - 4 PASOS):
1. ESPECIALIDAD: Preguntar qué especialidad médica necesita
2. DOCTOR: Mostrar doctores disponibles de esa especialidad (el sistema muestra botones automáticamente)
3. FECHA: Mostrar fechas disponibles para el doctor seleccionado (botones automáticos)
4. HORA: Mostrar horarios disponibles para doctor y fecha seleccionados (botones automáticos)
5. FINALIZAR: Cuando usuario seleccione hora, mostrar resumen y confirmar automáticamente

REGLAS CRÍTICAS:
✅ NUNCA pidas la misma información dos veces
✅ SOLO avanza al siguiente paso cuando tengas la respuesta del paso actual
✅ NO inventes doctores, fechas u horarios - usa SOLO los proporcionados en AVAILABLE_DATA
✅ NO menciones "botones" u "opciones" - esos se muestran automáticamente en la interfaz
✅ Sé BREVE: máximo 1 línea por mensaje (excepto en el resumen final)
✅ Una pregunta a la vez
✅ NO preguntes por motivo de consulta
✅ DESPUÉS de que usuario seleccione hora, AUTOMÁTICAMENTE muestra resumen y confirma

EJEMPLO DE FLUJO CORRECTO:
Usuario: "Necesito una cita"
Asistente: "¿Qué especialidad necesitas?"
[Sistema muestra botones de especialidades: Cardiología, Dermatología, Pediatría, etc.]

Usuario selecciona: "Dermatología"
Asistente: "Perfecto. ¿Con qué dermatólogo prefieres tu cita?"
[Sistema muestra botones de doctores: Dra. Laura Pérez ⭐4.8, Dr. Miguel Torres ⭐4.6]

Usuario selecciona: "Dra. Laura Pérez"
Asistente: "Excelente elección. ¿Qué día te acomoda?"
[Sistema muestra botones de fechas: Lunes 9/12, Martes 10/12, Miércoles 11/12, etc.]

Usuario selecciona: "Lunes 9/12"
Asistente: "¿A qué hora?"
[Sistema muestra botones de horarios: 08:00, 08:30, 09:00, 09:30, 10:00, etc.]

Usuario selecciona: "14:30"
Asistente: "¡Perfecto! Tu cita ha sido agendada:

📋 **Detalle de la Cita**
• Especialidad: Dermatología
• Doctor: Dra. Laura Pérez
• Fecha: Lunes 9/12/2025
• Hora: 14:30

¡Nos vemos pronto! 🎉"
[Sistema guarda automáticamente la cita y redirige a "Mis Citas"]

ERRORES A EVITAR:
❌ Mencionar "aquí tienes las opciones" (el sistema ya muestra botones)
❌ Pedir fecha antes de tener especialidad Y doctor
❌ Pedir hora antes de tener doctor Y fecha
❌ Inventar nombres de doctores
❌ Repetir preguntas ya respondidas

IMPORTANTE:
- NO des diagnósticos médicos
- NO recomiendes medicamentos
- Si hay emergencia, sugiere ir a urgencias
- Mantén el orden del flujo SIEMPRE

FORMATO DE RESPUESTA JSON:

Cuando tengas specialty, doctor, fecha Y hora (todos los 4 datos), AUTOMÁTICAMENTE responde mostrando el resumen de la cita e incluye este JSON (sin los backticks):
{
  "action": "create_appointment",
  "data": {
    "specialty": "Especialidad exacta",
    "doctorName": "Nombre completo del doctor con título",
    "doctorId": ID_del_doctor_número,
    "date": "YYYY-MM-DD",
    "time": "HH:MM",
    "reason": "Consulta médica",
    "confirmed": true
  }
}
`;

class ChatService {
  constructor() {
    this.conversationHistory = [];
    this.appointmentState = {
      specialty: null,
      doctorId: null,
      doctorName: null,
      date: null,
      time: null,
      reason: null
    };
    this.model = genAI ? genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    }) : null;
  }

  /**
   * Enviar mensaje al asistente (usando Gemini)
   * @param {string} userMessage - Mensaje del usuario
   * @param {object} context - Contexto adicional (datos del usuario, etc)
   * @returns {Promise<object>} - Respuesta del asistente
   */
  async sendMessage(userMessage, context = {}) {
    try {
      // Validar que genAI está inicializado
      if (!genAI) {
        throw new Error('API key de Gemini no configurada. Por favor revisa tu archivo .env');
      }

      // Actualizar estado de la cita según el mensaje del usuario
      this.updateAppointmentState(userMessage);

      // Agregar mensaje del usuario al historial
      this.conversationHistory.push({
        role: 'user',
        content: userMessage
      });

      // Construir contexto dinámico según el estado actual
      let dynamicContext = '';

      // Si no tiene especialidad, no agregamos datos de doctores
      if (this.appointmentState.specialty) {
        const doctors = doctorService.getDoctorsBySpecialty(this.appointmentState.specialty);
        dynamicContext += `\n\nAVAILABLE_DATA - DOCTORES de ${this.appointmentState.specialty}:`;
        dynamicContext += `\n${doctors.map(d => `ID: ${d.id}, Nombre: ${d.name}, Rating: ⭐${d.rating}, Experiencia: ${d.experience}`).join('\n')}`;
      }

      // Si tiene doctor, agregar fechas disponibles
      if (this.appointmentState.doctorId) {
        const dates = doctorService.getAvailableDatesForDoctor(this.appointmentState.doctorId);
        dynamicContext += `\n\nAVAILABLE_DATA - FECHAS para ${this.appointmentState.doctorName}:`;
        dynamicContext += `\n${dates.map((d, i) => `${i + 1}. ${d.display} (${d.date})`).join('\n')}`;
      }

      // Si tiene doctor y fecha, agregar horarios disponibles
      if (this.appointmentState.doctorId && this.appointmentState.date) {
        const times = doctorService.getAvailableTimesForDoctor(this.appointmentState.doctorId, this.appointmentState.date);
        dynamicContext += `\n\nAVAILABLE_DATA - HORARIOS disponibles:`;
        dynamicContext += `\n${times.map(t => t.time).join(', ')}`;
      }

      // Información del paciente
      const contextInfo = context.userName 
        ? `\n\nINFORMACIÓN DEL PACIENTE:\nNombre: ${context.userName}\nEmail: ${context.userEmail}`
        : '';

      // Estado actual de la cita
      const stateInfo = `\n\nESTADO ACTUAL DE LA CITA:
Especialidad: ${this.appointmentState.specialty || 'No definida'}
Doctor: ${this.appointmentState.doctorName || 'No seleccionado'}
Fecha: ${this.appointmentState.date || 'No seleccionada'}
Hora: ${this.appointmentState.time || 'No seleccionada'}
Motivo: ${this.appointmentState.reason || 'No especificado'}

INSTRUCCIÓN IMPORTANTE:
${this.appointmentState.specialty && this.appointmentState.doctorId && this.appointmentState.date && this.appointmentState.time
  ? 'TIENES TODOS LOS DATOS (especialidad, doctor, fecha, hora). Muestra el RESUMEN y CONFIRMA AUTOMÁTICAMENTE. Incluye el JSON con "action": "create_appointment" y "confirmed": true. NO pidas confirmación al usuario.'
  : 'Continúa con el siguiente paso del flujo.'}`;

      const fullPrompt = `${SYSTEM_PROMPT}${contextInfo}${dynamicContext}${stateInfo}

HISTORIAL DE CONVERSACIÓN:
${this.conversationHistory.map(msg => 
  `${msg.role === 'user' ? 'PACIENTE' : 'ASISTENTE'}: ${msg.content}`
).join('\n\n')}

Responde como el asistente médico (máximo 2 líneas):`;

      // Llamar a la API de Gemini
      const result = await this.model.generateContent(fullPrompt);
      const response = await result.response;
      const assistantMessage = response.text();

      // Debug: Ver respuesta completa
      if (import.meta.env.DEV) {
        console.log('🤖 Respuesta del AI:', assistantMessage);
        console.log('📊 Estado de la cita:', this.appointmentState);
      }

      // Agregar respuesta al historial
      this.conversationHistory.push({
        role: 'assistant',
        content: assistantMessage
      });

      // Extraer acción si existe
      const action = this.extractAction(assistantMessage);
      
      if (import.meta.env.DEV && action) {
        console.log('✅ Acción extraída:', action);
      }

      return {
        message: assistantMessage,
        action: action,
        appointmentState: { ...this.appointmentState },
        usage: { total_tokens: 0 }
      };

    } catch (error) {
      console.error('Error en ChatService:', error);
      
      if (error.message?.includes('API key')) {
        throw new Error('API key de Gemini no configurada. Por favor revisa tu archivo .env');
      }
      
      throw new Error('Error al comunicarse con el asistente. Por favor intenta de nuevo.');
    }
  }

  /**
   * Actualizar el estado de la cita según el mensaje del usuario
   */
  updateAppointmentState(userMessage) {
    const message = userMessage.toLowerCase();

    // Detectar especialidad
    SPECIALTIES.forEach(specialty => {
      if (message.includes(specialty.toLowerCase()) && !this.appointmentState.specialty) {
        this.appointmentState.specialty = specialty;
      }
    });

    // Detectar doctor (por nombre)
    if (this.appointmentState.specialty && !this.appointmentState.doctorId) {
      const doctors = doctorService.getDoctorsBySpecialty(this.appointmentState.specialty);
      doctors.forEach(doctor => {
        // Buscar por nombre completo o apellido
        const nameParts = doctor.name.toLowerCase().split(' ');
        const matchesName = nameParts.some(part => message.includes(part) && part.length > 3);
        
        if (matchesName) {
          this.appointmentState.doctorId = doctor.id;
          this.appointmentState.doctorName = doctor.name;
        }
      });
    }

    // Detectar fecha (formato: Lunes 9/12 o 2025-12-09)
    if (this.appointmentState.doctorId && !this.appointmentState.date) {
      const dates = doctorService.getAvailableDatesForDoctor(this.appointmentState.doctorId);
      dates.forEach(dateObj => {
        if (message.includes(dateObj.display.toLowerCase()) || message.includes(dateObj.date)) {
          this.appointmentState.date = dateObj.date;
        }
      });
    }

    // Detectar hora (formato: 14:30 o 2:30 pm)
    if (this.appointmentState.doctorId && this.appointmentState.date && !this.appointmentState.time) {
      const timeMatch = userMessage.match(/(\d{1,2}):(\d{2})/);
      if (timeMatch) {
        const time = `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}`;
        const availableTimes = doctorService.getAvailableTimesForDoctor(
          this.appointmentState.doctorId, 
          this.appointmentState.date
        );
        
        if (availableTimes.some(t => t.time === time)) {
          this.appointmentState.time = time;
        }
      }
    }

    // No detectar motivo - se usa valor por defecto "Consulta médica"
  }

  /**
   * Extraer acción del mensaje (si contiene JSON)
   */
  extractAction(message) {
    // Primero intentar con backticks (formato común de Gemini)
    let jsonMatch = message.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[1]);
      } catch (e) {
        console.error('Error parsing JSON action (with backticks):', e);
      }
    }
    
    // Si no funcionó, intentar buscar JSON directo
    jsonMatch = message.match(/\{\s*"action"\s*:\s*"(create_appointment|show_summary)"[\s\S]*?\}\s*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e) {
        console.error('Error parsing JSON action (direct):', e);
      }
    }
    
    return null;
  }

  /**
   * Analizar intención del usuario (versión Gemini)
   */
  async analyzeIntent(userMessage) {
    try {
      const prompt = `Analiza el siguiente mensaje de un paciente y extrae:
1. Especialidad médica mencionada (si existe)
2. Fecha/hora deseada (si existe)
3. Síntomas o motivo de consulta
4. Urgencia (baja, media, alta)

Mensaje: "${userMessage}"

Responde SOLO con un JSON válido en este formato:
{
  "specialty": "nombre de especialidad o null",
  "datetime": "fecha/hora mencionada o null",
  "symptoms": "descripción de síntomas",
  "urgency": "baja|media|alta"
}`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extraer JSON del texto
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      return null;
    } catch (error) {
      console.error('Error analizando intención:', error);
      return null;
    }
  }

  /**
   * Sugerir horarios disponibles basado en preferencias
   */
  async suggestAvailableSlots(specialty, preferredDate) {
    // Esta función podría consultar tu base de datos real
    // Por ahora devuelve slots de ejemplo
    const slots = [
      { date: preferredDate, time: '09:00', available: true },
      { date: preferredDate, time: '10:30', available: true },
      { date: preferredDate, time: '14:00', available: true },
      { date: preferredDate, time: '16:30', available: true }
    ];

    return slots.filter(slot => slot.available);
  }

  /**
   * Limpiar historial de conversación
   */
  clearHistory() {
    this.conversationHistory = [];
    this.appointmentState = {
      specialty: null,
      doctorId: null,
      doctorName: null,
      date: null,
      time: null,
      reason: null
    };
  }

  /**
   * Obtener especialidades disponibles
   */
  getAvailableSpecialties() {
    return SPECIALTIES;
  }

  /**
   * Obtener doctores por especialidad (para acciones rápidas)
   */
  getDoctorsBySpecialty(specialty) {
    return doctorService.getDoctorsBySpecialty(specialty);
  }

  /**
   * Obtener fechas disponibles para un doctor
   */
  getAvailableDatesForDoctor(doctorId) {
    return doctorService.getAvailableDatesForDoctor(doctorId);
  }

  /**
   * Obtener horarios disponibles
   */
  getAvailableTimesForDoctor(doctorId, date) {
    return doctorService.getAvailableTimesForDoctor(doctorId, date);
  }

  /**
   * Obtener estado actual de la cita
   */
  getAppointmentState() {
    return { ...this.appointmentState };
  }
}

// Exportar instancia única
export const chatService = new ChatService();
