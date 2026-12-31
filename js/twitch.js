const CHANNEL_NAME = /^[a-z0-9_]{1,25}$/;
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

class Twitch {
  constructor(users, max, chat) {
    this.chat = chat;
    this.users = (users || '').split(',')
      .map((user) => user.trim().replace(/^#/, '').toLowerCase())
      .filter((user) => CHANNEL_NAME.test(user));
    this.max = Math.min(Math.max(parseInt(max, 10) || 10, 1), 100);
    this.msgs = [];
  }

  getUsers() {
    return this.users;
  }

  // Escapes chat text so it is always shown as text, never read as HTML.
  parseMessage(message) {
    return String(message).replace(/[&<>"']/g, (char) => ENTITIES[char]);
  }

  onMessage() {
    return this.msgs.map((msg) => `<p class="message">${this.parseMessage(msg.username)}: ${this.parseMessage(msg.message)}</p>`).join('');
  }

  logicMessage(username, message) {
    this.addMessage({ username, message });
  }

  addMessage(msg) {
    this.msgs.push(msg);
    if (this.msgs.length > this.max) this.msgs.shift();
    // Second line of defence, in case a custom config forgets to escape.
    this.chat.innerHTML = DOMPurify.sanitize(this.onMessage());
  }
}

export default Twitch;
