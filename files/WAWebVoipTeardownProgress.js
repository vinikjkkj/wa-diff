__d(
  "WAWebVoipTeardownProgress",
  ["WAWebVoipJsWorkerMessageHandlerHelpers"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = [
        "idle",
        "initialized",
        "ending",
        "fieldstats",
        "call_ending",
        "call_timer_stop",
        "async_drain",
        "audio",
        "media_pause",
        "participants",
        "transport",
        "network_pause",
        "p2p_timer_stop",
        "post_transport",
        "network_destroy",
        "complete",
      ],
      s = 16,
      u = 65536;
    function c(e) {
      try {
        var t = Reflect.get(e, "getVoipTeardownStateAddress");
        if (typeof t == "function") {
          var n = t();
          return typeof n == "number" ? n : null;
        }
      } catch (e) {
        return (
          o("WAWebVoipJsWorkerMessageHandlerHelpers").logToPhysicalLogs(
            2,
            "voip: cannot locate native teardown state: " + String(e),
          ),
          null
        );
      }
      return null;
    }
    function d(e, t) {
      if (
        e == null ||
        typeof t != "number" ||
        !Number.isSafeInteger(t) ||
        t <= 0 ||
        t % Uint32Array.BYTES_PER_ELEMENT !== 0
      )
        return null;
      var n = e();
      return !(n.buffer instanceof SharedArrayBuffer) ||
        t + Uint32Array.BYTES_PER_ELEMENT > n.byteLength
        ? null
        : new Uint32Array(n.buffer, n.byteOffset + t, 1);
    }
    function m(e) {
      var t = globalThis.Atomics;
      return e == null || t == null ? null : Math.floor(t.load(e, 0) / u);
    }
    function p(t, n) {
      var r = globalThis.Atomics;
      if (t == null || r == null || n == null || n === 0) return "unknown";
      var o = r.load(t, 0);
      if (Math.floor(o / u) !== n) return "call_changed";
      var a = e[o % s],
        i = Math.floor(o / s) % s,
        l = Math.floor(o / (s * s)) % s,
        c = Math.floor(o / (s * s * s)) % s;
      return a + "|" + i + "|" + l + "|" + c;
    }
    ((l.getTeardownAddress = c),
      (l.getTeardownWord = d),
      (l.captureTeardownGeneration = m),
      (l.readTeardownProgress = p));
  },
  98,
);
