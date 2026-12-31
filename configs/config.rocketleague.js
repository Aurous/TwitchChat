import Twitch from '../js/twitch.js';

class Config extends Twitch {
  onMessage() {
    return this.msgs.map((msg) => `<p class="message ${msg.color}">${this.parseMessage(msg.username)}: ${this.parseMessage(msg.message)}</p>`).join('');
  }

  logicMessage(username, message) {
    const color = (username.length % 2) ? 'blue' : 'orange';
    this.addMessage({ username, message, color });
  }
}

export default Config;
