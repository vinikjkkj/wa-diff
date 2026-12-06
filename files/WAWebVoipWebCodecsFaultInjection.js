__d(
  "WAWebVoipWebCodecsFaultInjection",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { cameraEncoder: null, screenShareEncoder: null, decoder: null },
      l = 60,
      s = "Injected WebCodecs fault";
    function u(e) {
      var t,
        n,
        r,
        o = new Map();
      for (var a of (e != null ? e : "").split(",")) {
        var i = a.trim().split(":"),
          l = i[0],
          s = i[1],
          u = p(s);
        u != null && o.set(l, u);
      }
      return {
        cameraEncoder: (t = o.get("enc_cam")) != null ? t : null,
        screenShareEncoder: (n = o.get("enc_ss")) != null ? n : null,
        decoder: (r = o.get("dec")) != null ? r : null,
      };
    }
    function c(e) {
      var t = !1;
      return {
        createInstance: function () {
          var n = t ? 0 : l,
            r = function () {
              return e === "error" || (e === "reclaim" && !t);
            },
            o = 0,
            a = 0,
            i = !1,
            s = function (n, r) {
              ((i = !0), _(n, r, e));
            };
          return {
            configure: function (n, r, o) {
              if (e === "unsupported_throw") throw f(e);
              (r(), e === "unsupported" && s(n, o));
            },
            takeInput: function (a, l) {
              return i || a.state === "closed"
                ? !1
                : (o++, o <= n || !r() ? !0 : ((t = !0), s(a, l), !1));
            },
            deliversOutput: function () {
              return (a++, e !== "stall" || a <= n ? !0 : ((t = !0), !1));
            },
          };
        },
      };
    }
    function d(e, t) {
      if (t == null) return e;
      var n = c(t);
      return new Proxy(e != null ? e : VideoDecoder, {
        construct: function (t, r) {
          var e = r[0];
          return m(t, e, n.createInstance());
        },
      });
    }
    function m(e, t, n) {
      var r = new e(
          babelHelpers.extends({}, t, {
            output: function (r) {
              if (!n.deliversOutput()) {
                r.close();
                return;
              }
              t.output(r);
            },
          }),
        ),
        o = r.configure.bind(r),
        a = r.decode.bind(r);
      return (
        Object.defineProperties(r, {
          configure: {
            value: function (a) {
              return n.configure(
                r,
                function () {
                  return o(a);
                },
                t.error,
              );
            },
          },
          decode: {
            value: function (o) {
              n.takeInput(r, t.error) && a(o);
            },
          },
        }),
        r
      );
    }
    function p(e) {
      return e === "unsupported"
        ? "unsupported"
        : e === "unsupported_throw"
          ? "unsupported_throw"
          : e === "error"
            ? "error"
            : e === "stall"
              ? "stall"
              : e === "reclaim"
                ? "reclaim"
                : null;
    }
    function _(e, t, n) {
      var r = f(n);
      self.setTimeout(function () {
        e.state !== "closed" && (e.close(), t(r));
      }, 0);
    }
    function f(e) {
      var t =
        e === "unsupported" || e === "unsupported_throw"
          ? "NotSupportedError"
          : e === "reclaim"
            ? "QuotaExceededError"
            : e === "error" || e === "stall"
              ? "EncodingError"
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      e,
                  );
                })();
      return new DOMException(s, t);
    }
    ((i.NO_WEBCODECS_FAULTS = e),
      (i.FAULT_AFTER_FRAMES = l),
      (i.parseWebCodecsFaults = u),
      (i.createWebCodecsFaultTrigger = c),
      (i.withVideoDecoderFault = d));
  },
  66,
);
