# B1 Kompass

A study workspace for people practising German at B1 level. Try a short exercise, close the tab, then return to the same question. Your progress stays in your browser.

**Developer feedback is welcome in [Issues](../../issues).** I would particularly appreciate feedback on keyboard navigation, the mobile listening experience and the reliability of saved progress.

## Try it in two minutes

Use Node.js 22 or newer. There are no dependencies to install.

```sh
npm start
```

Open [the local app](http://127.0.0.1:8317/). Choose a display language in the header. The exercises stay in German.

| Module | Try this |
| --- | --- |
| Lesen | Answer the three statements, then reveal the corrections. |
| Hören | Listen to Tom’s message while answering. Test rewind and playback speed. |
| Schreiben | Draft an email, reload and check that the draft returns. |
| Sprechen | Prepare a picnic dialogue and compare your notes with the sample. |

Under **Aufbau & Redemittel**, try printing a guide. Under **Mein Fortschritt**, export a backup. Keep backups private because they contain your writing.

## Review the implementation

Run `npm test` to exercise scoring, backup validation and the demo content.

- `site/app.js` handles hash routing, input and rendering.
- `site/core.js` validates saved state and calculates scores.
- `site/audio.js` and `site/countdown.js` handle playback and timing.
- `site/languages.js` provides German, English, French and Arabic controls.
- `server.js` serves the demo on the loopback interface.

This review edition uses four original practice tasks and local sample answers. The production correction service, publisher materials, private exam library and deployment configuration are excluded. The demo uses its own storage key.

The listening clip was synthesized from an original script using [Piper’s German Thorsten voice](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD).

This is an independent project. See [NOTICE.md](NOTICE.md) for reuse terms.
