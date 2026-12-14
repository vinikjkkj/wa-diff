__d(
  "WAWebVoipWasmHttpCacheDownload",
  ["err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n = e.init,
        o = e.url,
        a = t.onProgress,
        i = t.priority,
        l = t.signal,
        u = await self.fetch(
          o,
          l == null
            ? babelHelpers.extends({}, n, { priority: i })
            : babelHelpers.extends({}, n, { priority: i, signal: l }),
        );
      if ((a == null || a(), !u.ok))
        throw r("err")("VoIP WASM warm got HTTP " + u.status);
      var c = u.body;
      if (c == null) throw r("err")("VoIP WASM warm response has no body");
      return s(c.getReader(), 0, a);
    }
    async function s(e, t, n) {
      var r = await e.read(),
        o = r.done,
        a = r.value;
      return o || a == null ? t : (n == null || n(), s(e, t + a.byteLength, n));
    }
    l.downloadVoipWasmIntoHttpCache = e;
  },
  98,
);
