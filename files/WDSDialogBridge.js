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
        l = 0,
        u = !1,
        c = 0,
        d = null,
        m = new Set(),
        p = !1;
      function _() {
        l++;
      }
      function g() {
        ((d = c), b());
      }
      function y() {
        return c > 0 && d !== c;
      }
      function C(e) {
        return (
          m.add(e),
          function () {
            m.delete(e);
          }
        );
      }
      function b() {
        var e = y();
        if (e !== p) {
          p = e;
          for (var t of m)
            try {
              t();
            } catch (e) {
              h(e);
            }
        }
      }
      function v(e, n) {
        (l++, c++, (u = !0));
        var s = i;
        i = n;
        try {
          ((a = o("WDSPresentationObservers").captureWDSPresentationContext()),
            t != null ? f(t, e, n) : (r = e));
        } finally {
          (s == null || s.onClose(), b());
        }
      }
      function S(t) {
        (_(), (u = !1), g());
        var o = i;
        ((i = null),
          e.clearDialogDismissHandler(),
          n != null
            ? t == null
              ? n()
              : n(t)
            : r != null && ((r = null), (a = null)),
          o == null || o.onClose());
      }
      return {
        dismissRegistry: e,
        openWDSDialog: function (t) {
          return v({ element: t, returnFocusTo: null }, null);
        },
        openWDSDialogWithLifetime: function (t, n, r, o) {
          var e = { onClose: n, openOptions: o };
          try {
            v({ element: t, returnFocusTo: r }, e);
          } catch (t) {
            throw (i === e && (i = null), t);
          }
          return {
            close: function (n) {
              return i !== e ? !1 : (S(n), !0);
            },
            isCurrent: function () {
              return i === e;
            },
          };
        },
        captureWDSDialogRequestCheckpoint: function () {
          var e = l,
            t = !u;
          return function () {
            return t && e === l;
          };
        },
        closeWDSDialog: function () {
          return S();
        },
        getWDSDialogOpenCount: function () {
          return c;
        },
        isWDSDialogOpen: y,
        subscribeToWDSDialogOpenState: C,
        closeWDSDialogThen: function (t, n) {
          c !== t ||
            d === t ||
            (S(),
            self.setTimeout(function () {
              c === t && n();
            }, s));
        },
        noteDialogClosed: g,
        noteHostDismissRequest: _,
        registerDialogManager: function (a, s, c) {
          if (((t = a), (n = s), r != null)) {
            var o = r;
            ((r = null), f(a, o, i));
          } else c === !0 && (l++, (u = !0), (d = null), b());
          return function () {
            if (!(t !== a || n !== s)) {
              (_(),
                g(),
                (u = !1),
                (t = null),
                (n = null),
                e.clearDialogDismissHandler());
              var r = i;
              ((i = null), r == null || r.onClose());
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
      S = y.getWDSDialogOpenCount,
      R = y.isWDSDialogOpen,
      L = y.noteDialogClosed,
      E = y.openWDSDialog,
      k = y.openWDSDialogWithLifetime,
      I = y.registerDialogManager,
      T = y.subscribeToWDSDialogOpenState,
      D = y.takeOpenedDialogPresentationContext;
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
      (l.getWDSDialogOpenCount = S),
      (l.isWDSDialogOpen = R),
      (l.noteDialogClosed = L),
      (l.openWDSDialog = E),
      (l.openWDSDialogWithLifetime = k),
      (l.registerDialogManager = I),
      (l.subscribeToWDSDialogOpenState = T),
      (l.takeOpenedDialogPresentationContext = D));
  },
  98,
);
