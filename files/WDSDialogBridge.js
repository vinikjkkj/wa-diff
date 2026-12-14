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
      s = 150,
      u = "[data-wds-dialog-overlay]",
      c = "[data-wds-dialog-content]",
      d = '[aria-modal="true"]';
    function m(e) {
      return e.closest(c);
    }
    function p(e) {
      var t = e.querySelector(d);
      return t != null && o("tabbable").isFocusable(t) ? t : e;
    }
    function _(e, t) {
      return t === e || (t != null && t === e.querySelector(d));
    }
    function f(e, t, n) {
      n == null
        ? e(t.element)
        : n.openOptions == null
          ? e(t.element, t.returnFocusTo, !0)
          : e(t.element, t.returnFocusTo, !0, n.openOptions);
    }
    function g(e) {
      e === void 0 &&
        (e = o("WDSDialogDismissRegistry").createWDSDialogDismissRegistry());
      var t = null,
        n = null,
        r = null,
        a = null,
        i = null,
        l = new Set(),
        u = null,
        c = 0,
        d = !1,
        m = 0,
        p = null,
        _ = new Set(),
        g = !1;
      function y() {
        c++;
      }
      function C() {
        ((p = m), S());
      }
      function b() {
        return m > 0 && p !== m;
      }
      function v(e) {
        return (
          _.add(e),
          function () {
            _.delete(e);
          }
        );
      }
      function S() {
        var e = b();
        if (e !== g) {
          g = e;
          for (var t of _)
            try {
              t();
            } catch (e) {
              h(e);
            }
        }
      }
      function R(e, n) {
        (c++, m++, (d = !0));
        var l = i;
        i = n;
        try {
          ((a = o("WDSPresentationObservers").captureWDSPresentationContext()),
            t != null ? f(t, e, n) : (r = e));
        } finally {
          (I(l), S());
        }
      }
      function L(e, t) {
        if (!(m !== e || !b())) {
          var n = { isOwnerTold: !1, lifetime: i };
          (l.add(n),
            T(),
            self.setTimeout(function () {
              var r = u;
              u = e;
              try {
                t();
              } finally {
                ((u = r), l.delete(n), k(n));
              }
            }, s));
        }
      }
      function E(e) {
        for (var t of l) if (t.lifetime === e && !t.isOwnerTold) return t;
        return null;
      }
      function k(e) {
        var t;
        e.isOwnerTold ||
          ((e.isOwnerTold = !0), (t = e.lifetime) == null || t.onClose());
      }
      function I(e) {
        e != null && E(e) == null && e.onClose();
      }
      function T(t) {
        (y(), (d = !1), C());
        var o = i;
        ((i = null),
          e.clearDialogDismissHandler(),
          n != null
            ? t == null
              ? n()
              : n(t)
            : r != null && ((r = null), (a = null)),
          I(o));
      }
      return {
        dismissRegistry: e,
        openWDSDialog: function (t) {
          return R({ element: t, returnFocusTo: null }, null);
        },
        openWDSDialogWithLifetime: function (t, n, r, o) {
          var e = { onClose: n, openOptions: o };
          try {
            R({ element: t, returnFocusTo: r }, e);
          } catch (t) {
            throw (i === e && (i = null), t);
          }
          return {
            close: function (n) {
              var t = E(e);
              return t != null ? (k(t), !0) : i !== e ? !1 : (T(n), !0);
            },
            isCurrent: function () {
              return i === e || E(e) != null;
            },
          };
        },
        captureWDSDialogRequestCheckpoint: function () {
          var e = c,
            t = !d;
          return function () {
            return t && e === c;
          };
        },
        closeWDSDialog: function () {
          (u == null || u === m) && T();
        },
        getWDSDialogOpenCount: function () {
          return m;
        },
        isWDSDialogOpen: b,
        subscribeToWDSDialogOpenState: v,
        closeWDSDialogToPerform: L,
        closeWDSDialogThen: function (t, n) {
          m !== t ||
            p === t ||
            (T(),
            self.setTimeout(function () {
              m === t && n();
            }, s));
        },
        noteDialogClosed: C,
        noteHostDismissRequest: y,
        registerDialogManager: function (a, l, s) {
          if (((t = a), (n = l), r != null)) {
            var o = r;
            ((r = null), f(a, o, i));
          } else s === !0 && (c++, (d = !0), (p = null), S());
          return function () {
            if (!(t !== a || n !== l)) {
              (y(),
                C(),
                (d = !1),
                (t = null),
                (n = null),
                e.clearDialogDismissHandler());
              var r = i;
              ((i = null), I(r));
            }
          };
        },
        takeOpenedDialogPresentationContext: function () {
          var e = a;
          return ((a = null), e);
        },
      };
    }
    function h(t) {
      try {
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[WDS] dialog open state listener threw",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("wds-dialog-open-state-listener-error");
      } catch (e) {}
    }
    var y = g(o("WDSDialogDismissRegistry").defaultWDSDialogDismissRegistry),
      C = y.captureWDSDialogRequestCheckpoint,
      b = y.closeWDSDialog,
      v = y.closeWDSDialogThen,
      S = y.closeWDSDialogToPerform,
      R = y.getWDSDialogOpenCount,
      L = y.isWDSDialogOpen,
      E = y.noteDialogClosed,
      k = y.openWDSDialog,
      I = y.openWDSDialogWithLifetime,
      T = y.registerDialogManager,
      D = y.subscribeToWDSDialogOpenState,
      x = y.takeOpenedDialogPresentationContext;
    ((l.DIALOG_EXIT_ANIMATION_DURATION = s),
      (l.WDS_DIALOG_OVERLAY_SELECTOR = u),
      (l.getWDSDialogContentContainer = m),
      (l.getWDSDialogFocusFallback = p),
      (l.isWDSDialogFocusPlaceholder = _),
      (l.createWDSDialogBridge = g),
      (l.defaultWDSDialogBridge = y),
      (l.captureWDSDialogRequestCheckpoint = C),
      (l.closeWDSDialog = b),
      (l.closeWDSDialogThen = v),
      (l.closeWDSDialogToPerform = S),
      (l.getWDSDialogOpenCount = R),
      (l.isWDSDialogOpen = L),
      (l.noteDialogClosed = E),
      (l.openWDSDialog = k),
      (l.openWDSDialogWithLifetime = I),
      (l.registerDialogManager = T),
      (l.subscribeToWDSDialogOpenState = D),
      (l.takeOpenedDialogPresentationContext = x));
  },
  98,
);
