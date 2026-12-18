__d(
  "WAWebSettingsListDetail",
  [
    "WAWebDrawerManager",
    "WAWebDrawerManagerGlobalContext",
    "WAWebInsetPanesGatingUtils",
    "WAWebIntroPanelV2.react",
    "WAWebSettingsDetailPane.react",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = e || (e = o("react")),
      u = e.useSyncExternalStore,
      c = { disableRotateFocus: !0, transition: "none" },
      d = null,
      m = null,
      p = null,
      _ = new Set(),
      f = 0;
    function g(e, t) {
      var n;
      f += 1;
      var a = s.jsx(
        r("WAWebSettingsDetailPane.react"),
        {
          initialStep: e,
          initialStack: t != null ? t : void 0,
          onClose: R,
          onStepChange: b,
        },
        f,
      );
      ((d = a),
        (m = (n = t == null ? void 0 : t[0]) != null ? n : e),
        b(e),
        o("WAWebDrawerManager").DrawerManager.openDrawerMid(a, c));
    }
    function h() {
      var e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
        "mid",
      );
      e != null && L(e.drawer) && e.closeDrawer(e.drawerId);
    }
    function y() {
      var e;
      return L(
        (e = o("WAWebDrawerManagerGlobalContext").useGlobalDrawerManagers()
          .mid) == null
          ? void 0
          : e.drawer,
      )
        ? m
        : null;
    }
    function C() {
      var e,
        t = L(
          (e = o("WAWebDrawerManagerGlobalContext").useGlobalDrawerManagers()
            .mid) == null
            ? void 0
            : e.drawer,
        ),
        n = u(v, S);
      return t ? n : null;
    }
    function b(e) {
      p !== e &&
        ((p = e),
        _.forEach(function (e) {
          return e();
        }));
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
      return p;
    }
    function R() {
      var e;
      L(
        (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
          "mid",
        )) == null
          ? void 0
          : e.drawer,
      ) &&
        o("WAWebDrawerManager").DrawerManager.openDrawerMid(
          s.jsx(r("WAWebIntroPanelV2.react"), {}),
          babelHelpers.extends(
            {},
            c,
            o("WAWebInsetPanesGatingUtils").getNavTabDrawerOptions(),
          ),
        );
    }
    function L(e) {
      return d != null && e === d;
    }
    ((l.openSettingsDetail = g),
      (l.closeSettingsDetail = h),
      (l.useWAWebSettingsDetailStep = y),
      (l.useWAWebSettingsDetailShownStep = C));
  },
  98,
);
