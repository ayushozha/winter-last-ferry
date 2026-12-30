# Last Ferry

Get three New Year crowds across the water before midnight. No party can be split.

[Open Last Ferry](https://winterlabs.srv1165436.hstgr.cloud/last-ferry/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/last-ferry/watch.html) · [Read the project notes](projects/last-ferry/README.md)

[![Last Ferry film poster](projects/last-ferry/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/last-ferry/watch.html)

Built for [One Month - One Game #4](https://itch.io/jam/one-month-one-game-4). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/last-ferry/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/last-ferry/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py last-ferry
```

To test the hosted app and film playback, run `python test/flows.py last-ferry --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/last-ferry/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/23170d21b46780867218f58ed6c1c3749831cf4a/projects/last-ferry/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/23170d21b46780867218f58ed6c1c3749831cf4a/motion/last-ferry) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/last-ferry.mp4). The film’s SHA-256 digest is `d967327e347297ae4011cf691581d1ebd7d587b9fa60143670a96c485d6f3be6`.
