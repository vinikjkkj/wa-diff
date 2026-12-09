__d(
  "WAWebHatchPreapprovedPurchasesStore",
  [
    "WALogger",
    "WAWebHatchPermissions",
    "WAWebHatchVmConnection",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = { phase: "loading", purchases: [] },
      c = new Set(),
      d = u,
      m = [],
      p = c,
      _ = c,
      f = 0,
      g = 0,
      h = !1,
      y = new Set();
    async function C() {
      T();
      var e = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      f++;
      var t = f;
      d.phase === "failed" &&
        D(babelHelpers.extends({}, d, { phase: "loading" }));
      var n = await L();
      o("WAWebHatchVmConnection").getHatchVmAccountGeneration() === e &&
        (n.kind === "ok"
          ? t > g &&
            ((g = t), (m = n.value), D({ phase: "loaded", purchases: I(m) }))
          : d.phase !== "loaded" &&
            t === f &&
            D(babelHelpers.extends({}, d, { phase: "failed" })));
    }
    async function b(e) {
      var t = d.purchases.find(function (t) {
        var n = t.id;
        return n === e;
      });
      if (t == null || _.has(e)) return null;
      var n = o("WAWebHatchVmConnection").getHatchVmAccountGeneration();
      ((_ = new Set(_).add(e)), x());
      var r = await E(t);
      return (
        o("WAWebHatchVmConnection").getHatchVmAccountGeneration() === n &&
          k(e, r.kind === "ok"),
        r
      );
    }
    function v() {
      return d;
    }
    function S() {
      return _;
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
    async function L() {
      try {
        return await o("WAWebHatchPermissions").readHatchPreapprovedPurchases();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-preapproved-purchases: read rejected",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("hatch-preapproved-purchases-read-rejected"),
          { kind: "unavailable", reason: "threw" }
        );
      }
    }
    async function E(e) {
      try {
        return await o("WAWebHatchPermissions").cancelHatchPreapprovedPurchase(
          e,
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "hatch-preapproved-purchases: cancel rejected",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("hatch-preapproved-purchases-cancel-rejected"),
          { kind: "unavailable", reason: "exchange_failed" }
        );
      }
    }
    function k(e, t) {
      ((_ = new Set(
        Array.from(_).filter(function (t) {
          return t !== e;
        }),
      )),
        t
          ? ((p = new Set(p).add(e)),
            D(babelHelpers.extends({}, d, { purchases: I(m) })))
          : x());
    }
    function I(e) {
      return e.filter(function (e) {
        var t = e.id;
        return !p.has(t);
      });
    }
    function T() {
      h ||
        ((h = !0),
        o("WAWebHatchVmConnection").subscribeToHatchVmAccountChange(
          function () {
            ((m = []), (p = c), (_ = c), (d = u), x());
          },
        ));
    }
    function D(e) {
      (e.phase === d.phase && e.purchases === d.purchases) || ((d = e), x());
    }
    function x() {
      for (var e of Array.from(y)) e.listener();
    }
    ((l.refreshHatchPreapprovedPurchases = C),
      (l.cancelListedHatchPreapprovedPurchase = b),
      (l.getHatchPreapprovedPurchasesSnapshot = v),
      (l.getHatchPreapprovedPurchasesCancellingIds = S),
      (l.subscribeToHatchPreapprovedPurchases = R));
  },
  98,
);
