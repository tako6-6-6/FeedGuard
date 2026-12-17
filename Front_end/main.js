// Entry point
function fillStaticIcons() {
  document.getElementById('icon_simulation').innerHTML = ICONS.plusCircle;
  document.getElementById('settings_btn').innerHTML = ICONS.settings;
  document.getElementById('searchIcon').innerHTML = ICONS.search;
  document.getElementById('backBtn').innerHTML = ICONS.back;
  document.getElementById('videoBtn').innerHTML = ICONS.video;
  document.getElementById('moreBtn').innerHTML = ICONS.more;
  document.getElementById('cameraBtn').innerHTML = ICONS.camera;
  document.getElementById('photoBtn').innerHTML = ICONS.image;
  document.getElementById('attachBtn').innerHTML = ICONS.paperclip;
  document.getElementById('sendBtn').innerHTML = ICONS.send;
}



// everything the user can do

function getMvpElement() {
  return document.getElementById('MVP');
}

function isMobile() {
  return window.matchMedia('(max-width: 768px)').matches;
}


function isChatOpen(conv) {
  if (state.activeId !== conv.id) {
    return false;
  }
  if (isMobile()) {
    var mvp = getMvpElement();
    return Boolean(mvp && mvp.classList.contains('show_chat'));
  }
  return true;
}

function setFilter(key) {
  state.filter = key;
  renderRail();
  renderChatList();
}
function moveToTop(conv) {
  var i = conversations.indexOf(conv);
  if (i > 0) {
    conversations.splice(i, 1);
    conversations.unshift(conv);
  }
}

function openConversation(id) {
  var conv = findConversationById(id);
  if (!conv) {
    return;
  }

  state.activeId = id;
  conv.unread = 0;

  if (isMobile()) {
    var mvp = getMvpElement();
    if (mvp) {
      mvp.classList.add('show_chat');
    }
  }

  renderAll();

  if (!isMobile()) {
    document.getElementById('messageInput').focus();
  }
}

function closeConversation() {
  state.activeId = null;
  var mvp = getMvpElement();
  if (mvp) {
    mvp.classList.remove('show_chat');
  }
  renderAll();
}

function sendMessage() {
  var conv = findConversationById(state.activeId);
  var input = document.getElementById('messageInput');
  var text = input.value.trim();

  if (!conv || text === '') {
    return;
  }

  conv.messages.push({ from: 'me', text: text, time: getCurrentTime() });
  conv.typing = false;
  moveToTop(conv);
  input.value = '';
  
  renderChatList();
  renderMessages();
}

function sendPhoto(file) {
  var conv = findConversationById(state.activeId);
  if (!conv || !file) {
    return;
  }

   var reader = new FileReader();
  reader.onload = function () {
    conv.messages.push({ from: 'me', text: '', image: reader.result, time: getCurrentTime() });
    moveToTop(conv);

  renderChatList();
  renderMessages();
};
reader.readAsDataURL(file);
}


// Pretend that a new message arrived from a random person
function simulateMessage() {
  var index = Math.floor(Math.random() * conversations.length);
  var conv = conversations[index];
  var textIndex = Math.floor(Math.random() * TEST_MESSAGES.length);

  conv.messages.push({ from: 'them', text: TEST_MESSAGES[textIndex], time: getCurrentTime() });
  moveToTop(conv);
  conv.typing = false;

  if (!isChatOpen(conv)) {
    conv.unread = conv.unread + 1;
  }

  renderAll();
}

function bindEvents() {
  var filterHandler = function (event) {
    var button = event.target.closest('[data-filter]');
    if (button) {
      setFilter(button.getAttribute('data-filter'));
    }
  };
    window.addEventListener('resize', function () {
     if (!isMobile()) {
      var mvp = getMvpElement();
      if (mvp){
        mvp.classList.remove('show_chat');
      }
      
     if (!state.activeId && conversations.length >0) {
      state.activeId = conversations[0].id;
    }
    renderAll();
  }
});
   document.getElementById('chatList').addEventListener('keydown', function (event) {
  if (event.key === 'Enter' || event.key === ' ') {
    var item = event.target.closest('.chat_item');
    if (item) {
      event.preventDefault();
      openConversation(item.getAttribute('data-id'));
     }
   }
});
 

  var navFilters = document.getElementById('nav_filters');
  if (navFilters) {
    navFilters.addEventListener('click', filterHandler);
  }



  // Conversation list
  document.getElementById('chatList').addEventListener('click', function (event) {
    var item = event.target.closest('.chat_item');
    if (item) {
      openConversation(item.getAttribute('data-id'));
    }
  });

  // Search
  document.getElementById('searchInput').addEventListener('input', function (event) {
    state.search = event.target.value.trim().toLowerCase();
    renderChatList();
  });

  // Sending
  document.getElementById('sendBtn').addEventListener('click', sendMessage);
  document.getElementById('messageInput').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });

  document.getElementById('photoBtn').addEventListener('click', function () {
    document.getElementById('photoInput').click();
  });
  document.getElementById('photoInput').addEventListener('change', function (event) {
    sendPhoto(event.target.files[0]);
    event.target.value = '';
  });

  // Simulate test message
  var simulateBtn = document.getElementById('btn_simulation');
  if (simulateBtn) {
    simulateBtn.addEventListener('click', simulateMessage);
  }
  // back to the list
  document.getElementById('backBtn').addEventListener('click', closeConversation);
}
function init() {
  fillStaticIcons();
  bindEvents();
  if (!isMobile()) {
    state.activeId = conversations[0].id;
  }

  renderAll();
}

init();