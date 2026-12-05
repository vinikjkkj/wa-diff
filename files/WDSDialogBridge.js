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
      s = 150;
    function u(e, t, n) {
      n == null
        ? e(t.element)
        : n.openOptions == null
          ? e(t.element, t.returnFocusTo, !0)
          : e(t.element, t.returnFocusTo, !0, n.openOptions);
    }
    function c(e) {
      e === void 0 &&
        (e = o("WDSDialogDismissRegistry").createWDSDialogDismissRegistry());
      var t = null,
        n = null,
        r = null,
        a = null,
        i = null,
        l = 0,
        c = !1,
        m = 0,
        p = null,
        _ = new Set(),
        f = !1;
      function g() {
        l++;
      }
      function h() {
        ((p = m), b());
      }
      function y() {
        return m > 0 && p !== m;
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
              d(e);
            }
        }
      }
      function v(e, n) {
        (l++, m++, (c = !0));
        var s = i;
        i = n;
        try {
          ((a = o("WDSPresentationObservers").captureWDSPresentationContext()),
            t != null ? u(t, e, n) : (r = e));
        } finally {
          (s == null || s.onClose(), b());
        }
      }
      function S(t) {
        (g(), (c = !1), h());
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
            t = !c;
          return function () {
            return t && e === l;
          };
        },
        closeWDSDialog: function () {
          return S();
        },
        getWDSDialogOpenCount: function () {
          return m;
        },
        isWDSDialogOpen: y,
        subscribeToWDSDialogOpenState: C,
        closeWDSDialogThen: function (t, n) {
          m !== t ||
            p === t ||
            (S(),
            self.setTimeout(function () {
              m === t && n();
            }, s));
        },
        noteDialogClosed: h,
        noteHostDismissRequest: g,
        registerDialogManager: function (a, s, d) {
          if (((t = a), (n = s), r != null)) {
            var o = r;
            ((r = null), u(a, o, i));
          } else d === !0 && (l++, (c = !0), (p = null), b());
          return function () {
            if (!(t !== a || n !== s)) {
              (g(),
                h(),
                (c = !1),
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
    function d(t) {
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
    var m = c(o("WDSDialogDismissRegistry").defaultWDSDialogDismissRegistry),
      p = m.captureWDSDialogRequestCheckpoint,
      _ = m.closeWDSDialog,
      f = m.closeWDSDialogThen,
      g = m.getWDSDialogOpenCount,
      h = m.isWDSDialogOpen,
      y = m.noteDialogClosed,
      C = m.openWDSDialog,
      b = m.openWDSDialogWithLifetime,
      v = m.registerDialogManager,
      S = m.subscribeToWDSDialogOpenState,
      R = m.takeOpenedDialogPresentationContext;
    ((l.DIALOG_EXIT_ANIMATION_DURATION = s),
      (l.createWDSDialogBridge = c),
      (l.defaultWDSDialogBridge = m),
      (l.captureWDSDialogRequestCheckpoint = p),
      (l.closeWDSDialog = _),
      (l.closeWDSDialogThen = f),
      (l.getWDSDialogOpenCount = g),
      (l.isWDSDialogOpen = h),
      (l.noteDialogClosed = y),
      (l.openWDSDialog = C),
      (l.openWDSDialogWithLifetime = b),
      (l.registerDialogManager = v),
      (l.subscribeToWDSDialogOpenState = S),
      (l.takeOpenedDialogPresentationContext = R));
  },
  98,
);
