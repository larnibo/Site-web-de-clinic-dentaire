/**
 * Clinique Dentaire Sourire - Chatbot Widget
 * 
 * Features:
 * - Floating bubble with unread badge & toggle open/close
 * - Welcome message with 4 quick-reply buttons
 * - Persistent message history in sessionStorage across page navigation
 * - Typing indicator with bouncing dots
 * - Multilingual UI (updates on language switch)
 * - Automatic structured appointment detection & submission to /appointment
 * - "Talk to a human" card with Phone & WhatsApp buttons
 * - Full-screen responsive mode on mobile
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'cds_chat_history_v1';
  let chatHistory = [];
  let isWaitingForResponse = false;

  // -------------------------------------------------------------------------
  // 1. Inject Chatbot HTML Structure into Page
  // -------------------------------------------------------------------------
  function renderChatWidget() {
    if (document.getElementById('chatWidget')) return;

    const widget = document.createElement('div');
    widget.id = 'chatWidget';
    widget.className = 'chat-widget';

    widget.innerHTML = `
      <!-- Floating Bubble Button -->
      <button id="chatBubbleBtn" class="chat-bubble-btn" aria-label="Ouvrir la discussion" title="Discuter avec l'assistant" aria-expanded="false">
        <span class="chat-bubble-badge" id="chatBubbleBadge"></span>
        <svg id="chatIconOpen" viewBox="0 0 24 24">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/>
          <circle cx="8" cy="10" r="1.5"/>
          <circle cx="12" cy="10" r="1.5"/>
          <circle cx="16" cy="10" r="1.5"/>
        </svg>
      </button>

      <!-- Chat Window -->
      <div id="chatWindow" class="chat-window" role="dialog" aria-modal="true" aria-labelledby="chatHeaderTitle">
        <!-- Header -->
        <div class="chat-header">
          <div class="chat-header__info">
            <div class="chat-header__avatar">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
              <span class="chat-online-dot"></span>
            </div>
            <div>
              <div id="chatHeaderTitle" class="chat-header__title" data-i18n="chat.header_title">Clinique Sourire - Assistant</div>
              <div class="chat-header__status">
                <span data-i18n="chat.status_online">En ligne</span>
              </div>
            </div>
          </div>
          <div class="chat-header__actions">
            <button id="chatResetBtn" type="button" class="chat-close-btn" aria-label="Nouvelle conversation" title="Nouvelle conversation">
              <svg viewBox="0 0 24 24"><path d="M17.65 6.35A7.958 7.958 0 0 0 12 4C7.58 4 4 7.58 4 12s3.58 8 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
            </button>
            <button id="chatCloseBtn" type="button" class="chat-close-btn" aria-label="Fermer" title="Fermer">
              <svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          </div>
        </div>

        <!-- Chat Messages Body -->
        <div id="chatBody" class="chat-body">
          <!-- Messages will be rendered here dynamically -->
        </div>

        <!-- Typing Indicator -->
        <div id="chatTyping" class="chat-typing">
          <span></span><span></span><span></span>
        </div>

        <!-- Footer / Input Form -->
        <div class="chat-footer">
          <form id="chatForm" class="chat-input-form">
            <input 
              type="text" 
              id="chatInput" 
              class="chat-input" 
              placeholder="Écrivez votre message..." 
              data-i18n-placeholder="chat.placeholder"
              maxlength="500" 
              autocomplete="off"
            />
            <button type="submit" id="chatSendBtn" class="chat-send-btn" aria-label="Envoyer">
              <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </form>
          <div class="chat-disclaimer" data-i18n="chat.disclaimer">
            Informations générales uniquement, ne remplace pas un avis médical.
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(widget);
    translateChatWidgetUI(window.getAppLanguage ? window.getAppLanguage() : 'fr');
  }

  function translateChatWidgetUI(lang) {
    const widget = document.getElementById('chatWidget');
    if (!widget) return;

    if (window.applyTranslationsTo) {
      window.applyTranslationsTo(widget, lang);
    }

    if (window.getTranslation) {
      const bubbleBtn = document.getElementById('chatBubbleBtn');
      const closeBtn = document.getElementById('chatCloseBtn');
      const resetBtn = document.getElementById('chatResetBtn');
      const sendBtn = document.getElementById('chatSendBtn');

      if (bubbleBtn) {
        const bubbleLabel = window.getTranslation('chat.bubble_title', lang);
        bubbleBtn.setAttribute('aria-label', bubbleLabel);
        bubbleBtn.setAttribute('title', bubbleLabel);
      }
      if (closeBtn) {
        const closeLabel = window.getTranslation('chat.close', lang);
        closeBtn.setAttribute('aria-label', closeLabel);
        closeBtn.setAttribute('title', closeLabel);
      }
      if (resetBtn) {
        const resetLabel = window.getTranslation('chat.reset', lang);
        resetBtn.setAttribute('aria-label', resetLabel);
        resetBtn.setAttribute('title', resetLabel);
      }
      if (sendBtn) {
        sendBtn.setAttribute('aria-label', window.getTranslation('chat.send', lang));
      }
    }
  }

  // -------------------------------------------------------------------------
  // 2. Storage & Session Management
  // -------------------------------------------------------------------------
  function loadHistory() {
    try {
      const data = sessionStorage.getItem(STORAGE_KEY);
      if (data) {
        chatHistory = JSON.parse(data);
      }
    } catch (e) {
      chatHistory = [];
    }

    // If empty history, add initial welcome message
    if (!chatHistory || chatHistory.length === 0) {
      const currentLang = window.getAppLanguage ? window.getAppLanguage() : 'fr';
      const welcomeText = window.getTranslation ? window.getTranslation('chat.welcome_msg', currentLang) : "Bonjour ! 😊 Comment puis-je vous aider ?";
      chatHistory = [
        {
          sender: 'bot',
          text: welcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          showQuickReplies: true
        }
      ];
      saveHistory();
    }
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(chatHistory));
    } catch (e) {
      console.warn('Could not save chat history to sessionStorage', e);
    }
  }

  // -------------------------------------------------------------------------
  // 3. Render Messages in DOM
  // -------------------------------------------------------------------------
  function renderMessages() {
    const chatBody = document.getElementById('chatBody');
    if (!chatBody) return;

    chatBody.innerHTML = '';
    const currentLang = window.getAppLanguage ? window.getAppLanguage() : 'fr';

    chatHistory.forEach((msg, index) => {
      const msgEl = document.createElement('div');
      msgEl.className = `chat-msg chat-msg--${msg.sender}`;

      const bubbleEl = document.createElement('div');
      bubbleEl.className = 'chat-msg__bubble';

      // Parse simple markdown-like formatting (bolding, newlines) safely
      bubbleEl.innerHTML = formatMessageText(msg.text);

      const timeEl = document.createElement('div');
      timeEl.className = 'chat-msg__time';
      timeEl.textContent = msg.timestamp || '';

      msgEl.appendChild(bubbleEl);
      msgEl.appendChild(timeEl);

      // If this message has a human-handoff card
      if (msg.showHumanCard) {
        msgEl.appendChild(createHumanCard(currentLang));
      }

      // If this message has a booking confirmed card
      if (msg.bookingConfirmed) {
        msgEl.appendChild(createBookingCard(currentLang, msg.bookingDetails, msg.bookingFailed));
      }

      // If this is the welcome message or explicitly has quick replies (only show on last message if it's bot)
      if (msg.showQuickReplies && index === chatHistory.length - 1) {
        msgEl.appendChild(createQuickReplies(currentLang));
      }

      chatBody.appendChild(msgEl);
    });

    scrollToBottom();
  }

  function formatMessageText(text) {
    if (!text) return '';
    // Escape HTML first for XSS prevention
    const escaped = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

    // Convert **bold** to <strong>
    const withBold = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Convert newlines to <br>
    return withBold.replace(/\n/g, '<br>');
  }

  function scrollToBottom() {
    const chatBody = document.getElementById('chatBody');
    if (chatBody) {
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  }

  // -------------------------------------------------------------------------
  // 4. Quick Replies
  // -------------------------------------------------------------------------
  function createQuickReplies(lang) {
    const container = document.createElement('div');
    container.className = 'chat-quick-replies';

    const replies = [
      { key: 'chat.qr_appointment', text: 'Prendre rendez-vous', action: 'appointment' },
      { key: 'chat.qr_services', text: 'Nos soins & tarifs', action: 'services' },
      { key: 'chat.qr_hours', text: 'Horaires & adresse', action: 'hours' },
      { key: 'chat.qr_human' , text: 'Parler avec un Humain', action: 'huamn'}
    ];

    replies.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-qr-btn';
      const label = window.getTranslation ? window.getTranslation(item.key, lang) : item.text;
      btn.textContent = label;

      btn.addEventListener('click', function () {
        handleQuickReply(item.action, label);
      });

      container.appendChild(btn);
    });

    return container;
  }

  function handleQuickReply(action, label) {
    if (isWaitingForResponse) return;

    if (action === 'human') {
      // Trigger human handoff
      addUserMessage(label);
      showHumanHandoff();
    } else {
      // Send as user prompt to assistant
      sendUserMessage(label);
    }
  }

  // -------------------------------------------------------------------------
  // 5. Human Handoff Card
  // -------------------------------------------------------------------------
  function showHumanHandoff() {
    const currentLang = window.getAppLanguage ? window.getAppLanguage() : 'fr';
    const text = window.getTranslation
      ? window.getTranslation('chat.human_contact_text', currentLang)
      : 'Vous souhaitez échanger directement avec notre secrétariat médical ? Nous sommes à votre écoute :';

    chatHistory.push({
      sender: 'bot',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      showHumanCard: true
    });
    saveHistory();
    renderMessages();
  }

  function createHumanCard(lang) {
    const card = document.createElement('div');
    card.className = 'chat-card chat-card--human';

    const callLabel = window.getTranslation ? window.getTranslation('chat.call_clinic', lang) : '📞 Appeler le +216 71 860 000';
    const waLabel = window.getTranslation ? window.getTranslation('chat.whatsapp_clinic', lang) : '💬 WhatsApp (+216 98 123 456)';

    const waText = lang === 'ar'
      ? 'مرحباً، أود الاستفسار عن خدمات العيادة'
      : (lang === 'en' ? 'Hello, I would like some information' : 'Bonjour, je souhaite un renseignement');

    const actions = document.createElement('div');
    actions.className = 'chat-card__actions';

    const phoneLink = document.createElement('a');
    phoneLink.href = 'tel:+21671860000';
    phoneLink.className = 'chat-card__btn chat-card__btn--phone';
    phoneLink.textContent = callLabel;

    const waLink = document.createElement('a');
    waLink.href = `https://wa.me/21698123456?text=${encodeURIComponent(waText)}`;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.className = 'chat-card__btn chat-card__btn--whatsapp';
    waLink.textContent = waLabel;

    actions.appendChild(phoneLink);
    actions.appendChild(waLink);
    card.appendChild(actions);
    return card;
  }

  function createBookingCard(lang, details, bookingFailed) {
    const card = document.createElement('div');
    card.className = 'chat-card';

    const confirmationText = window.getTranslation
      ? window.getTranslation(bookingFailed ? 'chat.booking_failed' : 'chat.booking_confirmed', lang)
      : (bookingFailed
        ? '⚠️ Nous n\'avons pas pu enregistrer automatiquement le rendez-vous. Veuillez nous appeler au +216 71 860 000.'
        : '✅ Votre demande de rendez-vous a été transmise !');

    const statusDiv = document.createElement('div');
    statusDiv.textContent = confirmationText;
    card.appendChild(statusDiv);

    if (details) {
      const detailsWrap = document.createElement('div');
      detailsWrap.style.marginTop = '6px';
      detailsWrap.style.fontSize = '0.82rem';
      detailsWrap.style.color = 'var(--color-navy-light)';

      const fields = [
        { key: 'chat.label_name', fallback: 'Nom :', val: details.fullName },
        { key: 'chat.label_phone', fallback: 'Tél :', val: details.phone },
        { key: 'chat.label_date', fallback: 'Date :', val: details.dateTime },
        { key: 'chat.label_service', fallback: 'Soin :', val: details.service }
      ];

      fields.forEach(f => {
        if (!f.val) return;
        const row = document.createElement('div');
        const label = window.getTranslation ? window.getTranslation(f.key, lang) : f.fallback;
        const strong = document.createElement('strong');
        strong.textContent = label + ' ';
        row.appendChild(strong);
        row.appendChild(document.createTextNode(String(f.val)));
        detailsWrap.appendChild(row);
      });

      card.appendChild(detailsWrap);
    }

    return card;
  }

  // -------------------------------------------------------------------------
  // 6. User Message Submission & Server Communication
  // -------------------------------------------------------------------------
  function addUserMessage(text) {
    chatHistory.push({
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    saveHistory();
    renderMessages();
  }

  async function sendUserMessage(rawText) {
    const text = rawText.trim();
    if (!text || isWaitingForResponse) return;

    addUserMessage(text);

    // Clear input
    const input = document.getElementById('chatInput');
    if (input) input.value = '';

    // Show typing indicator
    setTyping(true);

    try {
      // Build conversation history payload for the Netlify function
      // Format: { role: 'user' | 'assistant', text: '...' }
      const messagesPayload = chatHistory
        .filter(m => m.text && !m.showHumanCard)
        .slice(-10) // Keep last 10 turns
        .map(m => ({
          role: m.sender === 'bot' ? 'assistant' : 'user',
          text: m.text
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: messagesPayload,
          language: window.getAppLanguage ? window.getAppLanguage() : 'fr'
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok && !data.reply) {
        throw new Error(data.error || 'Server error');
      }

      const botReply = data.reply || '';

      // Check if the bot produced an appointment JSON block
      const extracted = parseAppointmentJson(botReply);

      // Clean the reply if JSON was present
      const cleanReply = extracted.cleanText;

      const botMsgObj = {
        sender: 'bot',
        text: cleanReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showQuickReplies: false
      };

      // If appointment was detected, automatically trigger appointment submission to backend!
      if (extracted.bookingData) {
        botMsgObj.bookingConfirmed = true;
        botMsgObj.bookingDetails = extracted.bookingData;
        const savedOk = await sendBookingToBackend(extracted.bookingData);
        botMsgObj.bookingFailed = !savedOk;
      }

      chatHistory.push(botMsgObj);
      saveHistory();
      renderMessages();

    } catch (err) {
      console.error('Chat error:', err);
      const currentLang = window.getAppLanguage ? window.getAppLanguage() : 'fr';
      const errorText = window.getTranslation
        ? window.getTranslation('chat.error_msg', currentLang)
        : 'Désolé, une petite erreur est survenue. Veuillez nous joindre au +216 71 860 000.';

      chatHistory.push({
        sender: 'bot',
        text: errorText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showHumanCard: true
      });
      saveHistory();
      renderMessages();
    } finally {
      setTyping(false);
    }
  }

  // -------------------------------------------------------------------------
  // 7. Structured Appointment JSON Parser (Brace-balanced for reliability)
  // -------------------------------------------------------------------------
  function parseAppointmentJson(text) {
    if (!text) return { cleanText: text, bookingData: null };

    const markerIndex = text.indexOf('"appointment_booking"');
    if (markerIndex === -1) {
      return { cleanText: text, bookingData: null };
    }

    // Walk backwards to find the opening '{' of the JSON object
    const startIdx = text.lastIndexOf('{', markerIndex);
    if (startIdx === -1) {
      return { cleanText: text, bookingData: null };
    }

    // Walk forwards with brace counting (respecting JSON strings) to find matching '}'
    let depth = 0;
    let inString = false;
    let escaped = false;
    let endIdx = -1;

    for (let i = startIdx; i < text.length; i++) {
      const ch = text[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if (ch === '\\' && inString) {
        escaped = true;
        continue;
      }
      if (ch === '"') {
        inString = !inString;
        continue;
      }
      if (!inString) {
        if (ch === '{') depth++;
        else if (ch === '}') {
          depth--;
          if (depth === 0) {
            endIdx = i;
            break;
          }
        }
      }
    }

    if (endIdx !== -1) {
      const rawJson = text.slice(startIdx, endIdx + 1);
      try {
        const parsed = JSON.parse(rawJson);
        if (parsed && parsed.appointment_booking) {
          // Strip surrounding markdown code fence if present
          let before = text.slice(0, startIdx).replace(/```(?:json)?\s*$/i, '');
          let after = text.slice(endIdx + 1).replace(/^\s*```/, '');
          const cleanText = (before + ' ' + after).trim();
          const currentLang = window.getAppLanguage ? window.getAppLanguage() : 'fr';
          const fallbackReply = window.getTranslation
            ? window.getTranslation('chat.booking_default_reply', currentLang)
            : 'Merci ! Vos informations de rendez-vous ont bien été notées.';

          return {
            cleanText: cleanText.length > 0 ? cleanText : fallbackReply,
            bookingData: parsed.appointment_booking
          };
        }
      } catch (e) {
        console.warn('Failed to parse appointment JSON from bot reply', e);
      }
    }

    return { cleanText: text, bookingData: null };
  }

  async function sendBookingToBackend(bookingData) {
    try {
      const response = await fetch('/api/appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: bookingData.fullName || 'Patient Chatbot',
          phone: bookingData.phone || '',
          dateTime: bookingData.dateTime || '',
          service: bookingData.service || 'Chatbot Booking',
          source: 'chatbot',
          submittedAt: new Date().toISOString()
        })
      });
      const result = await response.json().catch(() => ({}));
      return response.ok && result.success !== false;
    } catch (e) {
      console.warn('Could not submit booking to appointment function:', e);
      return false;
    }
  }

  // -------------------------------------------------------------------------
  // 8. Typing Indicator Helper
  // -------------------------------------------------------------------------
  function setTyping(state) {
    isWaitingForResponse = state;
    const typingEl = document.getElementById('chatTyping');
    const sendBtn = document.getElementById('chatSendBtn');
    const input = document.getElementById('chatInput');

    if (typingEl) {
      typingEl.classList.toggle('active', state);
      if (state) scrollToBottom();
    }
    if (sendBtn) sendBtn.disabled = state;
    if (input && !state) input.focus();
  }

  // -------------------------------------------------------------------------
  // 9. Window Toggle & Event Listeners
  // -------------------------------------------------------------------------
  function setupChatEventListeners() {
    const bubbleBtn = document.getElementById('chatBubbleBtn');
    const chatWindow = document.getElementById('chatWindow');
    const closeBtn = document.getElementById('chatCloseBtn');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const badge = document.getElementById('chatBubbleBadge');

    function closeChat() {
      chatWindow.classList.remove('open');
      bubbleBtn.classList.remove('open');
      bubbleBtn.setAttribute('aria-expanded', 'false');
    }

    function toggleChat() {
      const isOpen = chatWindow.classList.toggle('open');
      bubbleBtn.classList.toggle('open', isOpen);
      bubbleBtn.setAttribute('aria-expanded', String(isOpen));
      if (badge && isOpen) {
        badge.style.display = 'none';
      }
      if (isOpen) {
        scrollToBottom();
        if (input) setTimeout(() => input.focus(), 150);
      }
    }

    const resetBtn = document.getElementById('chatResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (isWaitingForResponse) return;
        chatHistory = [];
        try { sessionStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
        loadHistory();
        renderMessages();
        if (input) input.focus();
      });
    }

    if (bubbleBtn) bubbleBtn.addEventListener('click', toggleChat);
    if (closeBtn) closeBtn.addEventListener('click', closeChat);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && chatWindow.classList.contains('open')) {
        closeChat();
      }
    });

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (input && input.value.trim()) {
          sendUserMessage(input.value);
        }
      });
    }

    // React to language switch
    window.addEventListener('languageChanged', function (e) {
      const newLang = e.detail.lang;
      translateChatWidgetUI(newLang);
      // If history has only the initial welcome message, refresh it in the new language
      if (chatHistory.length === 1 && chatHistory[0].sender === 'bot') {
        const welcomeText = window.getTranslation ? window.getTranslation('chat.welcome_msg', newLang) : "Bonjour !";
        chatHistory[0].text = welcomeText;
        saveHistory();
        renderMessages();
      } else {
        renderMessages();
      }
    });
  }

  // -------------------------------------------------------------------------
  // 10. Initialization
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', function () {
    renderChatWidget();
    loadHistory();
    renderMessages();
    setupChatEventListeners();
  });

})();

