
const form = document.getElementById("generator-form");
const topicInput = document.getElementById("topic");
const results = document.getElementById("results");
const emptyState = document.getElementById("empty-state");

const genreIdeas = {
  mystery: [
    "A strange sound comes from behind the wall.",
    "A hidden clue appears where nobody expects it.",
    "The final discovery changes what the player believed."
  ],
  horror: [
    "The lights flicker in an empty Roblox hallway.",
    "A mysterious figure appears far in the distance.",
    "A surprising reveal explains the strange events."
  ],
  comedy: [
    "The noob tries a simple task and everything goes wrong.",
    "Each attempt becomes even more ridiculous.",
    "An unexpected character solves it in the funniest way."
  ],
  adventure: [
    "A mysterious map leads to a place no player has seen.",
    "The hero faces a clever challenge and finds a secret path.",
    "The journey ends with an exciting new discovery."
  ],
  drama: [
    "The hero feels left out when everyone ignores them.",
    "One small act reveals who their real friend is.",
    "A heartfelt twist brings the characters together."
  ]
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function makeScenes(topic, genre, duration, visual, voice) {
  const count = Math.max(3, Math.min(6, Math.round(Number(duration) / 10)));
  const beats = genreIdeas[genre];
  const titles = [
    "THE HOOK",
    "SOMETHING IS WRONG",
    "THE CLUE",
    "THE BIG REVEAL",
    "ONE LAST TWIST",
    "THE END"
  ];

  const total = Number(duration);

  return Array.from({ length: count }, (_, i) => {
    const start = Math.round(i * total / count);
    const end = Math.round((i + 1) * total / count);

    const beat = i === 0
      ? `Meet the main character and introduce the idea: ${topic}. Make the first moment instantly intriguing.`
      : beats[(i - 1) % beats.length];

    const narration = i === 0
      ? "This looked like a normal day in Roblox... until everything changed."
      : i === count - 1
        ? "And that was the moment nobody expected. What would you do?"
        : [
            "Wait... did you see that?",
            "Something here doesn't make sense.",
            "There has to be a secret behind this.",
            "I can't believe what happens next."
          ][(i - 1) % 4];

    const prompt = `${visual} animation, Roblox block-style characters, expressive movement, ${i === 0 ? "fast cinematic opening" : i === count - 1 ? "dramatic reveal and satisfying ending" : "dynamic camera movement and clear storytelling"}, detailed game environment, vertical 9:16 composition, consistent character design. Scene action: ${beat}`;

    return {
      time: `${start}–${end}s`,
      title: titles[Math.min(i, titles.length - 1)],
      action: beat,
      voice: voice ? narration : "",
      prompt
    };
  });
}

function renderStory() {
  const topic = topicInput.value.trim();

  if (!topic) {
    topicInput.focus();
    return;
  }

  const genre = document.getElementById("genre").value;
  const duration = document.getElementById("duration").value;
  const visual = document.getElementById("visual").selectedOptions[0].text;
  const voice = document.getElementById("voiceover").checked;

  const scenes = makeScenes(topic, genre, duration, visual, voice);
  const title = topic.length > 52 ? topic.slice(0, 49) + "..." : topic;
  const safeTitle = escapeHtml(title);

  results.innerHTML = `
    <div class="result-top">
      <h3>${safeTitle}</h3>
      <button class="copy-btn" id="copy-all">Copy all ↗</button>
    </div>

    ${scenes.map((s, i) => `
      <article class="scene">
        <div class="scene-head">
          <span>SCENE ${String(i + 1).padStart(2, "0")} · ${s.time}</span>
          <span>${s.title}</span>
        </div>
        <h4>${escapeHtml(s.action)}</h4>
        ${s.voice ? `<p><strong>VOICEOVER:</strong> ${escapeHtml(s.voice)}</p>` : ""}
        <p><strong>VISUAL PROMPT:</strong></p>
        <code>${escapeHtml(s.prompt)}</code>
      </article>
    `).join("")}

    <div class="meta-block">
      <label>YOUTUBE SHORTS TITLE</label>
      <p>${safeTitle} 😱 #roblox #shorts</p>
    </div>

    <div class="meta-block">
      <label>DESCRIPTION</label>
      <p>A short Roblox story with a twist. Watch until the end! Subscribe for more stories. #Roblox #RobloxShorts #Gaming</p>
    </div>

    <div class="meta-block">
      <label>CREATOR NOTE</label>
      <p>This is a starter script. Generate each scene in your preferred video tool, keep the same character design, then edit the clips together in 9:16 format.</p>
    </div>
  `;

  emptyState.classList.add("hidden");
  results.classList.remove("hidden");

  document.getElementById("copy-all").addEventListener("click", async () => {
    const text = scenes.map((s, i) =>
      `SCENE ${i + 1} (${s.time})\n${s.action}\n${s.voice ? "VOICEOVER: " + s.voice + "\n" : ""}VISUAL PROMPT: ${s.prompt}`
    ).join("\n\n");

    try {
      await navigator.clipboard.writeText(
        `${title}\n\n${text}\n\n#Roblox #RobloxShorts #Gaming`
      );
      document.getElementById("copy-all").textContent = "Copied ✓";
    } catch {
      document.getElementById("copy-all").textContent = "Select text to copy";
    }
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  renderStory();
});
