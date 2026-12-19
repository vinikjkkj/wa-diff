__d(
  "WAWebCustomerManagerAccessDeniedNotifier",
  ["WAWebCustomerManagerBenefitGating", "WAWebUserPrefsMeUser"],
  function (t, n, r, o, a, i, l) {
    var e = new Set(),
      s = !1,
      u = null;
    function c(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    function d() {
      o(
        "WAWebCustomerManagerBenefitGating",
      ).customerManagerBenefitGatingEnabled({ suppressExposure: !0 }) &&
        ((s = !0), (u = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()));
      for (var t of Array.from(e)) t();
    }
    function m() {
      if (!s) return !1;
      var e = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      return u == null || e == null || u.equals(e);
    }
    function p() {
      s && ((s = !1), (u = null));
    }
    ((l.subscribeToCustomerManagerAccessDenied = c),
      (l.notifyCustomerManagerAccessDenied = d),
      (l.hasCustomerManagerAccessBeenDenied = m),
      (l.resetCustomerManagerAccessDenied = p));
  },
  98,
);
