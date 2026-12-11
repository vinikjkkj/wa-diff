__d(
  "WAWebAeaRollout",
  ["WALogger", "gkx"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null;
    function u() {
      return r("gkx")("27511");
    }
    function c() {
      return u() && r("gkx")("2786");
    }
    function d() {
      return u() && r("gkx")("3203");
    }
    function m() {
      s != null || (s = u() && !d() && r("gkx")("30612"));
    }
    function p() {
      return u()
        ? d() || s !== !0
          ? !0
          : (o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[aea] skipped the key refetch after an offline identity change",
                ])),
            ),
            !1)
        : !1;
    }
    function _() {
      s = null;
    }
    ((l.isAeaMonitoringEnabled = u),
      (l.isAeaBackfillEnabled = c),
      (l.isAeaEnforcementEnabled = d),
      (l.logAeaOfflineIdentityRefetchSplitExposure = m),
      (l.shouldAeaRefetchOfflineIdentityChange = p),
      (l.resetAeaOfflineIdentityRefetchSplitForTesting = _));
  },
  98,
);
