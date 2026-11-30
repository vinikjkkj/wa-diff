__d(
  "CastingChromecastAPI",
  ["ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 18e4,
      u = [
        "pkedcjkdefgpdelpbcmbmeomcjbeemfm",
        "hfaagokkkhdbgiakmmlclaapfelnkoah",
        "fmfcbgogabcbclcofgocippekhfcmgfj",
        "enhhojjnijigcajfphajepfemndkmdlo",
      ],
      c = null,
      d = function (t) {
        var e = t.appID,
          n = t.receiverListener,
          r = t.sessionListener;
        return g().then(function (t) {
          var o = new t.ApiConfig(
            new t.SessionRequest(e),
            r,
            n,
            t.AutoJoinPolicy.ORIGIN_SCOPED,
            t.DefaultActionPolicy.CAST_THIS_TAB,
          );
          return new Promise(function (e, n) {
            t.initialize(o, e, n);
          });
        });
      },
      m = function (t) {
        return g().then(function (e) {
          e.addReceiverActionListener(function (n, r) {
            switch (r) {
              case e.ReceiverAction.CAST:
                t.onCast(n);
                break;
              case e.ReceiverAction.STOP:
                t.onStop();
                break;
            }
          });
        });
      },
      p = function (t) {
        return g().then(function (e) {
          var n = new e.SessionRequest(
            t,
            [e.Capability.VIDEO_OUT, e.Capability.AUDIO_OUT],
            s,
          );
          return new Promise(function (t, r) {
            e.requestSession(t, r, n);
          });
        });
      },
      _ = function (t) {
        return g().then(function (e) {
          return t === e.ReceiverAvailability.AVAILABLE;
        });
      },
      f = function () {
        return g().then(function (e) {
          return e.media.DEFAULT_MEDIA_RECEIVER_APP_ID;
        });
      },
      g = function () {
        return (
          c ||
          (t.chrome
            ? t.chrome.cast && t.chrome.cast.isAvailable
              ? ((c = Promise.resolve(t.chrome.cast)), c)
              : ((c = Promise.resolve()
                  .then(function () {
                    return h();
                  })
                  .then(function (n) {
                    return new Promise(function (o, a) {
                      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
                        ((t.chrome.cast = t.chrome.cast || {}),
                          (t.chrome.cast.extensionId = n),
                          (t.__onGCastApiAvailable = function (e, n) {
                            n ? a(n) : o(t.chrome.cast);
                          }));
                        var i = document.createElement("script");
                        if (((i.onerror = a), n == null)) {
                          a({
                            code: "extension_not_available",
                            description: null,
                            details: null,
                          });
                          return;
                        } else i.src = C(n);
                        var l = document.head || document.documentElement;
                        if (l == null) {
                          a({
                            code: "extension_no_casting_script",
                            description: null,
                            details: null,
                          });
                          return;
                        }
                        l.appendChild(i);
                      } else
                        a({
                          code: "not_supported",
                          description: null,
                          details: null,
                        });
                    });
                  })),
                c)
            : ((c = Promise.reject({
                code: "not_supported",
                description: null,
                details: null,
              })),
              c))
        );
      };
    async function h() {
      for (var e = 0; e < u.length; e++) {
        var t = u[e],
          n = await y(t);
        if (n) return t;
      }
      return null;
    }
    function y(e) {
      return new Promise(function (t, n) {
        var r = C(e),
          o = new XMLHttpRequest();
        ((o.onreadystatechange = function () {
          o.readyState === 4 && t(o.status === 200);
        }),
          (o.onerror = function () {
            t(!1);
          }),
          o.open("GET", r, !0),
          o.send());
      });
    }
    function C(e) {
      return "chrome-extension://" + e + "/cast_sender.js";
    }
    var b = {
        addReceiverListener: m,
        getDefaultAppID: f,
        getIsAvailable: _,
        getSession: p,
        initialize: d,
      },
      v = b;
    l.default = v;
  },
  98,
);
