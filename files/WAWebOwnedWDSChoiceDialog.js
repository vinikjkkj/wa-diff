__d(
  "WAWebOwnedWDSChoiceDialog",
  ["WAWebModalManager", "WDSDialogBridge"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t === void 0 ? {} : t,
        r = n.closeSupportModal,
        a = r === void 0 ? !1 : r,
        i = n.onDismiss;
      a
        ? o("WAWebModalManager").ModalManager.closeSupportModal()
        : o("WAWebModalManager").ModalManager.close();
      var l = !1,
        s = function (t) {
          if (!(l || !u.isCurrent())) {
            l = !0;
            try {
              t == null || t();
            } catch (e) {
              throw (u.isCurrent() && (l = !1), e);
            }
            u.close();
          }
        },
        u = o("WDSDialogBridge").openWDSDialogWithLifetime(
          e({
            choose: s,
            dismiss: function () {
              return s(i);
            },
          }),
          function () {
            l || ((l = !0), i == null || i());
          },
        );
      return u;
    }
    l.openOwnedWDSChoiceDialog = e;
  },
  98,
);
