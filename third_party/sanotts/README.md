# Corresponding source for GEOEASY's Vietnamese voice

Upstream: [Ampixa/sanoTTS](https://github.com/Ampixa/sanoTTS), pinned at
`aa1deb1e3914cf53e64cd4958d7acc9a4b31ce5a`.

`corresponding-source.tar.gz` contains the unchanged C sources, headers,
eSpeak NG sources/data, licensing and build scripts for the two WASM modules
served under `public/assets/geoeasy/voice/vi-v1`. `source-manifest.json` records
the SHA-256 of each source file. The source archive stays in the public GitHub
repository; it is not a resource downloaded by the lesson reader.

Extract it, install Emscripten in your build environment, create a `web`
directory next to `mcu`, then run the included scripts:

```sh
tar -xzf corresponding-source.tar.gz
mkdir -p web
bash mcu/ports/wasm/build_g2p.sh
bash mcu/ports/wasm/build_voices.sh
```

The scripts compile the sources in this archive. The files distributed by
GEOEASY are unchanged upstream artifacts; compiler-version changes can change
binary hashes. `UPSTREAM.json` in the public voice directory identifies the
exact distributed files. Model weights/configuration are provided there as
`front_f32.bin`, `dec_f32.bin` and `meta.json`; upstream model/training/export
sources and checkpoints are linked from the pinned repository and the
[sanoTTS model distribution](https://huggingface.co/ampixa/sanoTTS).

The unminified GEOEASY worker source is
`public/assets/geoeasy/voice/vi-v1/reader-worker.js`. It is GPL-3.0-or-later.
Other component terms and teacher-dataset attribution are listed in the
public `NOTICE.txt`, `LICENSE`, `LICENSE.MIT` and `VAIS1000_MODEL_CARD.txt`.
