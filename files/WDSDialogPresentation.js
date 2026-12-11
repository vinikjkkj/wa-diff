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
      p = u.createContext(null);
    function _(t, r, a) {
      var i = { confirmation: 0, content: 0 },
        l = !1,
        s = null,
        u = !1,
        c = null,
        d = null,
        m = null,
        p = !1,
        _ = function () {
          l = !1;
          var e = h(i);
          !p &&
            s == null &&
            e != null &&
            ((s = o("WDSPresentationObservers").notifyWDSDialogPresented(
              t,
              e,
              r(),
              e === "confirmation" ? d : null,
            )),
            a == null || a());
        },
        f = {
          declare: function (r, o) {
            p ||
              ((i[r] += 1),
              o != null && (d = o),
              !l &&
                s == null &&
                ((l = !0), (e || (e = n("Promise"))).resolve().then(_)));
          },
          withdraw: function (t) {
            i[t] = Math.max(0, i[t] - 1);
          },
          runAsUserDismissal: function (t) {
            u = !0;
            try {
              t();
            } finally {
              u = !1;
            }
          },
          runAsButtonPress: function (t, n) {
            c = t;
            try {
              n();
            } finally {
              c = null;
            }
          },
        };
      return {
        handle: f,
        noteCloseRequest: function () {
          m == null &&
            !p &&
            (m = {
              buttonRole: c,
              context: o(
                "WDSPresentationObservers",
              ).captureWDSPresentationContext(),
              dismissal: u ? "user_dismissed" : "closed",
            });
        },
        end: function () {
          p ||
            ((p = !0),
            s != null &&
              (m != null
                ? o("WDSPresentationObservers").notifyWDSDialogDismissed(
                    s,
                    m.context,
                    m.dismissal,
                    "request",
                    m.buttonRole,
                  )
                : o("WDSPresentationObservers").notifyWDSDialogDismissed(
                    s,
                    o(
                      "WDSPresentationObservers",
                    ).captureWDSPresentationContext(),
                    "closed",
                    "removal",
                  )));
        },
      };
    }
    function f(e, t, n) {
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
        (r = o == null ? void 0 : o.runAsUserDismissal) != null ? r : C
      );
    }
    function g() {
      var e,
        t = d(p);
      return (e = t == null ? void 0 : t.runAsButtonPress) != null ? e : b;
    }
    function h(e) {
      return e.confirmation > 0
        ? "confirmation"
        : e.content > 0
          ? "content"
          : null;
    }
    function y() {
      var e, t;
      return (e = (t = d(p)) == null ? void 0 : t.runAsUserDismissal) != null
        ? e
        : C;
    }
    function C(e) {
      e();
    }
    function b(e, t) {
      t();
    }
    ((l.WDSDialogPresentationContext = p),
      (l.createWDSDialogPresentation = _),
      (l.useWDSDialogPresentationDeclaration = f),
      (l.useWDSDialogButtonPress = g),
      (l.useWDSDialogUserDismissal = y));
  },
  98,
);
