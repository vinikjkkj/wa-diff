__d(
  "DGWClient",
  [
    "Cookie",
    "CurrentUser",
    "DGWAuth",
    "DGWEnvUtil",
    "DGWWebConfig",
    "ExecutionEnvironment",
    "RawDGWClient",
    "err",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = null,
      u = new Map();
    function c() {
      if (r("CurrentUser").isLoggedInNow()) return !0;
      var e = r("Cookie").get("i_user");
      return (
        e != null &&
        !/^\s*0*[1-9]\d*\s*$/.test(e) &&
        r("Cookie").get("c_user") === r("CurrentUser").getID() &&
        r("gkx")("27735")
      );
    }
    function d(t) {
      var n = (e || (e = r("ExecutionEnvironment"))).isInWorker;
      return new (o("RawDGWClient").RawDGWClient)({
        appId: t,
        appVersion: r("DGWWebConfig").appVersion,
        authType: o("DGWAuth").fromStringToDGWAuth(
          r("DGWEnvUtil").getDGWAuthType(),
        ),
        dgwVersion: r("DGWEnvUtil").getDGWVersion(),
        endpoint: r("DGWEnvUtil").getDGWEndpoint(),
        fbId:
          r("DGWWebConfig").fbId !== "0"
            ? r("DGWWebConfig").fbId
            : r("CurrentUser").getPossiblyNonFacebookUserID(),
        authToken: r("DGWEnvUtil").getDGWAuthToken(),
        isUserLoggedIn: n
          ? function () {
              return r("CurrentUser").isLoggedIn();
            }
          : c,
      });
    }
    function m(e) {
      if (!r("DGWEnvUtil").isDGWEnvCompatible())
        throw r("err")("unsupported_environment_retry_with_mqtt");
      if (e != null) {
        var t = u.get(e);
        return (t == null && ((t = d(e)), u.set(e, t)), t);
      }
      return (s == null && (s = d(r("DGWWebConfig").appId)), s);
    }
    l.default = m;
  },
  98,
);
