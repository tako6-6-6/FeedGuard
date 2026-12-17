
function escapeHtml(text) {
  var safe = String(text);
  safe = safe.split('&').join('&amp;');
  safe = safe.split('<').join('&lt;');
  safe = safe.split('>').join('&gt;');
  safe = safe.split('"').join('&quot;');
  return safe;
}

// 
function getInitials(name) {
  var parts = name.split(' ');
  var initials = '';
  for (var i = 0; i < parts.length && i < 2; i++) {
    initials = initials + parts[i].charAt(0).toUpperCase();
  }
  return initials;
}

function renderAvatar(conv, sizeClass) {
  return '<div class="avatar ' + sizeClass + '" style="background:' + conv.color + '">' + getInitials(conv.name) + '</div>';
}

// ---------- mainsec (desktop) ----------
function renderRail() {
  var railBox = document.getElementById('nav_filters');
  if (!railBox) {
    return;
  }

  var html = '';
  for (var i = 0; i < FILTERS.length; i++) {
    var filter = FILTERS[i];
    var count = countUnread(filter.key);
    var activeClass = state.filter === filter.key ? ' active' : '';

    var badge = '';
    if (count > 0 && filter.key === 'all') {
      badge = '<span class="rail-badge dot"></span>';
    } else if (count > 0) {
      badge = '<span class="rail-badge">' + count + '</span>';
    }

    html = html +
      '<button class="nav_item' + activeClass + '" type="button" data-filter="' + filter.key + '">' +
        '<span class="nav_icon ' + filter.key + '">' + ICONS[filter.icon] + badge + '</span>' +
        '<span class="nav_label">' + filter.label + '</span>' +
      '</button>';
  }
  railBox.innerHTML = html;
}


// ---------- Conversation list ----------------
function renderChatList() {
  var listBox = document.getElementById('chatList');
  if (!listBox) {
    return;
  }
  
  var list = getFilteredConversations();
  var html = '';

  if (list.length === 0) {
    listBox.innerHTML = '<li class="empty-note">No conversations found. Try another search or filter.</li>';
    return;
  }

  for (var i = 0; i < list.length; i++) {
    var conv = list[i];
    var last = getLastMessage(conv);
    var preview = last ? last.text : '';
    if (last && last.image) {
      preview = 'Photo';
    }
    var activeClass = state.activeId === conv.id ? ' active' : '';

    // Blue number if unread, green dot if online ----------------------------------------
    var status = '';
    if (conv.unread > 0) {
      status = '<span class="unread-count">' + conv.unread + '</span>';
    } else if (conv.online) {
      status = '<span class="status-dot online"></span>';
    }

    html = html +
      '<li class="chat_item' + activeClass + '" data-id="' + conv.id + '" tabindex="0" role="button">' +
        '<div class="avatar_wrap">' +
          renderAvatar(conv, '') +
          '<span class="platform_dot" style="background:var(--color-' + conv.platform + ')">' + ICONS[conv.platform] + '</span>' +
        '</div>' +
        '<div class="chat_item_body">' +
          '<div class="chat_item_top">' +
            '<span class="chat_name">' + escapeHtml(conv.name) + '</span>' +
            '<span class="tag tag-' + conv.platform + '">' + PLATFORMS[conv.platform].label + '</span>' +
          '</div>' +
          '<div class="chat_item_bottom">' +
            '<span class="chat_preview">' + escapeHtml(preview) + '</span>' +
            status +
          '</div>' +
        '</div>' +
      '</li>';
  }

  listBox.innerHTML = html;
}

// ---------- Chat header --------------------------------
function renderChatHeader() {
  var conv = findConversationById(state.activeId);
  var box = document.getElementById('chatHeaderInfo');
  if (!box) {
    return;
  }

  if (!conv) {
    box.innerHTML = '';
    return;
  }

  var onlineDot = conv.online ? '<span class="online_dot"></span>' : '';

  box.innerHTML =
    '<div class="avatar_wrap">' + renderAvatar(conv, '') + onlineDot + '</div>' +
    '<div>' +
      '<div class="header_name">' + escapeHtml(conv.name) + '</div>' +
      '<div class="header_handle">' + escapeHtml(conv.handle) + '</div>' +
    '</div>';
}

// ---------- Messages ----------
function renderMessages() {
  var conv = findConversationById(state.activeId);
  var box = document.getElementById('messages');
  if (!box) {
    return;
  }

  if (!conv) {
    box.innerHTML =
      '<div class="empty_chat">' + ICONS.chat +
      '<p>Select a conversation to start messaging.</p></div>';
    return;
  }

  var html = '<span class="day-label">Today</span>';

  for (var i = 0; i < conv.messages.length; i++) {
    var msg = conv.messages[i];
    var content = escapeHtml(msg.text);
    if (msg.image) {
      content = '<img src="' + msg.image + '" alt="Sent photo">';
    }

    var avatar = '';
    if (msg.from === 'me') {
      avatar = '<div class="avatar small" style="background:linear-gradient(135deg,#4f8cff,#8b5cf6)">ME</div>';
    } else {
      avatar = renderAvatar(conv, 'small');
    }

    html = html +
      '<div class="message-row ' + msg.from + '">' +
        avatar +
        '<div class="message-content">' +
          '<div class="bubble">' + content + '</div>' +
          '<span class="message-time">' + msg.time + '</span>' +
        '</div>' +
      '</div>';
  }

  // Three animated dot
  if (conv.typing) {
    html = html +
      '<div class="message-row them typing">' +
        renderAvatar(conv, 'small') +
        '<div class="message-content">' +
          '<div class="bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>' +
        '</div>' +
      '</div>';
  }

  box.innerHTML = html;
  box.scrollTop = box.scrollHeight;
}

// Redraw everything
function renderAll() {
  renderRail();

  renderChatList();
  renderChatHeader();
  renderMessages();
}