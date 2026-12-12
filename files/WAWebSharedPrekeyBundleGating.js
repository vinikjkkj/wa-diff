__d(
  "WAWebSharedPrekeyBundleGating",
  ["WAWebABProps", "WAWebABPropsReadyState", "WAWebBotUtils"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s() {
      if (!o("WAWebABPropsReadyState").isABPropConfigsReady()) return !1;
      var t = o("WAWebABPropsReadyState").waitForABPropConfigsReady(),
        n = e;
      if (n != null && n.abPropsLoad === t) return n.isEnabled;
      var r = o("WAWebABProps").getABPropConfigValue(
        "wass_bot_single_prekey_stateless_session_web",
      );
      return ((e = { abPropsLoad: t, isEnabled: r }), r);
    }
    function u(e) {
      return o("WAWebBotUtils").isSimpleSignalBotWid(e) && s();
    }
    ((l.isSharedPrekeyBundleEnabled = s), (l.isSharedPrekeyBundleAgent = u));
  },
  98,
);
