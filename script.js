
const form = document.getElementById("generator-form");
const topicInput = document.getElementById("topic");
const results = document.getElementById("results");
const emptyState = document.getElementById("empty-state");

const storyBlueprints = {
  mystery: {
    hooks: [
      "Nobody in the server was supposed to find this...",
      "At first, it looked like an ordinary Roblox day.",
      "The map had one rule. Our hero was about to break it."
    ],
    beats: [
      "A strange detail appears that nobody else seems to notice.",
      "The hero follows a trail of clues and discovers a hidden mechanism.",
      "A new clue changes the meaning of everything seen so far.",
      "The secret is revealed, but one detail still does not make sense."
    ],
    endings: [
      "The door closes... and a new message appears behind the hero.",
      "The secret is solved, but the server has already changed.",
      "Just when everything seems over, someone joins the empty server."
    ]
  },
  horror: {
    hooks: [
      "The server was empty. So who was typing?",
      "Our Roblox character noticed someone standing at the end of the hall.",
      "There was only one rule in this game: never turn around."
    ],
    beats: [
      "A light flickers in a place that should have no power.",
      "A distant silhouette appears, then vanishes when the hero looks again.",
      "The environment changes slightly, as if someone is following the player.",
      "The hero finds a clue that reveals the truth."
    ],
    endings: [
      "The screen fades out, leaving one final mysterious notification.",
      "The hero escapes, but the same figure appears in the lobby.",
      "A quiet twist reveals that the strange events are not finished."
    ]
  },
  comedy: {
    hooks: [
      "This noob had one job. It went terribly.",
      "The easiest Roblox challenge somehow became a disaster.",
      "Everyone said this was impossible. Our hero misunderstood the assignment."
    ],
    beats: [
      "A simple plan goes wrong in an unexpectedly silly way.",
      "The hero tries a bigger solution and makes the situation even funnier.",
      "A friend offers advice that creates a brand-new problem.",
      "The hero accidentally discovers a ridiculous shortcut."
    ],
    endings: [
      "The noob celebrates, not realizing the challenge has restarted.",
      "The friend takes credit for the whole thing.",
      "The final gag turns the original problem upside down."
    ]
  },
  adventure: {
    hooks: [
      "A mysterious map appeared in the hero's inventory.",
      "Nobody had reached the final island... until today.",
      "One hidden door started the biggest adventure on the server."
    ],
    beats: [
      "The hero discovers a map pointing toward a forgotten location.",
      "A clever obstacle forces the hero to try a different route.",
      "A helpful character shares a clue but leaves out one important detail.",
      "The hero reaches the destination and uncovers a surprising discovery."
    ],
    endings: [
      "The adventure ends with a new map and an even bigger mystery.",
      "The hero finds the treasure, but it belongs to someone unexpected.",
      "A secret passage opens, hinting at the next episode."
    ]
  },
  drama: {
    hooks: [
      "Everyone ignored the new player. Then one person noticed.",
      "The hero thought nobody remembered their promise.",
      "One small choice changed the whole server."
    ],
    beats: [
      "The hero is left out while the other players make plans.",
      "A small act of kindness reveals who can really be trusted.",
      "A misunderstanding creates a difficult choice for the hero.",
      "The characters finally hear each other and understand what happened."
    ],
    endings: [
      "The hero discovers that the quietest friend cared all along.",
      "The group makes things right and welcomes the new player.",
      "A final message hints that the friendship will be tested again."
    ]
  }
};

const visualStyles = {
  cinematic: "cinematic Roblox 3D, polished materials, dramatic camera movement",
  bright: "bright colorful Roblox game world, playful animation, expressive characters",
  dramatic: "dramatic Roblox 3D lighting, strong shadows, cinematic close-ups",
  classic: "classic blocky Roblox avatar style, simple iconic shapes, lively movement"
};

function pick(items, seed) {
  return items[Math.abs(seed) % items.length];
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function hashText(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return hash;
}

function buildStory(topic, genre, duration, visual, includeVoice) {
  const blueprint = storyBlueprints[genre] || storyBlueprints.mystery;
  const seed = hashText(topic + genre);
  const total = Number(duration);
  const count = total <= 15 ? 3 : total <= 30 ? 4 : total <= 45 ? 5 : 6;
  const style = visualStyles[visual] || visualStyles.cinematic;

  const hook = pick(blueprint.hooks, seed);
  const ending = pick(blueprint.endings, seed + 7);

  const beats = [
    { title: "THE HOOK", action: hook },
    ...Array.from({ length: count - 2 }, (_, i) => ({
      title: ["THE FIRST CLUE", "THINGS GET STRANGE", "THE BIG DECISION", "THE REVEAL"][i % 4],
      action: pick(blueprint.beats, seed + i * 3)
    })),
    { title: "THE TWIST", action: ending }
  ];

  const voiceLines = [
    "I thought this was going to be a normal day...",
    "But then I noticed something nobody else saw.",
    "So I decided to find out what was really happening.",
    "That is when everything started to make sense.",
    "And the biggest surprise was still waiting."
  ];

  return beats.map((beat, index) => {
    const start = Math.round(index * total / count);
    const end = Math.round((index + 1) * total / count);

    const narration = index === 0
      ? hook
      : index === count - 1
        ? ending
        : voiceLines[(index - 1) % voiceLines.length];



const cameraMoves = [
  "fast cinematic push-in toward the main character",
  "smooth tracking shot following the character",
  "dynamic orbit camera around the main action",
  "dramatic close-up followed by a wide reveal",
  "smooth low-angle camera movement"
];

const characterActions = [
  "expressive character reactions, natural head turns and hand gestures",
  "energetic character movement with clear readable body language",
  "characters react to each other with expressive animations",
  "the main character looks around, notices something and reacts",
  "coordinated character movement with smooth animation"
];

const lightingOptions = [
  "soft cinematic lighting with purple and blue highlights",
  "dramatic volumetric lighting and deep atmospheric shadows",
  "bright colorful lighting with polished game materials",
  "warm cinematic lighting with glowing environmental details"
];

const visualEffects = [
  "subtle glowing particles and atmospheric light effects",
  "cinematic motion blur and floating dust particles",
  "soft magical glow and environmental particles",
  "dynamic light flashes and subtle depth effects"
];

const transitions = [
  "smooth cinematic match cut into the next scene",
  "quick camera whip transition",
  "smooth fade through atmospheric light",
  "continuous camera movement connecting both scenes"
];

const visualPrompt = [
  style,
  "vertical 9:16 YouTube Shorts framing",
  "consistent Roblox avatar designs across every scene",
  "clear readable action and polished 3D animation",
  "CAMERA: " + pick(cameraMoves, seed + index),
  "CHARACTER ANIMATION: " + pick(characterActions, seed + index + 2),
  "LIGHTING: " + pick(lightingOptions, seed + index + 4),
  "VISUAL EFFECTS: " + pick(visualEffects, seed + index + 6),
  "TRANSITION: " + pick(transitions, seed + index + 8),
  index === 0
    ? "instant visual hook in the first second"
    : "maintain visual continuity with the previous scene",
  "no logos, no subtitles, no UI text",
  "Scene: " + beat.action,
  "Story topic: " + topic
].join(", ");

    return {
      time: start + "–" + end + "s",
      title: beat.title,
      action: beat.action,
      voice: includeVoice ? narration : "",
      prompt: visualPrompt
    };
  });
}


let currentProjectData = null;
const PROJECTS_KEY = "robloxShortsStudioProjects";

function readProjects() {
  try {
    return JSON.parse(localStorage.getItem(PROJECTS_KEY) || "[]");
  } catch {
    return [];
  }
}

function renderProjects() {
  const list = document.getElementById("projects-list");
  if (!list) return;

  const projects = readProjects();

  if (!projects.length) {
    list.innerHTML = '<div class="projects-empty">Your saved stories will appear here.</div>';
    return;
  }

  list.innerHTML = projects.map(project => `
    <article class="project-card">
      <div class="project-info">
        <span class="project-date">${new Date(project.createdAt).toLocaleDateString()}</span>
        <h3>${escapeHtml(project.topic)}</h3>
        <p>${escapeHtml(project.genre)} · ${project.duration} seconds</p>
      </div>
      <div class="project-actions">
        <button class="copy-btn" data-open-project="${project.id}">Open ↗</button>
        <button class="copy-btn" data-delete-project="${project.id}">Delete</button>
      </div>
    </article>
  `).join("");
}

function saveCurrentProject() {
  if (!currentProjectData) return;

  const projects = readProjects();

  projects.unshift({
    ...currentProjectData,
    id: String(Date.now()),
    createdAt: new Date().toISOString()
  });

  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects.slice(0, 50)));
    renderProjects();
    document.getElementById("save-project").textContent = "Saved ✓";
  } catch {
    document.getElementById("save-project").textContent = "Storage full";
  }
}

const projectsList = document.getElementById("projects-list");

projectsList.addEventListener("click", event => {
  const openButton = event.target.closest("[data-open-project]");
  const deleteButton = event.target.closest("[data-delete-project]");

  if (openButton) {
    const project = readProjects().find(
      item => item.id === openButton.dataset.openProject
    );

    if (!project) return;

    topicInput.value = project.topic;
    document.getElementById("genre").value = project.genre;
    document.getElementById("duration").value = project.duration;
    document.getElementById("visual").value = project.visual;
    document.getElementById("voiceover").checked = project.includeVoice;

    renderStory();
    document.getElementById("output").scrollIntoView({ behavior: "smooth" });
  }

  if (deleteButton) {
    const remaining = readProjects().filter(
      item => item.id !== deleteButton.dataset.deleteProject
    );

    localStorage.setItem(PROJECTS_KEY, JSON.stringify(remaining));
    renderProjects();
  }
});

renderProjects();

function renderStory() {
  const topic = topicInput.value.trim();

  if (!topic) {
    topicInput.focus();
    return;
  }

  const genre = document.getElementById("genre").value;
  const duration = document.getElementById("duration").value;
  const visual = document.getElementById("visual").value;
  const includeVoice = document.getElementById("voiceover").checked;

  const scenes = buildStory(
    topic,
    genre,
    duration,
    visual,
    includeVoice
  );
currentProjectData = {
  topic,
  genre,
  duration,
  visual,
  includeVoice
};

  const title = topic.length > 58
    ? topic.slice(0, 55) + "..."
    : topic;

  const safeTitle = escapeHtml(title);

  results.innerHTML = `
    <div class="result-top">
  <h3>${safeTitle}</h3>
  <div>
    <button class="copy-btn" id="save-project" type="button">
      Save project ☆
    </button>
    <button class="copy-btn" id="copy-all" type="button">
      Copy all ↗
    </button>
  </div>
</div>

    ${scenes.map((scene, index) => `
      <article class="scene">
        <div class="scene-head">
          <span>SCENE ${String(index + 1).padStart(2, "0")} · ${scene.time}</span>
          <span>${scene.title}</span>
        </div>

        <h4>${escapeHtml(scene.action)}</h4>

        ${scene.voice
          ? `<p><strong>VOICEOVER:</strong> ${escapeHtml(scene.voice)}</p>`
          : ""}

        <p><strong>VISUAL PROMPT:</strong></p>
        <code>${escapeHtml(scene.prompt)}</code>
      </article>
    `).join("")}

    <div class="meta-block">
      <label>YOUTUBE SHORTS TITLE</label>
      <p>${safeTitle} 😱 #roblox #shorts</p>
    </div>

    <div class="meta-block">
      <label>DESCRIPTION</label>
      <p>A Roblox story with a surprising twist. Watch until the end and tell us what you would do! #Roblox #RobloxShorts #Gaming</p>
    </div>

    <div class="meta-block">
      <label>HOOK TIP</label>
      <p>Show the most mysterious visual immediately. Avoid a long intro, keep each scene moving, and make the final moment invite viewers to comment.</p>
    </div>

    <p class="fine-print">
      Starter story engine · AI connection is the next development step.
    </p>
  `;

  emptyState.classList.add("hidden");
  results.classList.remove("hidden");

  document.getElementById("copy-all").addEventListener("click", async () => {
    const text = [
      title,
      "",
      ...scenes.flatMap((scene, index) => [
        "SCENE " + (index + 1) + " (" + scene.time + ") — " + scene.title,
        scene.action,
        scene.voice ? "VOICEOVER: " + scene.voice : "",
        "VISUAL PROMPT: " + scene.prompt,
        ""
      ]),
      "#Roblox #RobloxShorts #Gaming"
    ].filter(Boolean).join("\n");

    const button = document.getElementById("copy-all");

    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied ✓";
    } catch {
      button.textContent = "Copy unavailable";
    }
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  renderStory();
});

const hooksButton = document.getElementById("generate-hooks");
const hooksResult = document.getElementById("hooks-result");

const hookTemplates = [
  topic => `Nobody believed me when I discovered this about ${topic}...`,
  topic => `I thought ${topic} was completely normal... until THIS happened.`,
  topic => `What happens if you try something nobody dares to do in ${topic}?`,
  topic => `Everyone ignored the biggest secret in ${topic}. I found it.`,
  topic => `This one discovery changed everything about ${topic}...`
];

hooksButton.addEventListener("click", () => {
  const topic = topicInput.value.trim();

  if (!topic) {
    topicInput.focus();
    return;
  }

  const hooks = hookTemplates.map(template => template(topic));

  hooksResult.innerHTML = `
    <div style="margin-top:18px">
      ${hooks.map((hook, index) => `
        <div class="scene">
          <div class="scene-head">
            <span>HOOK ${String(index + 1).padStart(2, "0")}</span>
            <button class="copy-btn" type="button"
              data-hook-index="${index}">Copy ↗</button>
          </div>
          <h4>${escapeHtml(hook)}</h4>
        </div>
      `).join("")}
    </div>
  `;

  hooksResult.querySelectorAll("[data-hook-index]").forEach(button => {
    button.addEventListener("click", async () => {
      const hook = hooks[Number(button.dataset.hookIndex)];

      try {
        await navigator.clipboard.writeText(hook);
        button.textContent = "Copied ✓";
      } catch {
        button.textContent = "Copy unavailable";
      }
    });
  });
});
