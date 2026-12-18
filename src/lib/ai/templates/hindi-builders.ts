type InputMap = Record<string, string | boolean>;

function str(inputs: InputMap, key: string, fallback = ""): string {
  const v = inputs[key];
  return typeof v === "string" && v.trim() ? v.trim() : fallback;
}

export function buildHindiOutput(toolId: string, inputs: InputMap): string {
  switch (toolId) {
    case "hindi-youtube-script-generator": {
      const topic = str(inputs, "topic", "कंटेंट क्रिएशन के व्यावहारिक नियम");
      const script = str(inputs, "scriptWriting", "Devanagari Hindi (देवनागरी हिंदी)");
      const style = str(inputs, "style", "Educational & Practical");
      const duration = str(inputs, "duration", "5–7 मिनट");
      const audience = str(inputs, "audience", "क्रिएटर्स और दर्शक");

      if (script.includes("Hinglish")) {
        return [
          `# YouTube Script (${duration} | Hinglish | ${style})`,
          `**Topic:** ${topic} | **Audience:** ${audience}`,
          "",
          `## 1. Hook (0:00–0:25)`,
          `[VISUAL: Topic ka crisp before/after comparison]`,
          `HOST: "${topic} ke baare mein sabse common confusion yahin se shuru hota hai. Aaj hum bina kisi faltu jargon ke seedhe practical steps samjhenge."`,
          "",
          `## 2. Main Points (0:25–4:00)`,
          `- **Point 1:** Sabse pehle apna core goal aur baseline clear rakhein.`,
          `- **Point 2:** Ek hi waqt mein teen alag cheezein mix karne ke bajaye step-by-step aage badhein.`,
          `- **Point 3:** Final publish karne se pehle audio aur visual pacing zaroor check karein.`,
          "",
          `## 3. Outro`,
          `"Agar aapko yeh breakdown useful laga ho toh comment mein apna next question zaroor likhein."`,
        ].join("\n");
      }

      if (script.includes("Roman")) {
        return [
          `# YouTube Script (${duration} | Roman Hindi | ${style})`,
          `**Vishay:** ${topic}`,
          "",
          `## 1. Shuruati Hook (0:00–0:25)`,
          `[VISUAL: Vishay se juda saaf drishya]`,
          `NARRATOR: "Aksar log ${topic} ko mushkil samajh lete hain, jabki sahi tareeka shuruat ke teen aasan niyamon par tika hota hai."`,
          "",
          `## 2. Mukhya Bhag`,
          `1. Pehla charan: Mool uddeshya aur buniyaad spasht karein.`,
          `2. Doosra charan: Chhote aur prabhavi udaharanon ke saath baat samjhayein.`,
          `3. Teesra charan: Aam galtiyon se bachne ka vyavaharik upay batayein.`,
        ].join("\n");
      }

      return [
        `# YouTube स्क्रिप्ट ड्राफ्ट (${duration} | ${style})`,
        `**विषय:** ${topic} | **दर्शक:** ${audience}`,
        "",
        `## 1. शुरुआती हुक (0:00–0:25)`,
        `[VISUAL: विषय से जुड़ा स्पष्ट तुलनात्मक दृश्य]`,
        `नैरेटर: "${topic} को समझते समय ज़्यादातर लोग सबसे ज़रूरी बुनियादी बात नज़रअंदाज़ कर देते हैं। अगले कुछ मिनटों में हम इसे बिल्कुल सरल और व्यावहारिक उदाहरणों से समझेंगे।"`,
        "",
        `## 2. मुख्य पृष्ठभूमि और चरण`,
        `- **पहला चरण (बुनियाद):** काम शुरू करने से पहले सही लक्ष्य और सीमाएं तय करें।`,
        `- **दूसरा चरण (मुख्य प्रक्रिया):** जटिल शब्दों की जगह छोटे, स्पष्ट और सीधे उदाहरण अपनाएं।`,
        `- **तीसरा चरण (गुणवत्ता जांच):** रिकॉर्डिंग या प्रकाशन से पहले तथ्यों और गति की जांच करें।`,
        "",
        `## 3. समापन`,
        `[VISUAL: मुख्य सारांश कार्ड]`,
        `नैरेटर: "इन तीन बातों को अपने अगले प्रोजेक्ट में आज़माएं और कमेंट में बताएं कि आप अगला वीडियो किस विषय पर देखना चाहते हैं।"`,
      ].join("\n");
    }

    case "hindi-voiceover-script-generator": {
      const message = str(inputs, "message", "समय प्रबंधन और रचनात्मक अनुशासन");
      const script = str(inputs, "scriptWriting", "Devanagari Hindi (देवनागरी हिंदी)");
      const delivery = str(inputs, "deliveryStyle", "Calm Documentary Narration");
      const length = str(inputs, "length", "60–90 सेकंड");

      if (script.includes("Hinglish") || script.includes("Roman")) {
        return [
          `[Voice-over Script | ${delivery} | ${length}]`,
          "",
          `Aaj baat karte hain ek zaroori vishay par... [pause 0.5s] ${message}.`,
          `Jab hum kisi kaam ko chhote hisson mein baant kar shuru karte hain, [pause 0.4s] toh har step zyada saaf aur asaan lagta hai.`,
          `Yahi fark ek aam koshish ko ek yaadgar parinaam mein badalta hai. [pause 0.7s]`,
        ].join("\n\n");
      }

      return [
        `[वॉइस-ओवर स्क्रिप्ट | शैली: ${delivery} | अवधि: ${length}]`,
        "",
        `हर बड़ी कहानी की शुरुआत एक शांत और स्पष्ट विचार से होती है... [pause 0.5s] ${message}।`,
        `जब हम सही क्रम और धैर्य के साथ आगे बढ़ते हैं, [pause 0.4s] तो कठिन दिखने वाली प्रक्रिया भी सहज बन जाती है।`,
        `याद रखिए—स्पष्टता हमेशा तेज़ी से ज़्यादा असरदार होती है। [pause 0.7s]`,
      ].join("\n\n");
    }

    case "hinglish-script-generator": {
      const topic = str(inputs, "topic", "Beginners ke liye clean audio setup");
      const format = str(inputs, "format", "YouTube Explainer (4–6 min)");
      const vibe = str(inputs, "vibe", "Friendly & Practical");

      return [
        `# Hinglish Script (${format} | Vibe: ${vibe})`,
        "",
        `**[0:00–0:15 HOOK]**`,
        `"Agar aap ${topic} par kaam kar rahe ho, toh yeh 3 practical cheezein aapka kaafi time bacha sakti hain."`,
        "",
        `**[0:15–1:45 CORE BREAKDOWN]**`,
        `1. **Base Setup:** Bina extra complexity ke pehle basics strong rakho.`,
        `2. **Common Mistake:** Log jaldi ke chakkar mein planning skip kar dete hain—jisse baad mein double mehnat lagti hai.`,
        `3. **Action Step:** Aaj hi ek chhota test draft record karke feedback check karo.`,
        "",
        `**[WRAP-UP]**`,
        `"Is checklist ko save kar lo aur apne next project mein try zaroor karna."`,
      ].join("\n");
    }

    case "hindi-shorts-script-generator": {
      const topic = str(inputs, "topic", "AI वीडियो प्रॉम्प्ट लिखने का सही तरीका");
      const script = str(inputs, "scriptWriting", "Hinglish (Natural Spoken Mix)");
      const duration = str(inputs, "duration", "45 सेकंड (~115 शब्द)");

      if (script.includes("Devanagari")) {
        return [
          `# हिंदी Shorts स्क्रिप्ट (${duration})`,
          "",
          `**[0:00–0:03 | हुक | स्क्रीन टेक्स्ट: यह गलती न करें]**`,
          `"${topic} को लेकर ज़्यादातर क्रिएटर्स एक छोटी-सी गलती रोज़ करते हैं।"`,
          "",
          `**[0:03–0:32 | मुख्य जानकारी | 9:16 विज़ुअल: साफ़ तुलना]**`,
          `"लंबे या उलझे हुए वाक्यों की जगह सीधे कैमरा फ्रेमिंग, रोशनी और एक स्पष्ट एक्शन लिखें—तुरंत फ़र्क दिखेगा।"`,
          "",
          `**[0:32–0:45 | निष्कर्ष]**`,
          `"अगले वीडियो में इसे आज़माएं और इसे सेव करना न भूलें।"`,
        ].join("\n");
      }

      return [
        `# Hinglish Shorts Script (${duration})`,
        "",
        `**[0:00–0:03 | HOOK | ON-SCREEN: YE GALTI MAT KARNA]**`,
        `"${topic} karte waqt 90% log ek simple si cheez miss kar dete hain!"`,
        "",
        `**[0:03–0:32 | VALUE BEAT | 9:16 COMPARISON]**`,
        `"Random tags bharne ke bajaye ek clear visual subject, lighting source aur single action likho—output turant clean aata hai."`,
        "",
        `**[0:32–0:45 | PAYOFF]**`,
        `"Is trick ko apne next Short par try karke dekho."`,
      ].join("\n");
    }

    case "hindi-youtube-title-generator": {
      const topic = str(inputs, "topic", "AI Documentary Editing Guide");
      const titleStyle = str(inputs, "titleStyle", "Bilingual Mix");

      return [
        `# YouTube टाइटल विकल्प (${titleStyle})`,
        "",
        `1. ${topic} — आसान और पूरा वर्कफ़्लो (Step-by-Step)`,
        `2. ${topic} कैसे करें? ये 5 गलतियाँ बिल्कुल न दोहराएँ`,
        `3. नए क्रिएटर्स के लिए ${topic}: शुरुआत से अंत तक`,
        `4. ${topic} का सही तरीका (कम समय में बेहतर नतीजे)`,
        `5. बिना महंगे टूल्स के ${topic} — प्रैक्टिकल गाइड`,
        "",
        `### थंबनेल टेक्स्ट सुझाव (2–3 शब्द)`,
        `- "सही तरीका" / "पूरी गाइड" / "5 बड़ी गलतियाँ"`,
      ].join("\n");
    }

    case "hindi-video-prompt-generator": {
      const hindiScene = str(inputs, "hindiScene", "सुबह के समय नदी किनारे एक शांत दृश्य");
      const camera = str(inputs, "cameraStyle", "Eye-level medium tracking shot");
      const lighting = str(inputs, "lightingMood", "Soft golden sunrise light through morning mist");
      const dialogue = str(inputs, "hindiDialogue");
      const aspectRatio = str(inputs, "aspectRatio", "16:9");

      const lines = [
        `[English Visual Prompt for Veo / Google Flow | Settings: ${aspectRatio}, 8s]`,
        "",
        `${camera}, 35mm cinema lens, shallow depth of field. Naturalistic cinematic live-action scene depicting: ${hindiScene}. ${lighting}, authentic textures and coherent natural motion.`,
      ];

      if (dialogue) {
        lines.push("", `[Optional Hindi Dialogue Layer]`, `Speaker says clearly in Hindi: "${dialogue.replace(/^"|"$/g, "")}"`);
      }

      lines.push(
        "",
        `Ambient noise: Natural environmental atmosphere matching the scene.`,
        "",
        `[नोट: टेम्पलेट मोड में आपका हिंदी विवरण सीधे संदर्भ रूप में जोड़ा गया है; स्वचालित हिंदी→अंग्रेज़ी दृश्य अनुवाद के लिए जब GEMINI_API_KEY सक्रिय हो तब AI Refinement मोड चुनें।]`
      );

      return lines.join("\n");
    }

    case "hindi-documentary-script-generator": {
      const subject = str(inputs, "subject", "प्राचीन भारतीय जल स्थापत्य");
      const genre = str(inputs, "genre", "History & Heritage");
      const duration = str(inputs, "duration", "8–10 मिनट");

      return [
        `# हिंदी डॉक्यूमेंट्री स्क्रिप्ट (${genre} | ${duration})`,
        `**विषय:** ${subject}`,
        "",
        `## अध्याय 1: प्रस्तावना (Prologue)`,
        `[VISUAL: विषय से जुड़े स्थान का धीमा वाइड एरियल ड्रोन शॉट, सुबह की हल्की धुंध]`,
        `नैरेटर: "इतिहास की किताबों में अक्सर बड़े युद्धों और तारीखों का ज़िक्र मिलता है... लेकिन कुछ कहानियाँ पत्थरों, नक्शों और शांत मानवीय परिश्रम में दर्ज होती हैं। आज की कहानी है — ${subject}।"`,
        "",
        `## अध्याय 2: ऐतिहासिक पृष्ठभूमि और चुनौती`,
        `[VISUAL: पुराने अभिलेखों, मानचित्रों और शिल्पकारों के हाथों का क्लोज़-अप]`,
        `नैरेटर: "उस दौर में जब आधुनिक तकनीक मौजूद नहीं थी, तब सबसे बड़ी चुनौती थी सीमित संसाधनों में स्थायी समाधान गढ़ना।"`,
        "",
        `## अध्याय 3: निर्णायक मोड़ और विरासत`,
        `[VISUAL: शाम की सुनहरी रोशनी में स्मारक या प्रयोगशाला का स्थिर वाइड फ्रेम]`,
        `नैरेटर: "सदियों बाद भी ${subject} हमें याद दिलाता है कि गहरी समझ और धैर्य से बना कार्य समय की कसौटी पर खरा उतरता है।"`,
      ].join("\n");
    }

    default:
      return "Template compiler not configured for this Hindi creator tool.";
  }
}
