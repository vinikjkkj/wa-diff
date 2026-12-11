__d(
  "WAWebHatchSpacePreviews",
  [
    "WALogger",
    "WAWebHatchJsonReaders",
    "WAWebHatchVmConnection",
    "WAWebHatchVmTransport",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 3e4,
      u = 4 * 1024 * 1024,
      c = 300 * 1e3,
      d = new Map(),
      m = { cards: d, thumbnails: d },
      p = m,
      _ = 0,
      f = !1,
      g = null,
      h = 0,
      y = new Set();
    function C() {
      if (self.performance.now() < _) return Promise.resolve(p.thumbnails);
      if (g == null) {
        var e = E(h).finally(function () {
          g === e && (g = null);
        });
        g = e;
      }
      return g;
    }
    function b() {
      return p.thumbnails;
    }
    function v() {
      return p.cards;
    }
    function S() {
      return f;
    }
    function R(e) {
      var t = { listener: e };
      return (
        y.add(t),
        function () {
          y.delete(t);
        }
      );
    }
    function L() {
      ((f = !1), h++, (g = null), (_ = 0), M(m));
    }
    async function E(e) {
      var t = await k();
      return h !== e
        ? d
        : (t != null && ((_ = self.performance.now() + c), (f = !0), M(t)),
          p.thumbnails);
    }
    async function k() {
      var e = await I();
      return (function (e) {
        if (e === null) return N("session", !1);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "response" &&
          "body" in e &&
          "statusCode" in e
        ) {
          var t = e.body,
            n = e.statusCode;
          return D(t, n);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failure" &&
          e.reason === "TOO_LARGE"
        )
          return N("responseTooLarge", !0);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "failure"
        )
          return N("transport", !1);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "rejected"
        )
          return N("rejected", !0);
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.kind === "unreadable"
        )
          return N("malformedResponse", !0);
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    async function I() {
      var e = await o("WAWebHatchVmConnection").connectHatchVmApi();
      if (e == null) return null;
      var t = await T(e);
      return t.kind === "failure" && t.reason !== "TOO_LARGE" ? T(e) : t;
    }
    function T(e) {
      return e.exchange(
        "GET",
        o("WAWebHatchVmTransport").JarvisPaths.SPACES_CATALOG,
        { timeoutMs: s },
      );
    }
    function D(e, t) {
      if (t < 200 || t >= 300) return N("http." + t, t < 500);
      if (e.length > u) return N("responseTooLarge", !0);
      var n = x(e);
      return n == null
        ? N("malformedResponse", !0)
        : {
            cards: $(n, "preview_card_url"),
            thumbnails: $(n, "thumbnail_url"),
          };
    }
    function x(e) {
      try {
        return o("WAWebHatchJsonReaders").readArray(
          JSON.parse(new TextDecoder().decode(e)),
          "spaces",
        );
      } catch (e) {
        return null;
      }
    }
    function $(e, t) {
      var n = new Map();
      for (var r of e) {
        var a = o("WAWebHatchJsonReaders").readString(r, "slug"),
          i = P(r, t);
        a != null && a !== "" && i != null && !n.has(a) && n.set(a, i);
      }
      return n;
    }
    function P(e, t) {
      var n = o("WAWebHatchJsonReaders").readString(
        o("WAWebHatchJsonReaders").readObject(e, "preview_image"),
        t,
      );
      return n == null ||
        o("WAWebHatchJsonReaders").readBool(e, "is_shared") === !0
        ? null
        : o("WAWebHatchVmTransport").JarvisPaths.SPACE_IMAGE(n);
    }
    function N(t, n) {
      var r = o("WALogger").WARN(
        e ||
          (e = babelHelpers.taggedTemplateLiteralLoose([
            "hatch-space-previews/load-failed reason=",
            "",
          ])),
        t,
      );
      return (n && r.sendLogs("hatch-space-previews-load-failed"), null);
    }
    function M(e) {
      if (p !== e) {
        p = e;
        for (var t of Array.from(y)) t.listener();
      }
    }
    ((l.requestHatchSpacePreviewRoutes = C),
      (l.getHatchSpacePreviewRoutes = b),
      (l.getHatchSpaceCardPreviewRoutes = v),
      (l.hasHatchSpacePreviewRoutesLoaded = S),
      (l.subscribeToHatchSpacePreviewRoutes = R),
      (l.clearHatchSpacePreviewRoutes = L));
  },
  98,
);
