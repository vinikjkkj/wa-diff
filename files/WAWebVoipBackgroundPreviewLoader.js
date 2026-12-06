__d(
  "WAWebVoipBackgroundPreviewLoader",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebVoipBackgroundImageStore",
    "WAWebVoipBackgroundImages",
    "WAWebVoipBackgroundPreview",
    "WAWebVoipBundledBackgroundPreviews",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p = 8,
      _ = 1e4,
      f = new Map(),
      g = new Set(),
      h = new Set(),
      y = new Set(),
      C = [],
      b = new Set(),
      v = new Set(),
      S = Promise.resolve(),
      R = 0,
      L = null;
    function E(e) {
      L == null &&
        (L = o("WAWebVoipBackgroundImages").subscribeToBackgroundImageReady(N));
      var t = {
        ids: e.map(function (e) {
          var t = e.id;
          return t;
        }),
      };
      b.add(t);
      var n = e.filter(function (e) {
        var t = e.id;
        return h.has(t);
      });
      for (var r of e
        .filter(function (e) {
          var t = e.id;
          return !h.has(t);
        })
        .concat(n)) {
        var a,
          i = r.id;
        x(r) ||
          (((a = f.get(i)) == null ? void 0 : a.state) !== "ready" &&
            !g.has(i) &&
            (g.add(i), f.has(i) || B(i, { state: "loading" }), $(i)));
      }
      return (
        M(),
        function () {
          b.delete(t);
        }
      );
    }
    function k(e) {
      var t = y.has(e.id)
        ? null
        : o(
            "WAWebVoipBundledBackgroundPreviews",
          ).getBundledBackgroundPreviewUrl(e);
      return t != null ? { isBundled: !0, state: "ready", url: t } : null;
    }
    function I(t, n) {
      var r = f.get(t);
      if (r == null) {
        o("WAWebVoipBundledBackgroundPreviews").isBundledBackgroundPreviewUrl(
          t,
          n,
        ) &&
          (o("WALogger").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] background ",
                "'s bundled preview didn't load",
              ])),
            t,
          ),
          y.add(t));
        return;
      }
      if (!(r.state !== "ready" || r.url !== n)) {
        if (r.isBundled === !0) {
          (o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] background ",
                "'s bundled preview didn't load",
              ])),
            t,
          ),
            y.add(t),
            g.add(t),
            B(t, { state: "loading" }),
            $(t));
          return;
        }
        (o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [effects] background ",
              "'s preview didn't load",
            ])),
          t,
        ),
          URL.revokeObjectURL(n),
          o("WAWebVoipBackgroundImageStore").forgetStoredBackgroundPreview(t),
          h.add(t),
          B(t, { state: "failed" }));
      }
    }
    function T() {
      return f;
    }
    function D(e) {
      return (
        v.add(e),
        function () {
          v.delete(e);
        }
      );
    }
    function x(e) {
      var t = e.id;
      if (g.has(t)) return !1;
      var n = f.get(t);
      (n == null ? void 0 : n.state) === "failed" && y.delete(t);
      var r = k(e);
      return r == null
        ? ((n == null ? void 0 : n.state) === "ready" &&
            n.isBundled === !0 &&
            B(t, { state: "loading" }),
          !1)
        : ((n == null ? void 0 : n.state) !== "ready" && (h.delete(t), B(t, r)),
          !0);
    }
    function $(e) {
      S = S.then(function () {
        return P(e);
      }).catch(function (t) {
        (o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] could not look up background ",
                "'s preview",
              ])),
            e,
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("voip-effects-preview-lookup-failed"),
          h.add(e),
          O(e, { state: "failed" }));
      });
    }
    async function P(e) {
      var t = await o(
        "WAWebVoipBackgroundImageStore",
      ).readStoredBackgroundPreview(e);
      if (t != null) {
        (h.delete(e), O(e, { state: "ready", url: URL.createObjectURL(t) }));
        return;
      }
      var n = o("WAWebVoipBackgroundImages").peekBackgroundImage(e);
      if (n != null) {
        w(e, n);
        return;
      }
      var r = await o(
        "WAWebVoipBackgroundImages",
      ).readStoredBackgroundImageForPreview(e);
      if (r != null) {
        await w(e, Promise.resolve(r));
        return;
      }
      (C.push(e), M());
    }
    function N(e) {
      var t,
        n = C.indexOf(e);
      if (n >= 0) C.splice(n, 1);
      else {
        if (
          g.has(e) ||
          ((t = f.get(e)) == null ? void 0 : t.state) !== "failed"
        )
          return;
        g.add(e);
      }
      w(e, o("WAWebVoipBackgroundImages").getBackgroundImageForPreview(e));
    }
    function M() {
      for (
        var e = function () {
            var e = C.findIndex(A);
            if (e < 0) return { v: void 0 };
            var t = C.splice(e, 1),
              n = t[0];
            (R++,
              w(
                n,
                o("WAWebVoipBackgroundImages").getBackgroundImageForPreview(n),
              )
                .then(function (e) {
                  if (
                    !e &&
                    !o("WAWebVoipBackgroundImages").isBackgroundImageUnusable(n)
                  )
                    for (var t of C.splice(0)) O(t, { state: "failed" });
                })
                .finally(function () {
                  (R--, M());
                }));
          },
          t;
        R < F();
      )
        if (((t = e()), t)) return t.v;
    }
    async function w(e, t) {
      try {
        var n = await t,
          a = self.performance.now(),
          i = await o("WAPromiseTimeout").promiseTimeout(
            o("WAWebVoipBackgroundPreview").makeBackgroundPreview(n),
            _,
            "took over " + _ + " ms",
          );
        return (
          o("WAWebVoipBackgroundImageStore").storeBackgroundPreview(e, i),
          h.delete(e),
          O(e, { state: "ready", url: URL.createObjectURL(i) }),
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] background ",
                " preview made in ",
                " ms, ",
                " B",
              ])),
            e,
            Math.round(self.performance.now() - a),
            i.size,
          ),
          !0
        );
      } catch (t) {
        return (
          o("WALogger").WARN(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [effects] could not make background ",
                "'s preview: ",
                "",
              ])),
            e,
            r("getErrorSafe")(t).message,
          ),
          h.add(e),
          O(e, { state: "failed" }),
          !1
        );
      }
    }
    function A(e) {
      for (var t of b) {
        var n = t.ids;
        if (n.includes(e)) return !0;
      }
      return !1;
    }
    function F() {
      return self.navigator.hardwareConcurrency >= p ? 2 : 1;
    }
    function O(e, t) {
      (g.delete(e), B(e, t));
    }
    function B(e, t) {
      ((f = new Map(f).set(e, t)),
        v.forEach(function (e) {
          return e();
        }));
    }
    ((l.requestBackgroundPreviews = E),
      (l.getBundledBackgroundPreview = k),
      (l.failBackgroundPreview = I),
      (l.getBackgroundPreviews = T),
      (l.subscribeToBackgroundPreviews = D));
  },
  98,
);
