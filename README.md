# 🌍 EcoTrackAI-HybridAI

### AI-Powered Sustainability Companion

**Small actions. Greener tomorrow.**

EcoTrackAI is an AI-powered sustainability web application that helps users understand their everyday environmental habits and discover practical ways to live more sustainably.

Built for **#BuildHybridAI 2026**, the application integrates **Firebase AI Logic Hybrid Inference** to generate personalized eco-friendly recommendations using on-device AI when available, with cloud inference as a fallback.

---

## 🎯 Project Objective

The objective of EcoTrackAI is to encourage environmentally responsible habits by helping users understand their daily travel, electricity consumption, and plastic usage.

The application combines an Eco Habit Index, personalized AI recommendations, achievements, daily challenges, and progress tracking to encourage sustainable lifestyle choices.

## ✨ Features

- 🌱 Eco Habit Calculator
- 🤖 AI-powered personalized sustainability recommendations
- 🔄 Hybrid AI inference using Firebase AI Logic
- 📱 On-device inference with cloud fallback
- 🔍 Inference source indicator showing the SDK-reported source
- 🏆 Achievement badge system
- ⭐ Eco Level classification
- 📋 Personalized Action Plan with interactive checkboxes
- 📊 Sustainability Progress Tracker
- 🌿 Daily Eco Challenges
- 💡 Eco-friendly suggestions and advisor
- ✅ Input validation
- 📱 Responsive web design

## 🧠 Firebase AI Logic — Hybrid Inference

EcoTrackAI uses the Firebase AI Logic JavaScript SDK to generate personalized sustainability recommendations.

The application configures the inference mode as:

`InferenceMode.PREFER_ON_DEVICE`

This allows the SDK to:

1. Prefer on-device inference when a compatible local model is available.
2. Fall back to cloud inference when on-device inference is unavailable, subject to connectivity and service availability.
3. Report the inference source through the SDK response metadata.

The application displays the source reported by the SDK using the response's `inferenceSource` property. If the metadata is unavailable, it displays **Source unavailable** rather than guessing the inference source.

### Why Hybrid AI?

- **Privacy:** On-device inference can reduce the need to send prompts to a cloud service.
- **Availability:** Cloud fallback can support devices where local inference is unavailable.
- **Flexibility:** The application can use different inference paths depending on device and model availability.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Firebase AI Logic
- Firebase JavaScript SDK
- Gemini Nano (supported Chrome environments)
- GitHub

## ⚙️ Eco Habit Index

Users provide three inputs:

1. Daily travel distance (km)
2. Monthly electricity consumption (kWh)
3. Weekly plastic items used

The application calculates an Eco Habit Index using:

`Eco Habit Index = (Travel × 0.2) + (Electricity × 0.5) + (Plastic × 0.3)`

The resulting score is used to display an eco level, achievement badge, and general sustainability suggestions.

**Note:** This is an educational awareness score based on weighted inputs. It is not a scientifically validated carbon footprint measurement or an official emissions assessment.

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- A Firebase project
- Firebase AI Logic enabled in the Firebase project
- Google Chrome with on-device model support for testing on-device inference

### Installation

1. Clone this repository:

   `git clone https://github.com/Deeksha-2468/EcoTrackAI-HybridAI.git`

2. Open the project directory:

   `cd EcoTrackAI-HybridAI`

3. Install dependencies:

   `npm install`

4. Configure Firebase:

   - Create or use a Firebase project.
   - Register a web application.
   - Enable Firebase AI Logic.
   - Configure the Firebase project settings in `firebase-ai.js`.
   - Configure App Check according to the development or production environment.

5. For production, configure the required reCAPTCHA Enterprise site key using the environment variable:

   `VITE_RECAPTCHA_ENTERPRISE_SITE_KEY`

6. Start the development server:

   `npm run dev`

7. Open the local URL displayed in the terminal.

### Important

Do not publish Firebase App Check debug tokens or private credentials. Use the appropriate App Check configuration for each environment.

## 🧪 Testing Performed

- Empty input validation
- Invalid name validation
- Negative and invalid numeric input validation
- Eco Habit Index calculation
- Achievement and eco-level classification
- AI-generated personalized recommendations
- On-device inference and source reporting
- Action-plan checkbox functionality
- Progress tracker updates
- Reset functionality
- Responsive website layout

## 🔒 Security and Privacy Considerations

- Input validation for user-provided values
- No application-level storage of personal user data
- SDK-based hybrid inference
- Firebase App Check configuration
- No inference-source assumptions when response metadata is unavailable

## 🌱 Future Enhancements

- Sustainability history tracking
- Advanced analytics dashboard
- User authentication
- Community sustainability leaderboard
- More personalized sustainability insights

## 👩‍💻 Author

Developed by **B T Deeksha** for the **#BuildHybridAI 2026 Hackathon**.

---

**Together for a Greener Planet 🌍**

*Small actions create a lasting impact.*
## 🌐 Live Application

Try EcoTrackAI: https://ecotrackai-85f04.web.app

### Verified Hybrid Inference

- Chrome: successfully generated a personalized AI plan with `on_device` reported by the SDK.
- Microsoft Edge: successfully generated a personalized AI plan with `in_cloud` reported by the SDK.

These tests verify both inference sources in the tested browser environments.
