__d(
  "profileCometSwitcherCleanup",
  [
    "Banzai",
    "ExecutionEnvironment",
    "Promise",
    "UserMismatchExpected",
    "WebStorage",
    "cr:3564",
    "isRecentProfileSwitchSessionStorage",
    "previousProfileIdForToastSessionStorage",
    "profileSwitchOriginSessionStorage",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = r("requireDeferred")("Cookie").__setRef(
        "profileCometSwitcherCleanup",
      ),
      d = r("requireDeferred")("ServiceWorkerLoginAndLogout").__setRef(
        "profileCometSwitcherCleanup",
      ),
      m = r("requireDeferred")("WebStorageMonster").__setRef(
        "profileCometSwitcherCleanup",
      );
    function p(t, a, i) {
      var l = i.fromCDSSwitcher,
        p = l === void 0 ? !1 : l,
        _ = i.isSwitchingToMainProfile,
        f = i.origin,
        g = i.withPostSwitchLogging,
        h = function () {
          return new (u || (u = n("Promise")))(function (n) {
            m.onReady(function (o) {
              (o.cleanOnLogout(a),
                r("previousProfileIdForToastSessionStorage").set(t),
                p &&
                  (e || (e = r("WebStorage"))).setItemGuarded(
                    e.getSessionStorage(),
                    "did_profile_switch_come_from_switcher",
                    "1",
                  ),
                g &&
                  (r("isRecentProfileSwitchSessionStorage").set({
                    didSwitchToMainProfile: _,
                  }),
                  r("profileSwitchOriginSessionStorage").set({
                    origin: f != null ? f : "fallback",
                  })),
                n());
            });
          });
        },
        y =
          n("cr:3564") != null
            ? n("cr:3564")().then(function () {
                return h();
              })
            : h(),
        C = new (u || (u = n("Promise")))(function (e) {
          c.onReady(function (t) {
            (t.clear("presence", "/"), e());
          });
        }),
        b = new u(function (e) {
          d.onReady(function (t) {
            (t.logout(), e());
          });
        }),
        v = new u(function (e) {
          return r("Banzai").flush(e);
        });
      return (
        o("UserMismatchExpected").setIsUserMismatchExpected(!0),
        (s || (s = r("ExecutionEnvironment"))).canUseDOM &&
          window.setTimeout(function () {
            return o("UserMismatchExpected").setIsUserMismatchExpected(!1);
          }, 6e4),
        u.all([y, C, b, v])
      );
    }
    l.default = p;
  },
  98,
);
