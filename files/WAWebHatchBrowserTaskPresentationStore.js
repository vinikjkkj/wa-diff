__d(
  "WAWebHatchBrowserTaskPresentationStore",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebHatchBrowserTask",
    "WAWebHatchBrowserTaskCompletionSafety",
    "WAWebHatchBrowserTaskState",
    "WAWebHatchLinkedAccountEpoch",
    "WAWebHatchLinkedAccountIdentity",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = 200,
      c = 20,
      d = new Map(),
      m = new Map(),
      p = new Map(),
      _ = new Map(),
      f = new Map(),
      g = !1;
    function h(t) {
      var n = o("WAWebHatchBrowserTask").decodeHatchBrowserTask(t);
      if (n == null) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "hatch-browser-task/presentation-without-task-id",
            ])),
        );
        return;
      }
      y(n);
    }
    function y(e) {
      var t;
      L();
      var n = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(
          e.browserTaskID,
        ),
        r = o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).getPushedBrowserTaskVersion(n);
      if (
        (o(
          "WAWebHatchBrowserTaskCompletionSafety",
        ).raisePushedBrowserTaskVersionHighWater(n, e.version),
        $(),
        !(
          D(e.version, (t = d.get(n)) == null ? void 0 : t.version) ||
          D(e.version, r)
        ))
      ) {
        var a = d.get(n);
        (a != null && k(n, a),
          d.delete(n),
          d.set(n, e),
          p.set(n, o("WATimeUtils").unixTimeMs()),
          $(),
          E(f.get(n)));
      }
    }
    function C(e, t) {
      var n,
        r = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e);
      if (!x(r)) {
        var a = d.get(r);
        if (t == null || a == null || I(r, t, a)) return a;
        for (
          var i = (n = m.get(r)) != null ? n : [], l = i.length - 1;
          l >= 0;
          l--
        )
          if (I(r, t, i[l])) return i[l];
        return null;
      }
    }
    function b(e, t, n) {
      return I(
        o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        t,
        n,
      );
    }
    function v(e) {
      var t = 0;
      for (var n of (r =
        (a = _.get(
          o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        )) == null
          ? void 0
          : a.keys()) != null
        ? r
        : []) {
        var r, a;
        t = Math.max(t, n);
      }
      return t;
    }
    function S(e, t) {
      var n,
        r = t.generation;
      if (!(r == null || r <= 0)) {
        L();
        var a = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
          i = (n = _.get(a)) != null ? n : new Map();
        i.has(r) || (i.set(r, t.updatedAtMs), _.set(a, i), E(f.get(a)));
      }
    }
    function R(e, t) {
      var n;
      L();
      var r = o("WAWebHatchBrowserTaskState").normalizedBrowserTaskID(e),
        a = (n = f.get(r)) != null ? n : new Set();
      f.set(r, a);
      var i = function () {
        return t();
      };
      return (
        a.add(i),
        function () {
          (a.delete(i), a.size === 0 && f.get(r) === a && f.delete(r));
        }
      );
    }
    function L() {
      g ||
        ((g = !0),
        o(
          "WAWebHatchLinkedAccountIdentity",
        ).subscribeToHatchLinkedAccountChange(function () {
          (d.clear(),
            m.clear(),
            p.clear(),
            _.clear(),
            o(
              "WAWebHatchBrowserTaskCompletionSafety",
            ).resetBrowserTaskCompletionSafetyForAccount(
              o("WAWebHatchLinkedAccountEpoch").getHatchLinkedAccountEpoch(),
            ),
            f.forEach(E));
        }));
    }
    function E(e) {
      e == null ||
        e.forEach(function (e) {
          try {
            e();
          } catch (e) {
            o("WALogger")
              .WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "hatch-browser-task/presentation-listener-failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("hatch-browser-task-presentation-listener-failed");
          }
        });
    }
    function k(e, t) {
      var n,
        r = (n = m.get(e)) != null ? n : [];
      (r.push(t), r.length > c && r.shift(), m.set(e, r));
    }
    function I(e, t, n) {
      var r = n.updatedAtMs,
        o = T(e, t);
      return r == null ? o == null : r >= t.updatedAtMs && (o == null || r < o);
    }
    function T(e, t) {
      var n = t.generation;
      if (n == null) return null;
      var r = null;
      for (var o of (a = _.get(e)) != null ? a : []) {
        var a,
          i = o[0],
          l = o[1];
        i > n && l > t.updatedAtMs && (r == null || l < r) && (r = l);
      }
      return r;
    }
    function D(e, t) {
      return e != null && t != null && e < t;
    }
    function x(e) {
      var t = p.get(e);
      return (
        t != null &&
        o("WATimeUtils").unixTimeMs() - t > o("WATimeUtils").WEEK_MILLISECONDS
      );
    }
    function $() {
      var e = [];
      for (var t of d.keys()) {
        if (d.size <= u && !x(t)) break;
        (d.delete(t), m.delete(t), p.delete(t), e.push(t));
      }
      e.forEach(function (e) {
        return E(f.get(e));
      });
    }
    ((l.applyHatchBrowserTaskPresentationPayload = h),
      (l.applyHatchBrowserTaskPresentation = y),
      (l.getHatchBrowserTaskPresentation = C),
      (l.fitsHatchBrowserTaskCard = b),
      (l.newestHatchBrowserTaskCardGeneration = v),
      (l.noteHatchBrowserTaskCard = S),
      (l.subscribeToHatchBrowserTaskPresentation = R));
  },
  98,
);
