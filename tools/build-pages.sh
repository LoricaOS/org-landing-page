#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
# Explicit allowlist: do not publish Git metadata, remote source or test files.
mkdir -p _site/try/runtime
cp index.html style.css CNAME .nojekyll _site/
cp -R assets _site/
cp try/*.html try/*.js try/*.css _site/try/

asset() {
    local name=$1 digest=$2 url=$3 dest="_site/try/runtime/$1"
    if [ -f "$dest" ] && printf '%s  %s\n' "$digest" "$dest" | sha256sum --check --status; then
        return
    fi
    curl --fail --show-error --silent --location --retry 2 --max-time 120 "$url" -o "$dest.part"
    printf '%s  %s\n' "$digest" "$dest.part" | sha256sum --check
    mv "$dest.part" "$dest"
}
em=https://portlandhodl.github.io/v86_64
source=https://raw.githubusercontent.com/portlandhodl/v86_64/c394574477b57eadfc859f593b4aecb08fa37cb6
asset v86_all.js d84c4279325bc3f4084dad32f985bce60809ae7c49f780d81e63ac96f7e8947c "$em/build/v86_all.js"
asset v86.wasm fc9e655c68eaf8aed50ccf987897bfb211ae793832b498a6d9c6a4733618ad2b "$em/build/v86.wasm"
asset seabios.bin 73e3f359102e3a9982c35fce98eb7cd08f18303ac7f1ba6ebfbe6cdc1c244d98 "$source/bios/seabios.bin"
asset vgabios.bin a4bc0d80cc3ca028c73dafa8fee396b8d054ce87ebd8abfbd31b06b437607880 "$source/bios/vgabios.bin"
asset desktop.iso 01536bf20e73adba890ab9aa810f4180a7e6da21aef29a923a2cf046bc9dd33e https://github.com/LoricaOS/LoricaOS/releases/download/v1.6.2/loricaos-desktop-1.6.2.iso
cp try/V86-LICENSE.txt try/SEABIOS-LICENSE.txt _site/try/
