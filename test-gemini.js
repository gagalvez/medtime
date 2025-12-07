// Script temporal para verificar modelos disponibles
const API_KEY = 'AIzaSyDRSlJDtRlq4LItul3kvtNXQ7xfMDnmSvI';

async function listAvailableModels() {
  try {
    console.log('🔍 Consultando modelos disponibles en tu API key...\n');
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`
    );
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${await response.text()}`);
    }
    
    const data = await response.json();
    
    console.log('✅ Modelos disponibles:\n');
    data.models.forEach(model => {
      console.log(`📦 ${model.name}`);
      console.log(`   Métodos soportados: ${model.supportedGenerationMethods.join(', ')}`);
      console.log('');
    });
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

listAvailableModels();
