__d(
  "WDSDialogBridge",
  [
    "WALogger",
    "WDSDialogDismissRegistry",
    "WDSPresentationObservers",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 150,
      u = "[data-wds-dialog-overlay]";
    function c(e, t, n) {
      n == null
        ? e(t.element)
        : n.openOptions == null
          ? e(t.element, t.returnFocusTo, !0)
          : e(t.element, t.returnFocusTo, !0, n.openOptions);
    }
    function d(e) {
      e === void 0 &&
        (e = o("WDSDialogDismissRegistry").createWDSDialogDismissRegistry());
      var t = null,
        n = null,
        r = null,
        a = null,
        i = null,
        l = 0,
        u = !1,
        d = 0,
        p = null,
        _ = new Set(),
        f = !1;
      function g() {
        l++;
      }
      function h() {
        ((p = d), b());
      }
      function y() {
        return d > 0 && p !== d;
      }
      function C(e) {
        return (
          _.add(e),
          function () {
            _.delete(e);
          }
        );
      }
      function b() {
        var e = y();
        if (e !== f) {
          f = e;
          for (var t of _)
            try {
              t();
            } catch (e) {
              m(e);
            }
        }
      }
      function v(e, n) {
        (l++, d++, (u = !0));
        var s = i;
        i = n;
        try {
          ((a = o("WDSPresentationObservers").captureWDSPresentationContext()),
            t != null ? c(t, e, n) : (r = e));
        } finally {
          (s == null || s.onClose(), b());
        }
      }
      function S(t) {
        (g(), (u = !1), h());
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
          return d;
        },
        isWDSDialogOpen: y,
        subscribeToWDSDialogOpenState: C,
        closeWDSDialogThen: function (t, n) {
          d !== t ||
            p === t ||
            (S(),
            self.setTimeout(function () {
              d === t && n();
            }, s));
        },
        noteDialogClosed: h,
        noteHostDismissRequest: g,
        registerDialogManager: function (a, s, d) {
          if (((t = a), (n = s), r != null)) {
            var o = r;
            ((r = null), c(a, o, i));
          } else d === !0 && (l++, (u = !0), (p = null), b());
          return function () {
            if (!(t !== a || n !== s)) {
              (g(),
                h(),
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
    function m(t) {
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
    var p = d(o("WDSDialogDismissRegistry").defaultWDSDialogDismissRegistry),
      _ = p.captureWDSDialogRequestCheckpoint,
      f = p.closeWDSDialog,
      g = p.closeWDSDialogThen,
      h = p.getWDSDialogOpenCount,
      y = p.isWDSDialogOpen,
      C = p.noteDialogClosed,
      b = p.openWDSDialog,
      v = p.openWDSDialogWithLifetime,
      S = p.registerDialogManager,
      R = p.subscribeToWDSDialogOpenState,
      L = p.takeOpenedDialogPresentationContext;
    ((l.DIALOG_EXIT_ANIMATION_DURATION = s),
      (l.WDS_DIALOG_OVERLAY_SELECTOR = u),
      (l.createWDSDialogBridge = d),
      (l.defaultWDSDialogBridge = p),
      (l.captureWDSDialogRequestCheckpoint = _),
      (l.closeWDSDialog = f),
      (l.closeWDSDialogThen = g),
      (l.getWDSDialogOpenCount = h),
      (l.isWDSDialogOpen = y),
      (l.noteDialogClosed = C),
      (l.openWDSDialog = b),
      (l.openWDSDialogWithLifetime = v),
      (l.registerDialogManager = S),
      (l.subscribeToWDSDialogOpenState = R),
      (l.takeOpenedDialogPresentationContext = L));
  },
  98,
);
