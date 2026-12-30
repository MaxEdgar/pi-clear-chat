# pi-clear-chat

A small Pi extension that adds the `/clear` command. The command deletes the current chat and starts a new one.

## Install

```bash
pi install git:github.com/maxedgar/pi-clear-chat
```

Or install from npm:

```bash
pi install npm:pi-clear-chat@1.0.0
```

Try it for one run without installing:

```bash
pi -e ./pi-clear-chat
```

Restart Pi after installing. Type `/clear` in a chat.

## Use

1. Type `/clear`.
2. Confirm when Pi asks "Clear chat?".
3. Pi deletes the old chat file and opens a new chat.

Pi shows a warning because the command deletes the chat file permanently.

## Remove

```bash
pi remove git:github.com/maxedgar/pi-clear-chat
```

## License

MIT
