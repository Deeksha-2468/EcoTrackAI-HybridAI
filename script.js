function cleanAIPlan(text) {
    return String(text || "")
        // Remove unnecessary escape characters
        .replace(/\\([^\w\s])/g, "$1")

        // Remove Markdown heading symbols
        .replace(/^#{1,6}\s*/gm, "")

        // Remove bold formatting symbols
        .replace(/\*\*/g, "")
        .replace(/\*/g, "")

        // Remove duplicate AI headings
        .replace(/^\s*Your AI Eco Plan\s*$/gim, "")
        .replace(/^\s*🤖\s*AI Eco Plan\s*:?\s*$/gim, "")

        // Clean excessive blank lines
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

function clearResults() {
    document.getElementById("result").textContent = "";
    document.getElementById("badge").textContent = "";
    document.getElementById("level").textContent = "";
    document.getElementById("achievement").textContent = "";
    document.getElementById("tip").textContent = "";
    document.getElementById("advisor").textContent = "";
    document.getElementById("actionPlan").textContent = "";
    document.getElementById("progress").value = 0;
    document.getElementById("progressText").textContent = "";
}

function updateProgress() {
    let checkboxes = document.querySelectorAll(
        "#actionPlan input[type='checkbox']"
    );

    let totalActions = checkboxes.length;
    let completedActions = 0;

    checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            completedActions++;
        }
    });

    let progressValue = totalActions > 0
        ? (completedActions / totalActions) * 100
        : 0;

    document.getElementById("progress").value = progressValue;

    document.getElementById("progressText").textContent =
        "🌱 Actions completed: " + completedActions +
        " out of " + totalActions +
        " (" + progressValue.toFixed(0) + "%)";
}

async function calculate() {

    let travelInput = document.getElementById("travel").value;
    let electricityInput = document.getElementById("electricity").value;
    let plasticInput = document.getElementById("plastic").value;
    let name = document.getElementById("name").value.trim();

    if (
        travelInput.trim() === "" ||
        electricityInput.trim() === "" ||
        plasticInput.trim() === ""
    ) {
        clearResults();
        document.getElementById("result").textContent =
            "⚠️ Please enter all values.";
        return;
    }

    let namePattern = /^[\p{L}\p{M}\s'-]+$/u;

    if (name === "" || !namePattern.test(name)) {
        clearResults();
        document.getElementById("result").textContent =
            "⚠️ Please enter a valid name.";
        return;
    }

    let travel = Number(travelInput);
    let electricity = Number(electricityInput);
    let plastic = Number(plasticInput);

    if (
        !Number.isFinite(travel) ||
        !Number.isFinite(electricity) ||
        !Number.isFinite(plastic) ||
        travel < 0 ||
        electricity < 0 ||
        plastic < 0
    ) {
        clearResults();
        document.getElementById("result").textContent =
            "⚠️ Please enter valid non-negative numbers.";
        return;
    }

    // Eco Habit Index
    let score =
        (travel * 0.2) +
        (electricity * 0.5) +
        (plastic * 0.3);

    let suggestion = "";

    if (score < 50) {
        suggestion =
            "🌱 Great job! Keep using eco-friendly habits.";
    } else if (score < 100) {
        suggestion =
            "🚲 Try using public transport or cycling more often.";
    } else {
        suggestion =
            "🌍 Reduce electricity use and plastic consumption, and consider carpooling or walking.";
    }

    document.getElementById("result").textContent =
        "🌿 Eco Habit Index: " + score.toFixed(2);

    // Badges and levels
    if (score < 50) {
        document.getElementById("badge").textContent =
            "🏆 Badge: Green Beginner";

        document.getElementById("level").textContent =
            "🟢 Eco Level: Excellent";
    } else if (score < 100) {
        document.getElementById("badge").textContent =
            "🏆 Badge: Eco Warrior";

        document.getElementById("level").textContent =
            "🟡 Eco Level: Good";
    } else {
        document.getElementById("badge").textContent =
            "🏆 Badge: Climate Champion";

        document.getElementById("level").textContent =
            "🔴 Eco Level: Needs Improvement";
    }

    // Achievements
    if (score < 30) {
        document.getElementById("achievement").textContent =
            "🥇 Achievement: Earth Protector";
    } else if (score < 70) {
        document.getElementById("achievement").textContent =
            "🥈 Achievement: Eco Explorer";
    } else {
        document.getElementById("achievement").textContent =
            "🥉 Achievement: Climate Learner";
    }

    document.getElementById("tip").textContent =
        "🌱 Eco Suggestion: " + suggestion;

    // Personalized advisor
    let advisor = "";

    if (score < 50) {
        advisor =
            "Excellent work, " + name +
            "! Keep maintaining sustainable habits.";
    } else if (score < 100) {
        advisor =
            name +
            ", reducing vehicle usage and plastic consumption can improve your environmental impact.";
    } else {
        advisor =
            name +
            ", focus on reducing electricity consumption, limiting plastic use, and choosing eco-friendly transportation.";
    }

    document.getElementById("advisor").textContent = advisor;

    // Personalized Action Plan
    // Three actions are created so every category has a trackable goal.
    let actions = [
        "🚲 Choose walking, cycling, or public transport for a short trip.",
        "💡 Switch off lights and unplug electrical devices when not in use.",
        "♻️ Carry a reusable bag or bottle instead of using single-use plastic."
    ];

    let actionPlan = document.getElementById("actionPlan");
    actionPlan.textContent = "";

    actions.forEach(function (item) {
        let listItem = document.createElement("li");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        checkbox.addEventListener("change", updateProgress);

        let actionText = document.createTextNode(" " + item);

        listItem.appendChild(checkbox);
        listItem.appendChild(actionText);

        actionPlan.appendChild(listItem);
    });

    // Important: calculate progress AFTER adding all checkboxes.
    updateProgress();

    // Daily Eco Challenge
    let challenges = [
        "🚶 Walk or cycle instead of using a vehicle today.",
        "💧 Save water by turning off the tap while brushing.",
        "♻️ Recycle one plastic item today.",
        "🌳 Plant or care for a tree or plant.",
        "🔌 Switch off unused electrical appliances."
    ];

    let randomChallenge =
        challenges[Math.floor(Math.random() * challenges.length)];

    document.getElementById("challenge").textContent =
        randomChallenge;

    // Firebase AI Logic - Hybrid Inference
    let tipElement = document.getElementById("tip");

    tipElement.textContent =
        "🤖 Generating your personalized AI eco plan...";

    try {
        const { generateEcoPlan } =
            await import("./firebase-ai.js");

        const aiResult = await generateEcoPlan({
            name: name,
            travel: travel,
            electricity: electricity,
            plastic: plastic
        });
        const cleanPlan = cleanAIPlan(aiResult.text);
tipElement.textContent =
    cleanPlan +
    "\n\nInference Source: " +
    (aiResult.source || "Source unavailable");

      

        

    } catch (error) {
        console.error("EcoTrackAI AI error:", error);

        tipElement.textContent =
            "🌱 Eco Suggestion: " + suggestion +
            "\n\n⚠️ AI plan unavailable. Please check your connection and Firebase configuration.";
    }
}

function resetForm() {
    document.getElementById("name").value = "";
    document.getElementById("travel").value = "";
    document.getElementById("electricity").value = "";
    document.getElementById("plastic").value = "";

    clearResults();

    document.getElementById("challenge").textContent =
        "Complete one eco-friendly action today!";
}
// Make functions available to HTML buttons
window.calculate = calculate;
window.resetForm = resetForm;
