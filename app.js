(() => {
  const state = {
    currentIndex: 0,
    visited: new Set([0]),
    moduleQuizAnswers: {},
    simIndex: 0,
    simAnswers: {},
    examAnswers: {},
    examSubmitted: false,
    examPassThreshold: 80,
    examResult: null,
    selectedDiscordChannel: "regulamento",
    captionsEnabled: true,
    voiceMuted: false,
    bgmMuted: false,
    bgmEnabledOnce: false,
    voiceVol: 1.0,
    bgmVol: 0.22,
    isPlaying: false,
    modalMode: "all"
  };

  // DOM References
  const el = {
    sceneBg: document.getElementById("scene-bg"),
    stage: document.getElementById("stage-viewport"),
    hudModLabel: document.getElementById("hud-module-label"),
    hudPctLabel: document.getElementById("hud-percent-label"),
    hudProgFill: document.getElementById("hud-progress-fill"),
    subtitleContainer: document.getElementById("subtitle-container"),
    subtitleText: document.getElementById("subtitle-text"),
    btnPrev: document.getElementById("btn-prev"),
    btnPlayPause: document.getElementById("btn-play-pause"),
    btnReplay: document.getElementById("btn-replay"),
    btnNext: document.getElementById("btn-next"),
    seekBar: document.getElementById("seek-bar"),
    timeCurrent: document.getElementById("time-current"),
    timeTotal: document.getElementById("time-total"),
    btnCC: document.getElementById("btn-cc"),
    btnMuteVoice: document.getElementById("btn-mute-voice"),
    volVoice: document.getElementById("vol-voice"),
    btnMuteBgm: document.getElementById("btn-mute-bgm"),
    volBgm: document.getElementById("vol-bgm"),
    btnModules: document.getElementById("btn-modules"),
    btnRules: document.getElementById("btn-rules"),
    btnAlerts: document.getElementById("btn-alerts"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    drawer: document.getElementById("module-drawer"),
    btnCloseDrawer: document.getElementById("btn-close-drawer"),
    moduleList: document.getElementById("module-list"),
    modal: document.getElementById("rules-modal"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    rulesSearch: document.getElementById("rules-search"),
    btnCloseModal: document.getElementById("btn-close-modal"),
    audioVoice: document.getElementById("audio-voice"),
    audioBgm: document.getElementById("audio-bgm"),
    cinemaFrame: document.getElementById("cinema-frame")
  };

  // Build proportional subtitle cues for a module based on sentence length and real audio duration
  function buildSubtitleCues(mod, actualDuration) {
    if (!mod.narration || !mod.narration.length) return [];
    const totalDur = actualDuration && isFinite(actualDuration) && actualDuration > 0
      ? actualDuration
      : (mod.duration || 30);
    const lengths = mod.narration.map((s) => Math.max(s.length, 12));
    const totalChars = lengths.reduce((a, b) => a + b, 0);
    let cursor = 0;
    return mod.narration.map((text, idx) => {
      const slice = (lengths[idx] / totalChars) * totalDur;
      const cue = { start: cursor, end: cursor + slice, text };
      cursor += slice;
      return cue;
    });
  }

  function formatTime(sec) {
    if (!sec || !isFinite(sec) || sec < 0) return "00:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateAudioVolumes() {
    el.audioVoice.volume = state.voiceMuted ? 0 : state.voiceVol;
    // Duck BGM gently while voiceover is playing
    const duckFactor = state.isPlaying && !state.voiceMuted ? 0.65 : 1.0;
    el.audioBgm.volume = state.bgmMuted ? 0 : Math.min(1, state.bgmVol * duckFactor);
    el.btnMuteVoice.textContent = state.voiceMuted || state.voiceVol === 0 ? "🔇" : "🎙";
    el.btnMuteBgm.textContent = state.bgmMuted || state.bgmVol === 0 ? "🔇" : "🎵";
  }

  function ensureBgmPlaying() {
    if (!state.bgmMuted && el.audioBgm.paused) {
      el.audioBgm.play().catch(() => {});
      state.bgmEnabledOnce = true;
    }
    updateAudioVolumes();
  }

  function loadModuleAudio(mod, autoPlay = false) {
    el.audioVoice.pause();
    state.isPlaying = false;
    el.btnPlayPause.textContent = "▶";
    el.seekBar.value = 0;
    el.timeCurrent.textContent = "00:00";

    if (mod.audio) {
      el.audioVoice.src = mod.audio;
      el.audioVoice.load();
      el.timeTotal.textContent = formatTime(mod.duration);
      el.subtitleText.textContent = mod.narration ? mod.narration[0] : "";
      if (autoPlay) {
        playNarration();
      }
    } else {
      el.audioVoice.removeAttribute("src");
      el.timeTotal.textContent = "00:00";
      el.subtitleText.textContent = "Avaliação interativa — responda às 15 questões e clique em Finalizar Avaliação.";
    }
    updateAudioVolumes();
  }

  function playNarration() {
    const mod = TRAINING_DATA.modules[state.currentIndex];
    if (!mod.audio) {
      ensureBgmPlaying();
      return;
    }
    ensureBgmPlaying();
    el.audioVoice.play().then(() => {
      state.isPlaying = true;
      el.btnPlayPause.textContent = "⏸";
      updateAudioVolumes();
    }).catch(() => {
      state.isPlaying = false;
      el.btnPlayPause.textContent = "▶";
    });
  }

  function pauseNarration() {
    el.audioVoice.pause();
    state.isPlaying = false;
    el.btnPlayPause.textContent = "▶";
    updateAudioVolumes();
  }

  function togglePlayPause() {
    if (state.isPlaying) {
      pauseNarration();
    } else {
      playNarration();
    }
  }

  function updateSubtitles() {
    const mod = TRAINING_DATA.modules[state.currentIndex];
    if (!mod.audio || !mod.narration) return;
    const dur = el.audioVoice.duration || mod.duration;
    const cur = el.audioVoice.currentTime || 0;
    const cues = buildSubtitleCues(mod, dur);
    const active = cues.find((c) => cur >= c.start && cur < c.end) || cues[cues.length - 1];
    if (active) {
      el.subtitleText.textContent = active.text;
    }
    el.timeCurrent.textContent = formatTime(cur);
    el.timeTotal.textContent = formatTime(dur);
    if (dur > 0) {
      el.seekBar.value = (cur / dur) * 100;
    }
  }

  function goToModule(index, autoPlay = false) {
    if (index < 0 || index >= TRAINING_DATA.modules.length) return;
    state.currentIndex = index;
    state.visited.add(index);
    const mod = TRAINING_DATA.modules[index];

    // Update background with smooth transition
    if (el.sceneBg.getAttribute("src") !== mod.scene) {
      el.sceneBg.style.opacity = "0.12";
      setTimeout(() => {
        el.sceneBg.src = mod.scene;
        el.sceneBg.style.opacity = "0.34";
      }, 140);
    }

    // Update HUD progress
    const total = TRAINING_DATA.modules.length;
    const pct = Math.round(((index + 1) / total) * 100);
    el.hudModLabel.textContent = `Módulo ${String(index + 1).padStart(2, "0")} de ${total}`;
    el.hudPctLabel.textContent = `${pct}%`;
    el.hudProgFill.style.width = `${pct}%`;

    el.btnPrev.disabled = index === 0;
    el.btnNext.disabled = index === total - 1;

    renderStage(mod);
    renderModuleDrawer();
    loadModuleAudio(mod, autoPlay);
    el.stage.scrollTop = 0;
  }

  function renderMiniQuiz(mod) {
    if (!mod.quiz) return "";
    const chosen = state.moduleQuizAnswers[mod.id];
    const answered = chosen !== undefined;
    const isCorrect = answered && chosen === mod.quiz.correct;

    return `
      <section class="mini-quiz">
        <div class="mini-quiz-header">Verificação de Conhecimento — ${mod.code}</div>
        <div class="mini-quiz-q">${mod.quiz.question}</div>
        <div class="quiz-options">
          ${mod.quiz.options.map((opt, idx) => {
            let cls = "quiz-opt-btn";
            if (answered) {
              if (idx === mod.quiz.correct) cls += " correct";
              else if (idx === chosen) cls += " wrong";
            }
            return `<button class="${cls}" data-mquiz-mod="${mod.id}" data-mquiz-opt="${idx}">${String.fromCharCode(65 + idx)}) ${opt}</button>`;
          }).join("")}
        </div>
        ${answered ? `
          <div class="quiz-feedback ${isCorrect ? "ok" : "err"}">
            <strong>${isCorrect ? "✓ Resposta Correta:" : "✕ Atenção:"}</strong> ${mod.quiz.explanation}
          </div>
        ` : ""}
      </section>
    `;
  }

  function renderHeader(mod) {
    return `
      <div class="mod-header">
        <div>
          <span class="mod-badge">${mod.code}</span>
          <h2 class="mod-title">${mod.title}</h2>
          <p class="mod-subtitle">${mod.subtitle}</p>
        </div>
      </div>
    `;
  }

  function renderStage(mod) {
    let html = "";

    if (mod.type === "welcome") {
      html = `
        <div class="hero-stage module-enter">
          <span class="mod-badge">TREINAMENTO DE INTEGRAÇÃO • 16 MÓDULOS INTERATIVOS</span>
          <h2 class="hero-title">SEJA BEM-VINDO À INSTITUIÇÃO</h2>
          <div class="hero-quote-box">
            <p><strong>Seja muito bem-vindo à nossa instituição.</strong></p>
            <p>A partir deste momento, você inicia uma nova etapa dentro de uma organização que exige <strong>responsabilidade, comprometimento, disciplina e respeito à hierarquia</strong>.</p>
            <p>Ingressar na corporação significa assumir responsabilidades. Não basta vestir um uniforme ou portar uma identificação. É necessário conhecer as regras, respeitar os procedimentos e compreender que cada atitude representa a instituição.</p>
            <p>Durante este treinamento, você conhecerá as normas internas, os procedimentos operacionais, os limites de atuação, as ferramentas de comunicação e os critérios necessários para construir sua carreira.</p>
            <p><strong>Preste atenção em cada módulo. O desconhecimento das regras não justifica seu descumprimento. Sua trajetória começa agora.</strong></p>
          </div>
          <div class="hero-cta-row">
            <button id="btn-start-welcome" class="btn-primary">▶ Iniciar Narração e Trilha</button>
            <button id="btn-go-next-welcome" class="btn-secondary">Avançar para Módulo 02 →</button>
          </div>
        </div>
      `;
    } else if (mod.type === "hierarchy") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card">
              <h3 class="card-title">✓ Deveres do Integrante</h3>
              <ul class="rule-list">
                ${mod.duties.map((d) => `<li>${d}</li>`).join("")}
              </ul>
            </div>
            <div class="card card-gold">
              <h3 class="card-title">⚖ Limites e Responsabilidade</h3>
              <ul class="rule-list">
                ${mod.limits.map((l) => `<li>${l}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="callout-banner callout-gold">
            DIRETRIZ INSTITUCIONAL: A hierarquia organiza a instituição, mas não autoriza abusos de autoridade.
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "patrol") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card card-danger">
              <h3 class="card-title">⛔ PROIBIDO PATRULHAR SOZINHO</h3>
              <ul class="rule-list">
                <li>Nenhum policial poderá iniciar patrulhamento individualmente ou retirar viatura para assuntos particulares ou ocorrências por iniciativa própria, sem autorização.</li>
                <li>Sem contingente suficiente, permaneça dentro da unidade aguardando formação de equipe ou orientação superior.</li>
              </ul>
            </div>
            <div class="card card-danger">
              <h3 class="card-title">⛔ PROIBIDO ALUNO PATRULHAR COM OUTRO ALUNO</h3>
              <ul class="rule-list">
                <li>Alunos não podem formar patrulhamento exclusivamente com integrantes do mesmo cargo.</li>
                <li>É obrigatória a presença de pelo menos um policial de cargo superior na equipe para acompanhamento, orientação, supervisão e segurança.</li>
              </ul>
            </div>
          </div>

          <div class="grid-2" style="margin-top: 12px;">
            <div class="card card-success">
              <h3 class="card-title">✓ Exemplo Visual — Equipe Correta</h3>
              <div class="team-diagram">
                <span class="officer-chip superior">★ Policial de Cargo Superior</span>
                <span>+</span>
                <span class="officer-chip aluno">● Aluno</span>
                <span class="officer-chip">📡 Central Ativa</span>
              </div>
              <p style="font-size:12.5px; color:#cbd5e1; line-height:1.45;">
                Viatura autorizada, presença obrigatória de superior garantindo supervisão, respeito ao setor e comunicação constante com a central.
              </p>
            </div>
            <div class="card card-danger">
              <h3 class="card-title">✕ Exemplo Visual — Equipe Irregular</h3>
              <div class="team-diagram">
                <span class="officer-chip invalid">✕ Policial Sozinho</span>
                <span>OU</span>
                <span class="officer-chip invalid">✕ Aluno + Aluno (sem superior)</span>
              </div>
              <p style="font-size:12.5px; color:#fecaca; line-height:1.45;">
                Infração direta às normas de patrulhamento. Na ausência de equipe regular, permaneça na unidade aguardando orientação superior.
              </p>
            </div>
          </div>

          <div class="card" style="margin-top: 12px;">
            <h3 class="card-title">📋 Outras Regras Obrigatórias de Patrulhamento</h3>
            <div class="grid-2">
              <ul class="rule-list">
                ${mod.otherRules.slice(0, 4).map((r) => `<li>${r}</li>`).join("")}
              </ul>
              <ul class="rule-list">
                ${mod.otherRules.slice(4).map((r) => `<li>${r}</li>`).join("")}
              </ul>
            </div>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "restricted") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="callout-banner">
            INICIATIVA INDIVIDUAL NÃO SUBSTITUI AUTORIZAÇÃO DO COMANDO.
          </div>
          <div class="grid-2">
            <div class="card card-danger">
              <h3 class="card-title">⛔ Acesso a Favelas</h3>
              <ul class="rule-list">
                ${mod.favelaRules.map((r) => `<li>${r}</li>`).join("")}
              </ul>
            </div>
            <div class="card card-danger">
              <h3 class="card-title">⛔ Utilização de Blindado Mike</h3>
              <ul class="rule-list">
                ${mod.mikeRules.map((r) => `<li>${r}</li>`).join("")}
              </ul>
            </div>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "processing") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="card card-danger" style="margin-bottom: 14px;">
            <h3 class="card-title">⛔ Regra Expressa — Proibição de Acampamento</h3>
            <p style="font-size:13.5px; color:#fee2e2; line-height:1.55;">
              É expressamente proibido permanecer acampado em locais de processamento aguardando a chegada de criminosos, <strong>mesmo que existam denúncias ou informações sobre atividades ilícitas</strong>. Denúncias isoladas nunca autorizam acampamentos ou permanência irregular nesses locais.
            </p>
          </div>
          <div class="grid-2">
            ${mod.exceptions.map((ex) => `
              <div class="card card-gold">
                <h3 class="card-title">⚖ ${ex.title}</h3>
                <p style="font-size:13px; color:#cbd5e1; line-height:1.5;">${ex.desc}</p>
              </div>
            `).join("")}
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "arrest") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="callout-banner callout-gold">
            REGRA OBRIGATÓRIA: O policial somente deverá concluir a prisão após conduzir o indivíduo até o interior da delegacia e realizar a colocação do preso na cela, respeitando os procedimentos do servidor.
          </div>
          <div class="step-flow">
            ${mod.steps.map((s) => `
              <div class="step-box">
                <div class="step-num">${s.num}</div>
                <h4>${s.title}</h4>
                <p>${s.desc}</p>
              </div>
            `).join("")}
          </div>
          <div class="card">
            <ul class="rule-list">
              <li>A abordagem não representa automaticamente uma prisão concluída.</li>
              <li>Comunique a equipe e a central sempre que necessário durante toda a condução.</li>
              <li>Finalize o registro formal da ocorrência no canal <strong>APREENSÕES E PRISÕES</strong>.</li>
            </ul>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "equipment") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card card-gold">
              <h3 class="card-title">🛡 Em Serviço / Patrulhamento</h3>
              ${mod.onDuty.map((e) => `
                <div class="equip-row"><span>${e.item}</span><span class="equip-qty">${e.qty}</span></div>
              `).join("")}
            </div>
            <div class="card">
              <h3 class="card-title">👔 Fora de Serviço / Traje Civil</h3>
              ${mod.offDuty.map((e) => `
                <div class="equip-row"><span>${e.item}</span><span class="equip-qty">${e.qty}</span></div>
              `).join("")}
              <div class="callout-banner callout-gold" style="margin: 10px 0 0; font-size: 12.5px; padding: 10px 12px;">
                <strong>REGRA ESPECIAL:</strong> Somente será permitido portar armamento em traje civil quando o <strong>ponto de serviço estiver devidamente fechado</strong>.
              </div>
            </div>
          </div>

          <div class="card card-danger" style="margin-top: 12px;">
            <h3 class="card-title">⛔ Proibições e Infrações Gravíssimas</h3>
            <div class="grid-2">
              <ul class="rule-list">
                ${mod.prohibitions.slice(0, 4).map((p) => `<li>${p}</li>`).join("")}
              </ul>
              <ul class="rule-list">
                ${mod.prohibitions.slice(4).map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>
            <p style="margin-top:10px; font-size:12.5px; color:#fecaca; line-height:1.45;">
              <strong>ATENÇÃO:</strong> Posse irregular de equipamentos, desvio de materiais e corrupção são <strong>infrações gravíssimas</strong>, sujeitas a sanções previstas no regulamento interno, incluindo <strong>prisão administrativa no contexto do servidor e exoneração</strong>, conforme gravidade e apuração.
            </p>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "uniform") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card card-gold">
              <h3 class="card-title">📌 Canais Obrigatórios no Discord</h3>
              <div class="equip-row"><span><strong>#FARDAMENTO M</strong></span><span class="equip-qty">Padrão Masculino</span></div>
              <div class="equip-row"><span><strong>#FARDAMENTO F</strong></span><span class="equip-qty">Padrão Feminino</span></div>
              <p style="margin-top:10px; font-size:13px; color:#cbd5e1; line-height:1.5;">
                Cada integrante deve utilizar rigorosamente o padrão correspondente. O padrão de apresentação institucional deve ser respeitado <strong>independentemente do cargo ou patente</strong>.
              </p>
            </div>
            <div class="card card-danger">
              <h3 class="card-title">⛔ Condutas Proibidas</h3>
              <ul class="rule-list">
                ${mod.prohibitions.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "discord") {
      const activeCh = mod.channels.find((c) => c.id === state.selectedDiscordChannel) || mod.channels[0];
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="discord-shell">
            <div class="discord-sidebar">
              <div class="discord-cat">Canais Institucionais (12)</div>
              ${mod.channels.map((ch) => `
                <button class="discord-ch-btn ${ch.id === activeCh.id ? "active" : ""}" data-discord-ch="${ch.id}">
                  <span>#</span><span>${ch.name.replace("#", "")}</span>
                </button>
              `).join("")}
            </div>
            <div class="discord-detail">
              <div class="discord-detail-header">
                <div class="discord-detail-name">${activeCh.name}</div>
                <span class="discord-tag">${activeCh.tag}</span>
              </div>
              <p style="font-size:13.5px; color:#e2e8f0; line-height:1.55;">${activeCh.summary}</p>
              <div class="card" style="background: rgba(15,23,42,0.75);">
                <div style="font-size:11px; font-weight:700; color:var(--gold); letter-spacing:0.1em; text-transform:uppercase; margin-bottom:8px;">
                  Procedimento e Finalidade
                </div>
                <ul class="rule-list">
                  ${activeCh.points.map((pt) => `<li>${pt}</li>`).join("")}
                </ul>
              </div>
              <p style="font-size:11.5px; color:var(--text-muted);">
                Clique em qualquer canal à esquerda para visualizar as orientações completas.
              </p>
            </div>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "courses") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card card-gold">
              <h3 class="card-title">📘 Cursos Teóricos</h3>
              <ul class="rule-list">
                ${mod.theoretical.map((t) => `<li>${t}</li>`).join("")}
              </ul>
            </div>
            <div class="card">
              <h3 class="card-title">🎯 Cursos Práticos</h3>
              <ul class="rule-list">
                ${mod.practical.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="callout-banner callout-gold">
            OBRIGATÓRIO: Todos os cursos obrigatórios devem ser concluídos e validados antes da solicitação de promoção, conforme os requisitos do cargo pretendido.
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "promotions") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="card" style="margin-bottom: 12px;">
            <h3 class="card-title">🎖 Requisitos Obrigatórios para Promoção</h3>
            <div class="grid-2">
              <ul class="rule-list">
                ${mod.requirements.slice(0, 4).map((r) => `<li>${r}</li>`).join("")}
              </ul>
              <ul class="rule-list">
                ${mod.requirements.slice(4).map((r) => `<li>${r}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="step-flow">
            ${mod.steps.map((s) => `
              <div class="step-box">
                <div class="step-num">${s.num}</div>
                <h4>${s.title}</h4>
                <p>${s.desc}</p>
              </div>
            `).join("")}
          </div>
          <div class="callout-banner callout-gold">
            ATENÇÃO: Promoção é consequência de mérito e cumprimento integral dos requisitos — não existe promoção automática por tempo de serviço ou quantidade de prisões.
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "conduct") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card card-success">
              <h3 class="card-title">✓ Postura Esperada</h3>
              <ul class="rule-list">
                ${mod.obligations.map((o) => `<li>${o}</li>`).join("")}
              </ul>
            </div>
            <div class="card card-danger">
              <h3 class="card-title">⛔ Condutas Estritamente Proibidas</h3>
              <ul class="rule-list">
                ${mod.prohibitions.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "discipline") {
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="grid-2">
            <div class="card">
              <h3 class="card-title">⚖ Escala de Medidas Disciplinares</h3>
              ${mod.sanctions.map((s) => `
                <div class="equip-row">
                  <span><strong>${s.level}. ${s.name}</strong></span>
                  <span style="font-size:11.5px; color:var(--text-muted); text-align:right;">${s.desc}</span>
                </div>
              `).join("")}
            </div>
            <div class="card card-gold">
              <h3 class="card-title">📌 Critérios de Apuração e Defesa</h3>
              <ul class="rule-list">
                ${mod.principles.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>
          </div>
          ${renderMiniQuiz(mod)}
        </div>
      `;
    } else if (mod.type === "simulations") {
      const sc = mod.scenarios[state.simIndex];
      const chosen = state.simAnswers[sc.id];
      const answered = chosen !== undefined;
      const isOk = answered && chosen === sc.correct;
      const totalDone = Object.keys(state.simAnswers).length;
      const totalCorrect = mod.scenarios.filter((s) => state.simAnswers[s.id] === s.correct).length;

      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="sim-nav-dots">
            ${mod.scenarios.map((s, idx) => {
              let cls = "sim-dot";
              if (idx === state.simIndex) cls += " active";
              if (state.simAnswers[s.id] !== undefined) {
                cls += state.simAnswers[s.id] === s.correct ? " done-ok" : " done-err";
              }
              return `<button class="${cls}" data-sim-jump="${idx}">Situação ${s.id}</button>`;
            }).join("")}
            <span style="margin-left:auto; font-size:12px; color:var(--gold); font-weight:700; align-self:center;">
              Respondidas: ${totalDone}/8 • Acertos: ${totalCorrect}
            </span>
          </div>

          <div class="card card-gold">
            <h3 class="card-title">🎯 ${sc.title}</h3>
            <p style="font-size:14px; color:#f1f5f9; line-height:1.55; margin-bottom:10px;">${sc.context}</p>
            <p style="font-size:13.5px; font-weight:700; color:var(--gold); margin-bottom:12px;">${sc.question}</p>
            <div class="quiz-options">
              ${sc.options.map((opt, idx) => {
                let cls = "quiz-opt-btn";
                if (answered) {
                  if (idx === sc.correct) cls += " correct";
                  else if (idx === chosen) cls += " wrong";
                }
                return `<button class="${cls}" data-sim-id="${sc.id}" data-sim-opt="${idx}">${String.fromCharCode(65 + idx)}) ${opt}</button>`;
              }).join("")}
            </div>
            ${answered ? `
              <div class="quiz-feedback ${isOk ? "ok" : "err"}">
                <strong>${isOk ? "✓ Conduta Correta:" : "✕ Conduta Incorreta:"}</strong> ${sc.explanation}
              </div>
            ` : ""}
            <div style="display:flex; justify-content:space-between; margin-top:14px;">
              <button class="btn-secondary" id="btn-sim-prev" ${state.simIndex === 0 ? "disabled" : ""}>← Situação Anterior</button>
              ${state.simIndex < mod.scenarios.length - 1
                ? `<button class="btn-primary" id="btn-sim-next">Próxima Situação →</button>`
                : `<button class="btn-primary" id="btn-go-exam">Avançar para Avaliação Final →</button>`}
            </div>
          </div>
        </div>
      `;
    } else if (mod.type === "exam") {
      const answeredCount = Object.keys(state.examAnswers).length;
      html = `
        <div class="module-enter">
          ${renderHeader(mod)}
          <div class="exam-config-bar">
            <div>
              <strong>Progresso da Avaliação:</strong> ${answeredCount} / ${mod.questions.length} questões respondidas
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <label for="select-threshold">Nota mínima configurável:</label>
              <select id="select-threshold">
                ${[70, 75, 80, 85, 90, 100].map((v) =>
                  `<option value="${v}" ${state.examPassThreshold === v ? "selected" : ""}>${v}%</option>`
                ).join("")}
              </select>
            </div>
          </div>

          ${state.examSubmitted && state.examResult ? `
            <div class="exam-result-box ${state.examResult.passed ? "passed" : "failed"}">
              <span class="mod-badge">${state.examResult.passed ? "RESULTADO: APROVADO" : "RESULTADO: REPROVADO"}</span>
              <h3 style="font-family:var(--font-display); font-size:28px; color:#fff; margin-top:6px;">
                ${state.examResult.passed ? "Parabéns! Você atingiu a pontuação exigida." : "Pontuação abaixo do mínimo exigido."}
              </h3>
              <div class="exam-stats">
                <div class="stat-pill"><div class="stat-val">${state.examResult.percent}%</div><div class="stat-lbl">Nota Obtida</div></div>
                <div class="stat-pill"><div class="stat-val" style="color:var(--success);">${state.examResult.correct}</div><div class="stat-lbl">Acertos</div></div>
                <div class="stat-pill"><div class="stat-val" style="color:var(--danger);">${state.examResult.wrong}</div><div class="stat-lbl">Erros</div></div>
                <div class="stat-pill"><div class="stat-val">${state.examPassThreshold}%</div><div class="stat-lbl">Mínimo Exigido</div></div>
              </div>
              <p style="font-size:13px; color:#e2e8f0; max-width:740px; margin:0 auto 12px; line-height:1.5;">
                ${state.examResult.passed
                  ? "Nota importante: A aprovação no treinamento inicial de integração não substitui os cursos obrigatórios específicos nem autoriza patrulhamento sem o cumprimento integral dos requisitos exigidos."
                  : "Orientação: Revise atentamente os módulos anteriores (use o menu Módulos ou Regras) e refaça a avaliação até atingir a pontuação mínima exigida."}
              </p>
              <div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
                <button id="btn-retry-exam" class="btn-secondary">↺ Refazer Avaliação</button>
                <button id="btn-open-review" class="btn-secondary">☰ Revisar Módulos</button>
                ${state.examResult.passed ? `<button id="btn-go-closing" class="btn-primary">Ir para Encerramento →</button>` : ""}
              </div>
            </div>
          ` : ""}

          <div style="margin-top:12px;">
            ${mod.questions.map((q) => {
              const chosen = state.examAnswers[q.id];
              return `
                <div class="exam-q-card">
                  <div class="exam-q-topic">Questão ${String(q.id).padStart(2, "0")} • ${q.topic}</div>
                  <div class="mini-quiz-q">${q.question}</div>
                  <div class="quiz-options">
                    ${q.options.map((opt, idx) => {
                      let cls = "quiz-opt-btn";
                      if (!state.examSubmitted && chosen === idx) cls += " selected";
                      if (state.examSubmitted) {
                        if (idx === q.correct) cls += " correct";
                        else if (idx === chosen) cls += " wrong";
                      }
                      return `<button class="${cls}" data-exam-q="${q.id}" data-exam-opt="${idx}" ${state.examSubmitted ? "disabled" : ""}>${String.fromCharCode(65 + idx)}) ${opt}</button>`;
                    }).join("")}
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          ${!state.examSubmitted ? `
            <div style="display:flex; justify-content:flex-end; align-items:center; gap:12px; margin-top:10px;">
              <span id="exam-warning" style="font-size:12px; color:#fca5a5;"></span>
              <button id="btn-submit-exam" class="btn-primary">Finalizar e Corrigir Avaliação</button>
            </div>
          ` : ""}
        </div>
      `;
    } else if (mod.type === "closing") {
      const scoreInfo = state.examResult
        ? `Avaliação Final: ${state.examResult.percent}% (${state.examResult.correct}/15 acertos — ${state.examResult.passed ? "APROVADO" : "REPROVADO"})`
        : "Avaliação Final ainda não concluída (disponível no Módulo 15).";

      html = `
        <div class="hero-stage module-enter">
          <span class="mod-badge">CONCLUSÃO DO TREINAMENTO DE INTEGRAÇÃO</span>
          <h2 class="hero-title">BEM-VINDO À INSTITUIÇÃO</h2>
          <div class="hero-quote-box">
            <p><strong>Você concluiu o treinamento inicial de integração.</strong></p>
            <p>A partir de agora, é sua responsabilidade aplicar o conhecimento adquirido e respeitar integralmente as normas da instituição.</p>
            <p>Lembre-se: uma boa carreira não é construída apenas por patentes, mas por <strong>disciplina, comprometimento, conhecimento e respeito</strong>.</p>
            <p>Não tenha pressa para crescer. Aprenda, pratique, respeite seus superiores e demonstre diariamente que está preparado para assumir novas responsabilidades.</p>
            <p>A instituição precisa de integrantes comprometidos, não apenas de pessoas que desejam ocupar cargos.</p>
            <p><strong>Seja profissional. Seja disciplinado. Honre sua função. Bem-vindo à instituição.</strong></p>
          </div>
          <div class="callout-banner callout-gold" style="margin-top:12px;">
            📊 Status do Integrante: ${state.visited.size}/${TRAINING_DATA.modules.length} módulos acessados • ${scoreInfo}
          </div>
          <div class="hero-cta-row">
            <button id="btn-closing-play" class="btn-primary">▶ Ouvir Mensagem Final</button>
            <button id="btn-closing-exam" class="btn-secondary">Ir para Avaliação Final</button>
            <button id="btn-closing-restart" class="btn-secondary">↺ Reiniciar do Módulo 01</button>
          </div>
        </div>
      `;
    }

    el.stage.innerHTML = html;
    bindStageEvents(mod);
  }

  function bindStageEvents(mod) {
    // Welcome buttons
    const btnStartW = document.getElementById("btn-start-welcome");
    if (btnStartW) btnStartW.addEventListener("click", () => playNarration());
    const btnNextW = document.getElementById("btn-go-next-welcome");
    if (btnNextW) btnNextW.addEventListener("click", () => goToModule(1, true));

    // Closing buttons
    const btnClosingPlay = document.getElementById("btn-closing-play");
    if (btnClosingPlay) btnClosingPlay.addEventListener("click", () => playNarration());
    const btnClosingExam = document.getElementById("btn-closing-exam");
    if (btnClosingExam) btnClosingExam.addEventListener("click", () => goToModule(14, false));
    const btnClosingRestart = document.getElementById("btn-closing-restart");
    if (btnClosingRestart) btnClosingRestart.addEventListener("click", () => goToModule(0, true));

    // Inline module quizzes
    el.stage.querySelectorAll("[data-mquiz-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modId = Number(btn.dataset.mquizMod);
        const optIdx = Number(btn.dataset.mquizOpt);
        state.moduleQuizAnswers[modId] = optIdx;
        renderStage(mod);
      });
    });

    // Discord channel buttons
    el.stage.querySelectorAll("[data-discord-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDiscordChannel = btn.dataset.discordCh;
        renderStage(mod);
      });
    });

    // Simulations
    el.stage.querySelectorAll("[data-sim-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.simIndex = Number(btn.dataset.simJump);
        renderStage(mod);
      });
    });
    el.stage.querySelectorAll("[data-sim-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.simAnswers[Number(btn.dataset.simId)] = Number(btn.dataset.simOpt);
        renderStage(mod);
      });
    });
    const btnSimPrev = document.getElementById("btn-sim-prev");
    if (btnSimPrev) btnSimPrev.addEventListener("click", () => { state.simIndex = Math.max(0, state.simIndex - 1); renderStage(mod); });
    const btnSimNext = document.getElementById("btn-sim-next");
    if (btnSimNext) btnSimNext.addEventListener("click", () => { state.simIndex = Math.min(mod.scenarios.length - 1, state.simIndex + 1); renderStage(mod); });
    const btnGoExam = document.getElementById("btn-go-exam");
    if (btnGoExam) btnGoExam.addEventListener("click", () => goToModule(14, false));

    // Final Exam
    const selThr = document.getElementById("select-threshold");
    if (selThr) {
      selThr.addEventListener("change", (e) => {
        state.examPassThreshold = Number(e.target.value);
        if (state.examSubmitted && state.examResult) {
          state.examResult.passed = state.examResult.percent >= state.examPassThreshold;
          renderStage(mod);
        }
      });
    }
    el.stage.querySelectorAll("[data-exam-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.examAnswers[Number(btn.dataset.examQ)] = Number(btn.dataset.examOpt);
        renderStage(mod);
      });
    });
    const btnSubmitExam = document.getElementById("btn-submit-exam");
    if (btnSubmitExam) {
      btnSubmitExam.addEventListener("click", () => {
        const total = mod.questions.length;
        const answered = Object.keys(state.examAnswers).length;
        if (answered < total) {
          const warn = document.getElementById("exam-warning");
          if (warn) warn.textContent = `Responda todas as ${total} questões antes de finalizar (faltam ${total - answered}).`;
          return;
        }
        let correct = 0;
        mod.questions.forEach((q) => {
          if (state.examAnswers[q.id] === q.correct) correct++;
        });
        const percent = Math.round((correct / total) * 100);
        state.examResult = {
          correct,
          wrong: total - correct,
          percent,
          passed: percent >= state.examPassThreshold
        };
        state.examSubmitted = true;
        renderStage(mod);
        el.stage.scrollTop = 0;
      });
    }
    const btnRetryExam = document.getElementById("btn-retry-exam");
    if (btnRetryExam) {
      btnRetryExam.addEventListener("click", () => {
        state.examAnswers = {};
        state.examSubmitted = false;
        state.examResult = null;
        renderStage(mod);
      });
    }
    const btnOpenReview = document.getElementById("btn-open-review");
    if (btnOpenReview) btnOpenReview.addEventListener("click", () => openDrawer());
    const btnGoClosing = document.getElementById("btn-go-closing");
    if (btnGoClosing) btnGoClosing.addEventListener("click", () => goToModule(15, true));
  }

  function renderModuleDrawer() {
    el.moduleList.innerHTML = TRAINING_DATA.modules.map((m, idx) => {
      const isCurrent = idx === state.currentIndex;
      const isVisited = state.visited.has(idx);
      return `
        <button class="drawer-item ${isCurrent ? "active" : ""}" data-jump-mod="${idx}">
          <span><strong>${m.code}</strong> — ${m.title.replace(/^.+?—\s*/, "")}</span>
          <span class="drawer-status">${isVisited ? "✓" : ""}</span>
        </button>
      `;
    }).join("");

    el.moduleList.querySelectorAll("[data-jump-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawer();
        goToModule(Number(btn.dataset.jumpMod), false);
      });
    });
  }

  function openDrawer() {
    el.drawer.classList.remove("hidden");
    el.drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    el.drawer.classList.add("hidden");
    el.drawer.setAttribute("aria-hidden", "true");
  }

  function renderModalRules(filterText = "") {
    const q = filterText.trim().toLowerCase();
    const list = TRAINING_DATA.quickRules.filter((r) => {
      if (state.modalMode === "prohibited" && !r.prohibited) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });

    el.modalBody.innerHTML = list.length
      ? list.map((r) => `
        <div class="card ${r.prohibited ? "card-danger" : "card-gold"}">
          <div style="font-size:10.5px; font-weight:700; letter-spacing:0.12em; text-transform:uppercase; color:${r.prohibited ? "#fca5a5" : "var(--gold)"}; margin-bottom:4px;">
            ${r.prohibited ? "⚠ CONDUTA PROIBIDA • " : "📌 NORMA OBRIGATÓRIA • "}${r.category}
          </div>
          <h3 class="card-title" style="margin-bottom:4px;">${r.title}</h3>
          <p style="font-size:13px; color:#e2e8f0; line-height:1.5;">${r.desc}</p>
        </div>
      `).join("")
      : `<p style="color:var(--text-muted); text-align:center; padding:20px;">Nenhuma regra encontrada para "${filterText}".</p>`;
  }

  function openModal(mode) {
    state.modalMode = mode;
    el.modalTitle.textContent = mode === "prohibited"
      ? "Alertas de Condutas Proibidas"
      : "Consulta Rápida — Normas e Procedimentos";
    el.rulesSearch.value = "";
    renderModalRules("");
    el.modal.classList.remove("hidden");
    el.modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    el.modal.classList.add("hidden");
    el.modal.setAttribute("aria-hidden", "true");
  }

  // Global Player & HUD Listeners
  el.btnPlayPause.addEventListener("click", togglePlayPause);
  el.btnPrev.addEventListener("click", () => goToModule(state.currentIndex - 1, false));
  el.btnNext.addEventListener("click", () => goToModule(state.currentIndex + 1, false));
  el.btnReplay.addEventListener("click", () => {
    if (el.audioVoice.src) {
      el.audioVoice.currentTime = 0;
      playNarration();
    }
  });

  el.seekBar.addEventListener("input", () => {
    const mod = TRAINING_DATA.modules[state.currentIndex];
    const dur = el.audioVoice.duration || mod.duration;
    if (dur > 0 && el.audioVoice.src) {
      el.audioVoice.currentTime = (Number(el.seekBar.value) / 100) * dur;
      updateSubtitles();
    }
  });

  el.audioVoice.addEventListener("timeupdate", updateSubtitles);
  el.audioVoice.addEventListener("ended", () => {
    state.isPlaying = false;
    el.btnPlayPause.textContent = "▶";
    updateAudioVolumes();
  });

  el.btnCC.addEventListener("click", () => {
    state.captionsEnabled = !state.captionsEnabled;
    el.btnCC.classList.toggle("active", state.captionsEnabled);
    el.subtitleContainer.classList.toggle("hidden-cc", !state.captionsEnabled);
  });

  el.btnMuteVoice.addEventListener("click", () => {
    state.voiceMuted = !state.voiceMuted;
    updateAudioVolumes();
  });

  el.volVoice.addEventListener("input", (e) => {
    state.voiceVol = Number(e.target.value);
    state.voiceMuted = state.voiceVol === 0;
    updateAudioVolumes();
  });

  el.btnMuteBgm.addEventListener("click", () => {
    state.bgmMuted = !state.bgmMuted;
    if (!state.bgmMuted) {
      el.audioBgm.play().catch(() => {});
    } else {
      el.audioBgm.pause();
    }
    updateAudioVolumes();
  });

  el.volBgm.addEventListener("input", (e) => {
    state.bgmVol = Number(e.target.value);
    state.bgmMuted = state.bgmVol === 0;
    if (!state.bgmMuted && el.audioBgm.paused) {
      el.audioBgm.play().catch(() => {});
    }
    updateAudioVolumes();
  });

  el.btnModules.addEventListener("click", openDrawer);
  el.btnCloseDrawer.addEventListener("click", closeDrawer);
  el.btnRules.addEventListener("click", () => openModal("all"));
  el.btnAlerts.addEventListener("click", () => openModal("prohibited"));
  el.btnCloseModal.addEventListener("click", closeModal);
  el.rulesSearch.addEventListener("input", (e) => renderModalRules(e.target.value));

  el.modal.addEventListener("click", (e) => {
    if (e.target === el.modal) closeModal();
  });

  el.btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      el.cinemaFrame.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if (e.code === "Space") {
      e.preventDefault();
      togglePlayPause();
    } else if (e.code === "ArrowRight") {
      goToModule(state.currentIndex + 1, false);
    } else if (e.code === "ArrowLeft") {
      goToModule(state.currentIndex - 1, false);
    } else if (e.code === "Escape") {
      closeDrawer();
      closeModal();
    }
  });

  // Initialize
  updateAudioVolumes();
  goToModule(0, false);
})();
