__d(
  "WAWebTeeSession",
  [
    "WACustomError",
    "WAWebProtobufsAITee.pb",
    "WAWebTeeErrors",
    "WAWebTeeRaTlsConnection",
    "WAWebTeeRequestConfig",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n = e.env,
        r = e.onPhase,
        a = e.sendLogs,
        i = a === void 0 ? !0 : a,
        l = await o("WAWebTeeRaTlsConnection").openTheiaRaTlsConnection({
          clientPolicy: o("WAWebTeeRequestConfig").getTeeRequestConfig(n)
            .clientPolicy,
          env: n,
          onPhase: r,
          sendLogs: i,
          shouldVerifyCert: !0,
        });
      try {
        return await t(l);
      } finally {
        l.close();
      }
    }
    async function s(e) {
      var t,
        n = e.deadlineAtMs,
        r = e.parse,
        a = e.reader,
        i = e.received,
        l = i === void 0 ? new Uint8Array(0) : i,
        u = e.session,
        m = e.timeoutMessage,
        p = await c(a, n, m),
        _ = u.tlsDecapsulate(p),
        f = _.data,
        g = _.resultCode;
      if (f == null) throw new (o("WAWebTeeErrors").TeeDecapsulationError)(g);
      var h = d(l, f);
      return (t = r(h)) != null
        ? t
        : s({
            deadlineAtMs: n,
            parse: r,
            reader: a,
            received: h,
            session: u,
            timeoutMessage: m,
          });
    }
    function u(e) {
      if (e == null) return null;
      var t = o("WAWebProtobufsAITee.pb").TEEResponseStatus.cast(e);
      return t == null
        ? String(e)
        : o("WAWebProtobufsAITee.pb").TEEResponseStatus.getName(t);
    }
    async function c(e, t, n) {
      var r = null,
        a = new Promise(function (e, a) {
          r = self.setTimeout(
            function () {
              return a(new (o("WACustomError").TimeoutError)(n));
            },
            Math.max(0, t - Date.now()),
          );
        });
      try {
        return await Promise.race([e.read(), a]);
      } finally {
        r != null && self.clearTimeout(r);
      }
    }
    function d(e, t) {
      var n = new Uint8Array(e.length + t.length);
      return (n.set(e), n.set(t, e.length), n);
    }
    ((l.withTeeConnection = e),
      (l.readInnerHttpReply = s),
      (l.describeTeeResponseStatus = u));
  },
  98,
);
