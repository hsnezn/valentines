(() => {
  const v = window.Valentine;
  if (!v) return;
  if (!v.requireUnlocked()) return;

  const questions = [
    {
      q: "What do you want more right now?",
      choices: [
        { label: "A warm hug", next: 1 },
        { label: "A sweet message", next: 1 },
        { label: "A calm day", next: 1 },
      ],
    },
    {
      q: "Pick a vibe for us:",
      choices: [
        { label: "Cute & soft", next: 2 },
        { label: "Fun & chaotic", next: 2 },
        { label: "Quiet & deep", next: 2 },
      ],
    },
    {
      q: "Choose a small promise:",
      choices: [
        { label: "I’ll be consistent", next: "end" },
        { label: "I’ll be gentle", next: "end" },
        { label: "I’ll be honest", next: "end" },
      ],
    },
  ];

  let index = 0;
  let picks = [];

  function buildQuizPoemFromPicks(p0, p1, p2) {
    const q1 = [
      [
        "Pinili mo ang yakap, init na bumabalot,",
        "Sa bisig ko’y ligtas, papawiin ang iyong takot.",
      ],
      [
        "Pinili mo ang salita, matamis na himig,",
        "Bawat letra’y bulaklak, sa iyo’y didilig.",
      ],
      [
        "Pinili mo ang payapa, tahimik na mundo,",
        "Poprotektahan ko ito, kahit gumuho ang pa ang mundo.",
      ],
    ];

    const q2 = [
      [
        "Bagay sa iyo ang lambing, parang ulap sa himpapawid,",
        "pananatilihin ko ang yakap na mahigpit ,at sa dilim tayo ay tumatawid.",
      ],
      [
        "Bagay sa atin ang saya, tawanan na walang humpay,",
        "Kahit mundo’y magulo, tayong dalawa’y magkaakbay.",
      ],
      [
        "Bagay sa iyo ang malalalim na salita, sa tahimik mong pagkatao,",
        "ikaw ay kikilalanin ng walang masamang pag nanasa, iibigin at mamahalin na kasing lalim ng mga salita.",
      ],
    ];

    const q3 = [
      [
        "Pangako ko’y katatagan, parang bundok na di matinag,",
        "Laging naririto, sa liwanag man o sa oras na walang sinag.",
      ],
      [
        "Pangako ko’y pag-unawa, parang agos na banayad,",
        "Sa bawat hakbang mo, ako ang iyong alagad.",
      ],
      [
        "Pangako ko’y katotohanan, salamin na malinaw,",
        "Walang itatago, pag-ibig lamang na umaapaw.",
      ],
    ];

    const intro = [
      "Sumagot ang puso mo, tinig ay narinig,",
      "Kaya heto ang puso ko, sa iyo’y pumipintig.",
      "",
    ].join("\n");

    const outro = [
      "",
      "Subukan mong muli, ibang landas ay tahakin,",
      "Ibang wakas man, ikaw pa rin ang mamahalin.",
    ].join("\n");

    return (
      intro +
      q1[p0].join("\n") +
      "\n\n" +
      q2[p1].join("\n") +
      "\n\n" +
      q3[p2].join("\n") +
      outro +
      "\n"
    );
  }

  function render() {
    const item = questions[index];
    v.$("#quiz-progress").textContent = `Question ${index + 1} of ${questions.length}`;
    v.$("#quiz-question").textContent = item.q;
    const wrap = v.$("#quiz-choices");
    wrap.innerHTML = "";
    item.choices.forEach((c, choiceIndex) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice";
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        picks[index] = choiceIndex;
        if (c.next === "end") {
          const p0 = picks[0] ?? 0;
          const p1 = picks[1] ?? 0;
          const p2 = picks[2] ?? 0;
          const labels = [0, 1, 2].map((i) => questions[i]?.choices?.[picks[i]]?.label).filter(Boolean);
          const meta = `Choices: ${labels.join(" • ")}`;
          const poemText = buildQuizPoemFromPicks(p0, p1, p2);
          // Save a special key like "quiz-0-1-2" so poem.js can find the specific audio file
          const specificKey = `quiz-${p0}-${p1}-${p2}`;
          v.setPoemSelection(specificKey, meta, "Sweet Quiz", poemText);
          location.replace("./poem.html");
          return;
        }
        index = c.next;
        render();
      });
      wrap.appendChild(btn);
    });
  }

  function reset() {
    index = 0;
    picks = [];
    render();
  }

  const resetBtn = v.$("#quiz-reset");
  if (resetBtn) resetBtn.addEventListener("click", reset);
  reset();
})();
