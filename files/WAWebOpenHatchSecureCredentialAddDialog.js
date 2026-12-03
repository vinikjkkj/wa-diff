__d(
  "WAWebOpenHatchSecureCredentialAddDialog",
  [
    "WAWebHatchSecureCredentialAddDialog.react",
    "WDSDialogBridge",
    "WDSDialogDismissRegistry",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = e.useEffect,
      c = 0;
    function d(e, t, n, a, i, l, u) {
      var d = !1,
        p = function () {
          d || ((d = !0), i == null || i());
        };
      o("WDSDialogBridge").openWDSDialog(
        s.jsx(
          m,
          {
            onDismissedByManager: i != null ? p : null,
            children: s.jsx(r("WAWebHatchSecureCredentialAddDialog.react"), {
              featureEntryPoint: t,
              initialWebsite: n,
              locksWebsite: u === !0,
              onClose:
                i != null
                  ? function () {
                      (d || o("WDSDialogBridge").closeWDSDialog(), p());
                    }
                  : o("WDSDialogBridge").closeWDSDialog,
              onSaved:
                i != null
                  ? function (t, n) {
                      return d ? null : e(t, n);
                    }
                  : e,
              operation: l,
              requestId: a,
            }),
          },
          ++c,
        ),
      );
    }
    function m(e) {
      var t = e.children,
        n = e.onDismissedByManager;
      return (
        u(
          function () {
            return n != null
              ? o("WDSDialogDismissRegistry").registerDialogDismissHandler(n)
              : void 0;
          },
          [n],
        ),
        t
      );
    }
    ((m.displayName = m.name + " [from " + i.id + "]"),
      (l.openHatchSecureCredentialAddDialog = d));
  },
  98,
);
