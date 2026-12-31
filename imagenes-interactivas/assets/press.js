// One active gesture per scene. Keep the hit target still while animating its children.
export function createPressGroup({ delay = 480, tolerance = 14 } = {}) {
  const events = new AbortController();
  const on = (target, type, fn) => target.addEventListener(type, fn, {signal:events.signal});
  let active;

  function finish(tap = false) {
    const a = active;
    if (!a) return;
    active = null;
    clearTimeout(a.timer);
    delete a.node.dataset.press;
    if (a.id !== "key" && a.node.hasPointerCapture(a.id)) a.node.releasePointerCapture(a.id);
    if (a.held) a.actions.release?.();
    else if (tap && a.valid()) a.actions.tap();
  }
  const cancel = () => finish();
  on(window, "blur", cancel);
  on(window, "pagehide", cancel);
  on(document, "visibilitychange", cancel);

  function bind(node, actions) {
    const valid = () => node.isConnected && !node.disabled && node.getClientRects().length &&
      !node.closest("[hidden],[inert]") && (actions.enabled?.() ?? true);
    function start(id, e) {
      if (active || !valid()) return;
      const a = active = {node, actions, id, valid, x:e.clientX, y:e.clientY};
      node.dataset.press = "down";
      a.timer = setTimeout(() => {
        if (active !== a) return;
        if (!valid()) return cancel();
        a.held = true;
        node.dataset.press = "hold";
        actions.hold();
      }, delay);
    }
    function matches(e) { return active?.node === node && active.id === e.pointerId; }
    function inside(e) {
      const r = node.getBoundingClientRect();
      return Math.hypot(e.clientX-active.x, e.clientY-active.y) <= tolerance &&
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    }
    on(node, "pointerdown", e => {
      if (!e.isPrimary || e.button !== 0 || active || !valid()) return;
      node.setPointerCapture(e.pointerId);
      start(e.pointerId, e);
    });
    on(node, "pointermove", e => { if (matches(e) && !inside(e)) cancel(); });
    on(node, "pointerup", e => { if (matches(e)) finish(inside(e)); });
    for (const type of ["pointercancel","lostpointercapture"]) {
      on(node, type, e => { if (matches(e)) cancel(); });
    }
    on(node, "contextmenu", e => e.preventDefault());
    on(node, "dragstart", e => e.preventDefault());
    on(node, "keydown", e => {
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      if (!e.repeat) start("key", e);
    });
    on(node, "keyup", e => {
      if (active?.node === node && active.id === "key" && (e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        finish(true);
      }
    });
    on(node, "blur", () => { if (active?.node === node && active.id === "key") cancel(); });
    // Physical clicks have already been handled on pointerup.
    on(node, "click", e => { if (!e.detail && !active && valid()) actions.tap(); });
  }
  return {bind, cancel, destroy() { cancel(); events.abort(); }};
}
