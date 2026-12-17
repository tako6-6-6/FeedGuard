// because its mvp, i am going to use test data. Then replace it from backend
var PLATFORMS = {
  telegram: { label: 'Telegram' },
  instagram: { label: 'Instagram' },
  messenger: { label: 'Messenger' },
  discord: { label: 'Discord' },
  facebook: { label: 'Facebook' }
};

//media filters
var FILTERS = [
  { key: 'all', label: 'All Messages', chipLabel: 'All', icon: 'inbox' },
  { key: 'telegram', label: 'Telegram', chipLabel: 'Telegram', icon: 'telegram' },
  { key: 'instagram', label: 'Instagram', chipLabel: 'Instagram', icon: 'instagram' },
  { key: 'messenger', label: 'FB Messenger', chipLabel: 'FB Messenger', icon: 'messenger' }
];

var conversations = [
  {
    id: 'david',
    name: 'David Oqropiridze',
    handle: '@davidO',
    platform: 'instagram',
    color: '#5b6ee1',
    online: true,
    unread: 0,
    typing: true,
    messages: [
      { from: 'me', text: 'Files sent, check them out!', time: '2:20 PM' },
      { from: 'them', text: 'Thanks! Could you also send the link?', time: '2:45 PM' },
      { from: 'me', text: 'Sure, sending it now.', time: '3:10 PM' },
      { from: 'them', text: 'Hey, are we still meeting today?', time: '3:30 PM' }
    ]
  },
  {
    id: 'anna',
    name: 'Anna Janelidze',
    handle: '@annajan',
    platform: 'telegram',
    color: '#2a9d8f',
    online: true,
    unread: 1,
    typing: false,
    messages: [
      { from: 'them', text: 'Hey, can you send me a report?', time: '1:10 PM' },
      { from: 'me', text: 'Sending it in a minute.', time: '1:20 PM' },
      { from: 'them', text: 'Files sent, check them out', time: '1:48 PM' }
    ]
  },
  {
    id: 'maya',
    name: 'Maya Lomidze',
    handle: '@mayalomidze',
    platform: 'messenger',
    color: '#c77dff',
    online: false,
    unread: 2,
    typing: false,
    messages: [
      { from: 'them', text: 'Hi! Did you see my photos?', time: '11:05 AM' },
      { from: 'them', text: 'Are you coming over later?', time: '11:40 AM' }
    ]
  },
  {
    id: 'group',
    name: 'Group Chat',
    handle: '@devgroup',
    platform: 'discord',
    color: '#5865f2',
    online: false,
    unread: 1,
    typing: false,
    messages: [
      { from: 'them', text: 'Anyone free to look at the PR?', time: '9:12 AM' },
      { from: 'them', text: "Let's review the code", time: '9:30 AM' }
    ]
  },
  {
    id: 'mariam',
    name: 'Mariam Kibordzalidze',
    handle: '@Nikegvelesiani',
    platform: 'facebook',
    color: '#e76f51',
    online: false,
    unread: 1,
    typing: false,
    messages: [
      { from: 'them', text: 'Hi, can you send me a book copy?', time: '8:45 AM' }
    ]
  },
  {
    id: 'salome',
    name: 'Salome Nakashidze',
    handle: '@salomenak',
    platform: 'instagram',
    color: '#e0707f',
    online: false,
    unread: 3,
    typing: false,
    messages: [
      { from: 'them', text: 'Did you see the new schedule?', time: '7:50 AM' },
      { from: 'them', text: 'I put everything in the doc', time: '7:52 AM' },
      { from: 'them', text: 'Thanks for the link!', time: '8:05 AM' }
    ]
  }
];

// Texts used by the "Simulate Test Message" button
var TEST_MESSAGES = [
  'Hey, are you free for a quick call?',
  'Just sent you the files.',
  'Can we move our meeting to 5 PM?',
  'Thanks, that really helped!',
  'Did you see my last message?'
];

// app state
var state = {
  filter: 'all',
  search: '',
  activeId: null
};

// ---------- Helpers ----------

function findConversationById(id) {
  for (var i = 0; i < conversations.length; i++) {
    if (conversations[i].id === id) {
      return conversations[i];
    }
  }
  return null;
}

function getLastMessage(conv) {
  if (conv.messages.length === 0) {
    return null;
  }
  return conv.messages[conv.messages.length - 1];
}

function matchesFilter(conv, filterKey) {
  if (filterKey === 'all') {
    return true;
  }
  // filter contains both Messenger and Facebook chats
  if (filterKey === 'messenger') {
    return conv.platform === 'messenger' || conv.platform === 'facebook';
  }
  return conv.platform === filterKey;
}

function getFilteredConversations() {
  var result = [];
  for (var i = 0; i < conversations.length; i++) {
    var conv = conversations[i];
    var nameText = conv.name.toLowerCase();
    var matchesSearch = nameText.indexOf(state.search) !== -1;
    if (matchesFilter(conv, state.filter) && matchesSearch) {
      result.push(conv);
    }
  }
  return result;
}

function countUnread(filterKey) {
  var total = 0;
  for (var i = 0; i < conversations.length; i++) {
    if (matchesFilter(conversations[i], filterKey)) {
      total = total + conversations[i].unread;
    }
  }
  return total;
}

function getCurrentTime() {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
