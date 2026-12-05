// Escape-call content. DRAFT scripts: have a native speaker review each one before the demo.
// Scripts are written in the feminine form where the language marks gender (users are often women commuters).

export const LANGS = [
  { id: 'am', label: 'አማርኛ (Amharic)', speech: 'am-ET' },
  { id: 'om', label: 'Afaan Oromoo (Oromo)', speech: 'om-ET' },
  { id: 'ti', label: 'ትግርኛ (Tigrinya)', speech: 'ti-ET' },
  { id: 'so', label: 'Af-Soomaali (Somali)', speech: 'so-SO' },
  { id: 'en', label: 'English', speech: 'en-US' },
]

export const PERSONAS = [
  { id: 'brother', label: 'Older brother waiting nearby' },
  { id: 'mom', label: 'Mom checking where you are' },
  { id: 'driver', label: 'Taxi driver has arrived' },
]

// What the incoming-call screen shows as the caller's name.
export const CALLER_NAMES = {
  am: { brother: 'ታላቅ ወንድሜ', mom: 'እማዬ', driver: 'የታክሲ ሹፌር' },
  om: { brother: 'Obboleessa koo', mom: 'Haadha', driver: 'Konkolaachisaa' },
  ti: { brother: 'ሓወይ', mom: 'ኣደይ', driver: 'ሹፌር ታክሲ' },
  so: { brother: 'Walaalkay', mom: 'Hooyo', driver: 'Darawalka' },
  en: { brother: 'Big Brother', mom: 'Mom', driver: 'Taxi Driver' },
}

// What the caller says (shown as captions, and the text spoken if no recording exists).
export const SCRIPTS = {
  am: {
    brother: 'ሄይ፣ የት ደረሽ? እዚሁ አጠገብ ነኝ። ቶሎ ነይ፣ እየጠበቅኩሽ ነው።',
    mom: 'ልጄ፣ የት ነሽ? ሰዓቱ ረፈደ፣ ቶሎ ወደ ቤት ነይ። እጨነቃለሁ።',
    driver: 'ሰላም፣ ታክሲው ደርሷል። ከፊት ለፊት ባለው ሱቅ አጠገብ ነኝ፣ ቶሎ ነይ።',
  },
  om: {
    brother: 'Akkam, eessa jirta? Ani as dhiyoo jira. Dafii kottu, si eegaa jira.',
    mom: "Yaa mucaa koo, eessa jirta? Yeroon baay'ee ta'eera, dafii gara manaa deebi'i. Ani yaaddeeera.",
    driver: "Akkam, taaksiin ga'eera. Dukkaana fuuldura jirutti jira. Dafii kottu.",
  },
  ti: {
    brother: 'ሰላም! ኣበይ ኣለኺ? ኣነ ቀረባ እየ ዘለኹ። ቀልጢፍኪ ንዒ፣ ይጽበየኪ ኣለኹ።',
    mom: 'ጓለይ፣ ኣበይ ኣለኺ? ድሒሩ እዩ፣ ቀልጢፍኪ ናብ ገዛ ንዒ። ተጨኒቐ ኣለኹ።',
    driver: 'ሰላም፣ ታክሲ በጺሑ። ኣብ ጥቓ እቲ ድኳን እየ ዘለኹ። ቀልጢፍኪ ንዒ።',
  },
  so: {
    brother: 'Haye, xagee joogtaa? Waan ku dhow ahay. Soo dhaqaaq, waan ku sugayaa.',
    mom: 'Gabadhaydii, xagee joogtaa? Waa goor dambe, deg deg guriga u kaalay. Waan ka walaacsanahay.',
    driver: 'Salaan, taksigii wuu yimid. Waxaan joogaa dukaanka hortiisa. Deg deg u kaalay.',
  },
  en: {
    brother: "Hey, where are you? I'm right nearby. Come quickly, I'm waiting for you.",
    mom: "Where are you? It's getting late. Come home soon, I'm worried.",
    driver: "Hello, your taxi has arrived. I'm in front of the shop. Please come quickly.",
  },
}
