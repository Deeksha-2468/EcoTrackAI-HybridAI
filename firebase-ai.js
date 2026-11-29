
// ==========================================
// 1. IMPORT FIREBASE SDK FUNCTIONS
// ==========================================

import { initializeApp } from "firebase/app";

import {
    initializeAppCheck,
    CustomProvider,
    ReCaptchaEnterpriseProvider
} from "firebase/app-check";

import {
    getAI,
    getGenerativeModel,
    GoogleAIBackend,
    InferenceMode
} from "firebase/ai";


// ==========================================
// 2. FIREBASE CONFIGURATION
// ==========================================

const firebaseConfig = {
    apiKey: "AIzaSyB9RR-u4WI8Fx3QZ7o76V4ckFXIC2vYj20",
    authDomain: "ecotrackai-85f04.firebaseapp.com",
    projectId: "ecotrackai-85f04",
    storageBucket: "ecotrackai-85f04.firebasestorage.app",
    messagingSenderId: "804894199393",
    appId: "1:804894199393:web:e731c77357f0383bd06420"
};


// ==========================================
// 3. INITIALIZE FIREBASE
// ==========================================

const firebaseApp = initializeApp(firebaseConfig);


// ==========================================
// 4. INITIALIZE APP CHECK
// ==========================================

let appCheckProvider;

if (import.meta.env.DEV) {

    self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

    appCheckProvider = new CustomProvider({
        getToken: async () => {
            throw new Error(
                "Development debug provider expected."
            );
        }
    });

} else {

    const siteKey =
        import.meta.env.VITE_RECAPTCHA_ENTERPRISE_SITE_KEY;

    if (!siteKey) {
        throw new Error(
            "Production App Check requires a reCAPTCHA Enterprise site key."
        );
    }

    appCheckProvider =
        new ReCaptchaEnterpriseProvider(siteKey);
}

initializeAppCheck(firebaseApp, {
    provider: appCheckProvider,
    isTokenAutoRefreshEnabled: true
});


// ==========================================
// 5. INITIALIZE FIREBASE AI LOGIC
// ==========================================

const ai = getAI(firebaseApp, {
    backend: new GoogleAIBackend()
});


// ==========================================
// 6. CREATE HYBRID AI MODEL
// ==========================================

const model = getGenerativeModel(ai, {
    mode: InferenceMode.PREFER_ON_DEVICE
});


// ==========================================
// 7. GENERATE PERSONALIZED ECO PLAN
// ==========================================

export async function generateEcoPlan({
    name,
    travel,
    electricity,
    plastic
}) {

    const prompt = `
You are EcoTrackAI, a concise and practical sustainability advisor.

Create a personalized eco action plan using these actual user inputs:

Name: ${name}
Daily travel: ${travel} km
Monthly electricity: ${electricity} kWh
Weekly plastic items: ${plastic}

Requirements:

1. Give exactly THREE recommendations.
2. Recommendation 1 must address transportation.
3. Recommendation 2 must address electricity usage.
4. Recommendation 3 must address plastic usage.
5. Personalize each recommendation using the relevant user input.
6. Each recommendation must contain one practical action and one short reason why it helps.
7. Keep each recommendation to a maximum of two short sentences.
8. Use simple, encouraging language.
9. Do not add greetings, long introductions, bonus tips, conclusions, or follow-up questions.
10. Do not claim to calculate exact carbon emissions.

Return the answer in plain text with numbered headings.
`;

    try {

        // Initialize the on-device model.
        // PREFER_ON_DEVICE retains cloud fallback.

        model.initializeDeviceModel((progress) => {
            console.log(
                "On-device model download: " +
                Math.round(progress * 100) + "%"
            );
        }).catch((error) => {
            console.warn(
                "On-device model initialization:",
                error
            );
        });

        // Generate the personalized plan
        const result = await model.generateContent(prompt);

        // Read text and inference source from the SAME response
        const response = result.response;

        return {
            text: response.text(),
            source: response.inferenceSource ?? "Source unavailable"
        };

    } catch (error) {

        console.error(
            "EcoTrackAI AI generation failed:",
            error
        );

        throw error;
    }
}
