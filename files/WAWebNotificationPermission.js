__d(
  "WAWebNotificationPermission",
  ["WAWebEnvironment", "WAWebNotificationConstants"],
  function (t, n, r, o, a, i, l) {
    function e() {
      return r("WAWebEnvironment").isWindows || s();
    }
    function s() {
      return u() === o("WAWebNotificationConstants").PERMISSION_ALLOWED;
    }
    function u() {
      var e;
      return (e = globalThis.Notification) == null ? void 0 : e.permission;
    }
    function c() {
      return globalThis.Notification;
    }
    function d(e) {
      var t;
      return (t = globalThis.Notification) == null
        ? void 0
        : t.requestPermission(e);
    }
    ((l.isNotificationPermissionGranted = e),
      (l.isBrowserNotificationPermissionGranted = s),
      (l.getBrowserNotificationPermission = u),
      (l.getBrowserNotificationClass = c),
      (l.requestBrowserNotificationPermission = d));
  },
  98,
);
