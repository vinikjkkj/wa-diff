__d(
  "WDSDialogPresentation",
  ["Promise", "WDSPresentationObservers", "react"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = s || (s = o("react")),
      c = s,
      d = c.useContext,
      m = c.useLayoutEffect,
      p = u.createContext(null),
      _ = u.createContext(null);
    function f(t, r, a, i) {
      i === void 0 &&
        (i = function (t) {
          return t();
        });
      var l = { confirmation: 0, content: 0 },
        s = !1,
        u = null,
        c = !1,
        d = null,
        m = null,
        p = null,
        _ = !1,
        f = function () {
          s = !1;
          var e = y(l);
          !_ &&
            u == null &&
            e != null &&
            ((u = o("WDSPresentationObservers").notifyWDSDialogPresented(
              t,
              e,
              r(),
              e === "confirmation" ? m : null,
            )),
            a == null || a());
        },
        g = {
          closeToPerform: i,
          declare: function (r, o) {
            _ ||
              ((l[r] += 1),
              o != null && (m = o),
              !s &&
                u == null &&
                ((s = !0), (e || (e = n("Promise"))).resolve().then(f)));
          },
          withdraw: function (t) {
            l[t] = Math.max(0, l[t] - 1);
          },
          runAsUserDismissal: function (t) {
            c = !0;
            try {
              t();
            } finally {
              c = !1;
            }
          },
          runAsButtonPress: function (t, n) {
            d = t;
            try {
              n();
            } finally {
              d = null;
            }
          },
        };
      return {
        handle: g,
        noteCloseRequest: function () {
          p == null &&
            !_ &&
            (p = {
              buttonRole: d,
              context: o(
                "WDSPresentationObservers",
              ).captureWDSPresentationContext(),
              dismissal: c ? "user_dismissed" : "closed",
            });
        },
        end: function () {
          _ ||
            ((_ = !0),
            u != null &&
              (p != null
                ? o("WDSPresentationObservers").notifyWDSDialogDismissed(
                    u,
                    p.context,
                    p.dismissal,
                    "request",
                    p.buttonRole,
                  )
                : o("WDSPresentationObservers").notifyWDSDialogDismissed(
                    u,
                    o(
                      "WDSPresentationObservers",
                    ).captureWDSPresentationContext(),
                    "closed",
                    "removal",
                  )));
        },
      };
    }
    function g(e, t, n) {
      var r,
        o = d(p);
      return (
        m(
          function () {
            if (!(!t || o == null))
              return (
                o.declare(e, n),
                function () {
                  return o.withdraw(e);
                }
              );
          },
          [n, o, t, e],
        ),
        (r = o == null ? void 0 : o.runAsUserDismissal) != null ? r : b
      );
    }
    function h() {
      var e,
        t = d(p);
      return (e = t == null ? void 0 : t.runAsButtonPress) != null ? e : v;
    }
    function y(e) {
      return e.confirmation > 0
        ? "confirmation"
        : e.content > 0
          ? "content"
          : null;
    }
    function C() {
      var e, t;
      return (e = (t = d(p)) == null ? void 0 : t.runAsUserDismissal) != null
        ? e
        : b;
    }
    function b(e) {
      e();
    }
    function v(e, t) {
      t();
    }
    ((l.WDSDialogPresentationContext = p),
      (l.WDSDialogCoverContext = _),
      (l.createWDSDialogPresentation = f),
      (l.useWDSDialogPresentationDeclaration = g),
      (l.useWDSDialogButtonPress = h),
      (l.useWDSDialogUserDismissal = C));
  },
  98,
);
