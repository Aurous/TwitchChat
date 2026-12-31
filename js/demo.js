// Invented chat, shown when no channels are given in the URL.
const MESSAGES = [
  ['pixel_otter', 'hello from the demo chat!'],
  ['moonlitwaffle', 'what a save!!'],
  ['captain_turnip', 'add ?users=yourchannel to the URL to see real messages'],
  ['neonbadger42', 'this overlay looks clean'],
  ['quietcomet', 'is it just me or is that <b>html</b> showing up as plain text?'],
  ['tofu_wizard', 'gg everyone, that was close'],
  ['sleepy_lighthouse', 'first time here, loving the stream'],
  ['biscuitrocket', 'one more game? 👀'],
];

export default function playDemo(conf) {
  let next = 0;
  const show = () => conf.logicMessage(...MESSAGES[next++ % MESSAGES.length]);
  for (let i = 0; i < 6; i++) show();
  setInterval(show, 2500);
}
