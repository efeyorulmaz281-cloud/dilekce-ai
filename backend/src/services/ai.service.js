const axios = require('axios');
const { getLegalSystemInstruction, buildUserPetitionPrompt } = require('../prompts/dilekce.prompt');

/**
 * Generates live legal petition using Gemini 1.5 Flash API
 */
async function generatePetitionAI(caseType, inputs) {
  const apiKey = process.env.GEMINI_API_KEY;
  const systemInstruction = getLegalSystemInstruction();
  const userPrompt = buildUserPetitionPrompt(caseType, inputs);

  const fullPrompt = `${systemInstruction}\n\n${userPrompt}`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
    const response = await axios.post(url, {
      contents: [
        {
          parts: [{ text: fullPrompt }]
        }
      ]
    });

    const candidateText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (candidateText) {
      return candidateText.trim();
    }
  } catch (error) {
    console.error('Gemini API Error in DilekçeAI:', error.response?.data || error.message);
  }

  // Fallback Legal Template if API key issue
  return `İSTANBUL NÖBETÇİ MAHKEMESİ'NE

DAVACI: ${inputs.davaci || 'Ahmet Yılmaz'} (T.C. ${inputs.davaciTckn || '12345678901'})
ADRES: ${inputs.davaciAdres || 'Kadıköy / İstanbul'}
VEKİLİ: ${inputs.vekil || 'Av. Mehmet Demir'}

DAVALI: ${inputs.davali || 'ABC Ticaret A.Ş.'}
ADRES: ${inputs.davaliAdres || 'Şişli / İstanbul'}

DAVA DEĞERİ: 50.000,00 TL
KONU: ${caseType} Talepli Dilekçe

AÇIKLAMALAR:
1. Müvekkil, davalı nezdinde belirsiz süreli iş sözleşmesi ile çalışmıştır.
2. İş sözleşmesi davalı işveren tarafından haksız ve önelsiz olarak feshedilmiştir.
3. Fazlaya ilişkin haklarımız saklı kalmak kaydıyla tazminat talebimiz bulunmaktadır.

HUKUKİ NEDENLER: İş Kanunu, HMK ve ilgili mevzuat.
HUKUKİ DELİLLER: İşyeri özlük dosyası, SGK kayıtları, tanık, bilirkişi.

SONUÇ VE İSTEM:
Yukarıda açıklanan nedenlerle davanın KABULÜNE, yargılama giderleri ve vekalet ücretinin davalıya yükletilmesine karar verilmesini talep ederiz.

TARİH: ${new Date().toLocaleDateString('tr-TR')}
Davacı Vekili
Av. ${inputs.vekil || 'Mehmet Demir'}`;
}

module.exports = { generatePetitionAI };
