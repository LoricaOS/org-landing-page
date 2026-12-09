"use strict";
const viewport = document.querySelector("#viewport");
const idle = document.querySelector("#idle");
const state = document.querySelector("#state");
const boot = document.querySelector("#boot");
const stop = document.querySelector("#stop");
const expand = document.querySelector("#expand");
let frame, deadline, loading = false;

function reset(message) {
    clearTimeout(deadline);
    frame?.remove();
    frame = null;
    loading = false;
    idle.hidden = false;
    stop.hidden = expand.hidden = true;
    state.textContent = message;
}
boot.addEventListener("click", () => {
    if (frame) return;
    if (typeof WebAssembly !== "object") {
        state.textContent = "This browser doesn’t support WebAssembly.";
        return;
    }
    loading = true;
    state.textContent = "Loading demo files…";
    frame = document.createElement("iframe");
    frame.className = "demo-frame";
    frame.title = "Interactive LoricaOS live desktop";
    frame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-pointer-lock");
    frame.src = "vm.html";
    idle.hidden = true;
    stop.hidden = false;
    expand.hidden = !document.fullscreenEnabled;
    viewport.append(frame);
    deadline = setTimeout(() => reset("Boot timed out. Try again or download the ISO."), 120000);
});
stop.addEventListener("click", () => { reset("Session stopped. You can start over."); boot.focus(); });
expand.addEventListener("click", () => {
    viewport.requestFullscreen().catch(() => { state.textContent = "Fullscreen isn’t available here."; });
});
window.addEventListener("message", event => {
    if (!frame || event.origin !== location.origin || event.source !== frame.contentWindow) return;
    switch (event.data?.loricaDemo) {
    case "progress": {
        const percent = event.data.detail;
        if (loading && Number.isInteger(percent) && percent >= 0 && percent <= 100) {
            state.textContent = `Downloading desktop image… ${percent}%`;
        }
        break;
    }
    case "booting": loading = false; state.textContent = "Booting LoricaOS…"; break;
    case "ready": loading = false; clearTimeout(deadline); state.textContent = "Desktop ready"; break;
    case "error": reset("Couldn’t load the demo. Try again or download the ISO."); break;
    }
});
