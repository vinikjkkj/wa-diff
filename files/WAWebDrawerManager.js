__d(
  "WAWebDrawerManager",
  ["WAWebDrawerManagerGlobalContext", "WAWebNoop"],
  function (t, n, r, o, a, i, l) {
    var e = (function () {
        function e() {}
        var t = e.prototype;
        return (
          (t.openDrawerRight = function (t, n) {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "right",
            )) == null || e.openDrawer(t, n);
          }),
          (t.openDrawerMid = function (t, n) {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "mid",
            )) == null || e.openDrawer(t, n);
          }),
          (t.openDrawerLeft = function (t, n) {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null || e.openDrawer(t, n);
          }),
          (t.openDrawerFullscreen = function (t, n) {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "fullscreen",
            )) == null || e.openDrawer(t, n);
          }),
          (t.openDrawerLeftAsync = function (t, n) {
            var e, r;
            return (e =
              (r = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "left",
              )) == null
                ? void 0
                : r.openDrawer(t, n)) != null
              ? e
              : Promise.resolve(!0);
          }),
          (t.closeDrawerRight = function () {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "right",
            )) == null || e.closeDrawer();
          }),
          (t.closeDrawerMid = function (t) {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "mid",
            )) == null || e.closeDrawer(t);
          }),
          (t.closeDrawerLeft = function (t) {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "left",
            )) == null || e.closeDrawer(null, t);
          }),
          (t.closeDrawerFullscreen = function () {
            var e;
            (e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
              "fullscreen",
            )) == null || e.closeDrawer();
          }),
          (t.closeDrawerLeftAsync = function (t) {
            var e, n;
            return (e =
              (n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "left",
              )) == null
                ? void 0
                : n.closeDrawer(null, t)) != null
              ? e
              : Promise.resolve(!0);
          }),
          (t.registerCloseGuardLeft = function (t) {
            var e, n;
            return (e =
              (n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "left",
              )) == null
                ? void 0
                : n.registerCloseGuard(t)) != null
              ? e
              : r("WAWebNoop");
          }),
          (t.registerCloseGuardMid = function (t) {
            var e, n;
            return (e =
              (n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "mid",
              )) == null
                ? void 0
                : n.registerCloseGuard(t)) != null
              ? e
              : r("WAWebNoop");
          }),
          (t.registerCloseGuardFullscreen = function (t) {
            var e, n;
            return (e =
              (n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "fullscreen",
              )) == null
                ? void 0
                : n.registerCloseGuard(t)) != null
              ? e
              : r("WAWebNoop");
          }),
          (t.hasOpenDrawerLeft = function () {
            var e, t;
            return (e =
              (t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "left",
              )) == null
                ? void 0
                : t.existsDrawer()) != null
              ? e
              : !1;
          }),
          (t.hasCloseGuardLeft = function () {
            var e, t;
            return (e =
              (t = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "left",
              )) == null
                ? void 0
                : t.hasCloseGuard()) != null
              ? e
              : !1;
          }),
          e
        );
      })(),
      s = new e();
    function u() {
      return c("left");
    }
    function c(e) {
      var t;
      return {
        close: async function () {
          var n = t,
            r = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(e);
          return n == null || r == null || !r.isCurrentDrawer(n)
            ? !0
            : r.closeDrawer(n);
        },
        onDrawerIdAssigned: function (n) {
          t = n;
        },
      };
    }
    function d() {
      s.closeDrawerRight();
    }
    function m() {
      s.closeDrawerLeft();
    }
    ((l.DrawerManager = s),
      (l.createOwnedLeftDrawerClose = u),
      (l.createOwnedDrawerClose = c),
      (l.closeDrawerRight = d),
      (l.closeDrawerLeft = m));
  },
  98,
);
