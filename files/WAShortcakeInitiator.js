__d(
  "WAShortcakeInitiator",
  ["err"],
  function (t, n, r, o, a, i, l) {
    var e = 32,
      s = 1250,
      u = 32,
      c = 32,
      d = 32,
      m = Object.freeze({
        LENGTH: -1,
        NO_FREE_SLOT: -2,
        UNKNOWN_HANDLE: -3,
        MESSAGE: -4,
        HANDLES_EXHAUSTED: -5,
        DECAPSULATION: -6,
        REFLECTION: -7,
        COMMITMENT_MISMATCH: -8,
        ENCAPSULATION: -9,
        INTERNAL: -10,
        SEED: -11,
      }),
      p = (function (e) {
        function t(t, n) {
          var r;
          return (
            (r =
              e.call(
                this,
                "Shortcake initiator " + t + " failed with code " + n,
              ) || this),
            (r.name = "ShortcakeInitiatorError"),
            (r.code = n),
            r
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error));
    function _(e) {
      var t = e.memory,
        n = e.shortcake_web_buffer,
        o = e.shortcake_web_buffer_len,
        a = e.shortcake_web_clear,
        i = e.shortcake_web_initiator_finish,
        l = e.shortcake_web_initiator_free,
        s = e.shortcake_web_initiator_start,
        u = e.shortcake_web_seed;
      if (
        !(t instanceof WebAssembly.Memory) ||
        typeof n != "function" ||
        typeof o != "function" ||
        typeof a != "function" ||
        typeof i != "function" ||
        typeof l != "function" ||
        typeof s != "function" ||
        typeof u != "function"
      )
        throw r("err")("Invalid Shortcake initiator wasm exports");
      return {
        memory: t,
        shortcake_web_buffer: n,
        shortcake_web_buffer_len: o,
        shortcake_web_clear: a,
        shortcake_web_initiator_finish: i,
        shortcake_web_initiator_free: l,
        shortcake_web_initiator_start: s,
        shortcake_web_seed: u,
      };
    }
    function f(t) {
      var n = _(t),
        r = n.shortcake_web_buffer_len(),
        o = function () {
          return new Uint8Array(n.memory.buffer, n.shortcake_web_buffer(), r);
        },
        a = function () {
          return new Uint8Array(n.memory.buffer, n.shortcake_web_seed(), e);
        };
      function i(e) {
        var t = o(),
          n = e.reduce(function (e, t) {
            return e + t.length;
          }, 0);
        if (n > t.length) return !1;
        var r = 0;
        for (var a of e) (t.set(a, r), (r += a.length));
        return !0;
      }
      function l(e, t) {
        if (t < 0) throw new p(e, t);
        return t;
      }
      function f(e) {
        var t, r;
        try {
          if (!i([e])) throw new p("start", m.LENGTH);
          (self.crypto.getRandomValues(a()),
            (t = l("start", n.shortcake_web_initiator_start(e.length))),
            (r = o().slice(0, s)));
        } finally {
          n.shortcake_web_clear();
        }
        function _(e, r) {
          try {
            if (!i([e, r]))
              throw (
                n.shortcake_web_initiator_free(t),
                new p("finish", m.LENGTH)
              );
            l(
              "finish",
              n.shortcake_web_initiator_finish(t, e.length, r.length),
            );
            var a = o(),
              s = u + c;
            return {
              message3: a.slice(0, u),
              sas: a.slice(u, s),
              sessionKey: a.slice(s, s + d),
            };
          } finally {
            n.shortcake_web_clear();
          }
        }
        return {
          message1: r,
          finish: _,
          free: function () {
            return n.shortcake_web_initiator_free(t);
          },
        };
      }
      return { start: f };
    }
    ((l.ShortcakeInitiatorErrorCode = m),
      (l.ShortcakeInitiatorError = p),
      (l.createShortcakeInitiator = f));
  },
  98,
);
