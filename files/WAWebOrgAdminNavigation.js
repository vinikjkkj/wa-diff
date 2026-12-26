__d(
  "WAWebOrgAdminNavigation",
  [],
  function (t, n, r, o, a, i) {
    var e = {
        activePage: "home",
        disabled: !1,
        organizations: [],
        selectedOrganizationID: "",
        switchDisabled: !1,
      },
      l = e,
      s = null,
      u = null,
      c = null,
      d = 0,
      m = new Set();
    function p() {
      return l;
    }
    function _(e) {
      return (
        m.add(e),
        function () {
          m.delete(e);
        }
      );
    }
    function f(e) {
      ((l = e),
        m.forEach(function (e) {
          return e();
        }));
    }
    function g() {
      return s;
    }
    function h(e) {
      ((s = e),
        m.forEach(function (e) {
          return e();
        }));
    }
    function y() {
      ((d += 1), (s = null), f(e));
    }
    function C() {
      return ((d += 1), h(null), d);
    }
    function b() {
      return d;
    }
    function v(e) {
      return e === d;
    }
    function S(e, t) {
      return (
        (u = e),
        (c = t),
        function () {
          u === e &&
            ((u = null),
            (c = null),
            f(
              babelHelpers.extends({}, l, {
                disabled: !1,
                leaveDisabled: !1,
                selectedOrganizationID: "",
                switchDisabled: !1,
              }),
            ));
        }
      );
    }
    function R() {
      return u != null;
    }
    function L(e) {
      var t = c;
      if (t == null) {
        e();
        return;
      }
      t(function () {
        c === t && e();
      });
    }
    function E(e, t) {
      return u == null ? !1 : (u(e, t), !0);
    }
    ((i.getOrgAdminNavigation = p),
      (i.subscribeToOrgAdminNavigation = _),
      (i.publishOrgAdminNavigation = f),
      (i.getOrgAdminOpenedGroupChat = g),
      (i.publishOrgAdminOpenedGroupChat = h),
      (i.resetOrgAdminNavigation = y),
      (i.startOrgAdminNavigationSession = C),
      (i.getOrgAdminNavigationSession = b),
      (i.isCurrentOrgAdminNavigationSession = v),
      (i.registerOrgAdminPageHandler = S),
      (i.hasOrgAdminPageHandler = R),
      (i.leaveOrgAdminPage = L),
      (i.openOrgAdminPage = E));
  },
  66,
);
