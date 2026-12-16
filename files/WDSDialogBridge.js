__d(
  "WDSDialogBridge",
  [
    "WALogger",
    "WDSDialogDismissRegistry",
    "WDSPresentationObservers",
    "getErrorSafe",
    "tabbable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = 150,
      d = "[data-wds-dialog-overlay]",
      m = "[data-wds-dialog-content]",
      p = '[aria-modal="true"]';
    function _(e) {
      return e.closest(m);
    }
    function f(e) {
      var t = e.querySelector(p);
      return t != null && o("tabbable").isFocusable(t) ? t : e;
    }
    function g(e, t) {
      return t === e || (t != null && t === e.querySelector(p));
    }
    var h = {
      close: function () {
        return !1;
      },
      isCurrent: function () {
        return !1;
      },
    };
    function y(e, t, n) {
      n == null
        ? e(t.element)
        : n.openOptions == null
          ? e(t.element, t.returnFocusTo, !0)
          : e(t.element, t.returnFocusTo, !0, n.openOptions);
    }
    function C(t) {
      t === void 0 &&
        (t = o("WDSDialogDismissRegistry").createWDSDialogDismissRegistry());
      var n = null,
        r = null,
        a = null,
        i = null,
        l = null,
        s = null,
        u = null,
        d = new Set(),
        m = null,
        p = new Set(),
        _ = !1,
        f = 0,
        g = !1,
        C = 0,
        R = null,
        L = new Set(),
        E = !1;
      function k() {
        f++;
      }
      function I() {
        ((R = C), x());
      }
      function T() {
        return C > 0 && R !== C;
      }
      function D(e) {
        return (
          L.add(e),
          function () {
            L.delete(e);
          }
        );
      }
      function x() {
        var e = T();
        if (e !== E) {
          E = e;
          for (var t of L)
            try {
              t();
            } catch (e) {
              v(e);
            }
        }
      }
      function $(e, t) {
        (f++, C++, (g = !0));
        var r = l;
        l = t;
        try {
          ((i = o("WDSPresentationObservers").captureWDSPresentationContext()),
            n != null ? y(n, e, t) : (a = e));
        } finally {
          try {
            P(r);
          } finally {
            x();
          }
        }
      }
      function P(e) {
        try {
          N();
        } finally {
          H(e);
        }
      }
      function N() {
        var e = u;
        ((u = null), e == null || e.onClose());
      }
      function M(t, n, r) {
        n === void 0 && (n = b);
        var a = w(),
          i = s;
        if (i == null || a != null)
          return (
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[WDS] child dialog refused: ",
                  "",
                ])),
              a != null ? a : "its host cannot show one",
            ),
            n(),
            h
          );
        var l = { onClose: n };
        u = l;
        try {
          i(t, r);
        } catch (e) {
          throw ((u = null), e);
        }
        return {
          close: function () {
            return u !== l ? !1 : (B(), !0);
          },
          isCurrent: function () {
            return u === l;
          },
        };
      }
      function w() {
        if (s == null || A() != null) return A();
        var e = C;
        return (O(), C === e ? A() : "its parent was replaced");
      }
      function A() {
        return u != null
          ? "a child dialog is already open"
          : T()
            ? null
            : "no dialog is presented";
      }
      function F(e) {
        if (u != null) {
          var t = C,
            n = function () {
              if (p.delete(n)) {
                var r = m;
                m = t;
                try {
                  e();
                } catch (e) {
                  S(e);
                } finally {
                  m = r;
                }
              }
            };
          (p.add(n), B(n));
        }
      }
      function O() {
        for (var e of Array.from(p)) e();
      }
      function B(e) {
        if (!(u == null && e == null))
          try {
            s == null ? e == null || e() : s(null, null, e);
          } finally {
            N();
          }
      }
      function W() {
        return (u == null ? 1 : 2) * c;
      }
      function q(e, t) {
        if (!(C !== e || !T())) {
          var n = { isOwnerTold: !1, lifetime: l };
          d.add(n);
          var r = W(),
            o = !1;
          try {
            z(void 0, function () {
              o = !0;
            });
          } finally {
            o
              ? self.setTimeout(function () {
                  var r = m;
                  m = e;
                  try {
                    t();
                  } finally {
                    ((m = r), d.delete(n), V(n));
                  }
                }, r)
              : (d.delete(n), V(n));
          }
        }
      }
      function U(e) {
        for (var t of d) if (t.lifetime === e && !t.isOwnerTold) return t;
        return null;
      }
      function V(e) {
        var t;
        e.isOwnerTold ||
          ((e.isOwnerTold = !0), (t = e.lifetime) == null || t.onClose());
      }
      function H(e) {
        e != null && U(e) == null && e.onClose();
      }
      function G(e) {
        var t = _;
        _ = !0;
        try {
          e();
        } finally {
          _ = t;
        }
      }
      function z(e, n) {
        (k(), (g = !1), I());
        var o = l;
        ((l = null), t.clearDialogDismissHandler());
        try {
          (r != null
            ? e == null
              ? r()
              : r(e)
            : a != null && ((a = null), (i = null)),
            n == null || n());
        } finally {
          P(o);
        }
      }
      return {
        dismissRegistry: t,
        openWDSDialog: function (t) {
          return $({ element: t, returnFocusTo: null }, null);
        },
        openWDSDialogWithLifetime: function (t, n, r, o) {
          var e = { onClose: n, openOptions: o };
          try {
            $({ element: t, returnFocusTo: r }, e);
          } catch (t) {
            throw (l === e && (l = null), t);
          }
          return {
            close: function (n) {
              var t = U(e);
              return t != null ? (V(t), !0) : l !== e ? !1 : (z(n), !0);
            },
            isCurrent: function () {
              return l === e || U(e) != null;
            },
          };
        },
        captureWDSDialogRequestCheckpoint: function () {
          var e = f,
            t = !g;
          return function () {
            return t && e === f;
          };
        },
        closeWDSDialog: function () {
          _ ? B() : (m == null || m === C) && z();
        },
        runChildDialogDismissal: G,
        closeWDSChildDialogToPerform: F,
        openWDSChildDialog: M,
        closeWDSChildDialog: function () {
          return B();
        },
        getWDSDialogOpenCount: function () {
          return C;
        },
        isWDSDialogOpen: T,
        subscribeToWDSDialogOpenState: D,
        closeWDSDialogToPerform: q,
        closeWDSDialogThen: function (t, n) {
          if (!(C !== t || R === t)) {
            if (_) {
              B(function () {
                if (C === t && R !== t)
                  try {
                    n();
                  } catch (e) {
                    S(e);
                  }
              });
              return;
            }
            var e = W(),
              r = !1;
            try {
              z(void 0, function () {
                r = !0;
              });
            } finally {
              r &&
                self.setTimeout(function () {
                  C === t && n();
                }, e);
            }
          }
        },
        noteDialogClosed: I,
        noteHostDismissRequest: k,
        registerDialogManager: function (o, i, u, c) {
          if (((n = o), (r = i), (s = c), a != null)) {
            var e = a;
            ((a = null), y(o, e, l));
          } else u === !0 && (f++, (g = !0), (R = null), x());
          return function () {
            if (!(n !== o || r !== i)) {
              (k(),
                I(),
                (g = !1),
                (n = null),
                (r = null),
                (s = null),
                t.clearDialogDismissHandler());
              var e = l;
              l = null;
              try {
                P(e);
              } finally {
                O();
              }
            }
          };
        },
        takeOpenedDialogPresentationContext: function () {
          var e = i;
          return ((i = null), e);
        },
      };
    }
    function b() {}
    function v(e) {
      try {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[WDS] dialog open state listener threw",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("wds-dialog-open-state-listener-error");
      } catch (e) {}
    }
    function S(e) {
      try {
        o("WALogger")
          .ERROR(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "[WDS] closeWDSDialogThen callback threw",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("wds-dialog-after-exit-error");
      } catch (e) {}
    }
    var R = C(o("WDSDialogDismissRegistry").defaultWDSDialogDismissRegistry),
      L = R.captureWDSDialogRequestCheckpoint,
      E = R.closeWDSChildDialog,
      k = R.closeWDSDialog,
      I = R.closeWDSDialogThen,
      T = R.closeWDSDialogToPerform,
      D = R.getWDSDialogOpenCount,
      x = R.isWDSDialogOpen,
      $ = R.noteDialogClosed,
      P = R.openWDSChildDialog,
      N = R.openWDSDialog,
      M = R.openWDSDialogWithLifetime,
      w = R.registerDialogManager,
      A = R.subscribeToWDSDialogOpenState,
      F = R.takeOpenedDialogPresentationContext;
    ((l.DIALOG_EXIT_ANIMATION_DURATION = c),
      (l.WDS_DIALOG_OVERLAY_SELECTOR = d),
      (l.getWDSDialogContentContainer = _),
      (l.getWDSDialogFocusFallback = f),
      (l.isWDSDialogFocusPlaceholder = g),
      (l.createWDSDialogBridge = C),
      (l.defaultWDSDialogBridge = R),
      (l.captureWDSDialogRequestCheckpoint = L),
      (l.closeWDSChildDialog = E),
      (l.closeWDSDialog = k),
      (l.closeWDSDialogThen = I),
      (l.closeWDSDialogToPerform = T),
      (l.getWDSDialogOpenCount = D),
      (l.isWDSDialogOpen = x),
      (l.noteDialogClosed = $),
      (l.openWDSChildDialog = P),
      (l.openWDSDialog = N),
      (l.openWDSDialogWithLifetime = M),
      (l.registerDialogManager = w),
      (l.subscribeToWDSDialogOpenState = A),
      (l.takeOpenedDialogPresentationContext = F));
  },
  98,
);
