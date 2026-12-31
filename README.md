# TwitchChat

A small Twitch chat overlay for OBS browser sources. It reads one or more public chats anonymously, so there is no login and no API key, and it never sends messages. Plain HTML, CSS and JavaScript with no build step.

**[Live demo](https://aurous.github.io/TwitchChat/)** with sample messages, also in the [Rocket League theme](https://aurous.github.io/TwitchChat/?config=rl).

![Default theme showing sample chat messages](docs/default.png)

![Rocket League theme showing sample chat messages](docs/rocketleague.png)

## Quick start

The page has to be served over HTTP, because browsers block JavaScript modules on `file://` pages. From this folder:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/> to see the demo with sample messages. To read real chat, add your channel:

```
http://localhost:8000/?users=yourchannel&max=10&config=rl
```

| Parameter | What it does | Default |
| --- | --- | --- |
| `users` | Channel names, separated by commas | Sample messages |
| `max` | Messages kept on screen, 1 to 100 | `10` |
| `config` | Theme: `default` or `rl` | `default` |

## Add it to OBS

1. Start the local server above, or host the folder on any static host.
2. In OBS, under **Sources**, click **+** and choose **Browser**.
3. Leave **Local file** unticked and paste your URL, for example `http://localhost:8000/?users=yourchannel&max=10`.
4. Set the width and height to suit your scene, for example 400 by 600.
5. Keep the default **Custom CSS**, which makes the page background transparent. To enlarge the text, add `.message { font-size: 28px; }`.
6. Click **OK**.

## Make a theme

1. Copy `configs/config.default.css` and `configs/config.default.js` under a new name.
2. Add your theme to the `configs` list in `index.html`.
3. Open the page with `?config=yourtheme`.

The stylesheet can be all you need. Messages are `<p class="message">` elements inside `<div id="chat">`.

To change the markup or logic, override methods of the `Twitch` class in your `.js` file:

* `logicMessage(username, message)` receives each chat message and passes an object to `addMessage`.
* `addMessage(msg)` stores the message, drops the oldest one past `max`, and redraws the chat.
* `onMessage()` returns the HTML for all current messages.
* `parseMessage(text)` escapes text. Use it on every username and message you put into HTML.

[config.rocketleague.js](configs/config.rocketleague.js) is a working example that colors messages by username length. The final HTML also goes through DOMPurify.

## Credits

* [tmi.js](https://tmijs.com/) 1.8.5, MIT ([license](js/tmi.LICENSE))
* [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.3, Apache 2.0 or MPL 2.0
* [Archivo Narrow](https://github.com/Omnibus-Type/ArchivoNarrow), SIL Open Font License 1.1 ([license](woff/OFL.txt))

## License

[MIT](LICENSE). The libraries and font above keep their own licenses.
