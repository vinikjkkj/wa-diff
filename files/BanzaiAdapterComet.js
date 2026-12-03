__d(
  "BanzaiAdapterComet",
  [
    "BanzaiConfig",
    "BanzaiConsts",
    "BanzaiStorage",
    "BaseEventEmitter",
    "ExecutionEnvironment",
    "FBLogger",
    "HasteBitMapName",
    "JSScheduler",
    "NetworkStatus",
    "QueryString",
    "Run",
    "SiteData",
    "StaticSiteData",
    "URI",
    "UserAgent",
    "ZeroRewrites",
    "getAsyncHeaders",
    "getAsyncParams",
    "gkx",
    "objectValues",
    "once",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = [],
      m = new (r("BaseEventEmitter"))(),
      p = "/ajax/bz",
      _ = "POST",
      f = {
        cleanup: function () {
          var e = d;
          ((d = []),
            e.forEach(function (e) {
              e.readyState < 4 && e.abort();
            }));
        },
        config: r("BanzaiConfig"),
        getEndPointUrl: function (t) {
          var e = r("getAsyncParams")(_);
          (r("objectValues")(r("HasteBitMapName")).forEach(function (t) {
            return delete e[t];
          }),
            delete e[r("StaticSiteData").jsmod_key],
            (e.ph = r("SiteData").push_phase));
          var n = p;
          r("gkx")("23403")
            ? (n = "/a/bz")
            : r("gkx")("23404")
              ? (n = "/ajax/bnzai")
              : r("gkx")("4070") && (n = "/a/fl");
          var o = r("QueryString").appendToUrl(n, e);
          if (o.length > 2e3)
            throw r("FBLogger")("comet_infra").mustfixThrow(
              "url is too long: ${url}",
            );
          return o;
        },
        getStorage: function () {
          return r("BanzaiStorage");
        },
        inform: function (t) {
          Array.isArray(t)
            ? t.forEach(function (e) {
                return m.emit(e);
              })
            : m.emit(t);
        },
        isOkToSendViaBeacon: function () {
          return !1;
        },
        onUnload: function (t) {
          (r("vulture")("KxOYlTFTaUVS_S60GlVvR2mm4Lg="),
            o("Run").onAfterUnload(t));
        },
        preferredCompressionMethod: r("once")(function () {
          return "deflate";
        }),
        readyToSend: function () {
          return r("UserAgent").isBrowser("IE <= 8") || navigator.onLine;
        },
        send: function (n, a, i, l) {
          var t,
            m = f.getEndPointUrl(!1),
            p = o("ZeroRewrites").rewriteURI(new (e || (e = r("URI")))(m));
          (s || (s = r("ExecutionEnvironment"))).isInWorker &&
            (p = p.getQualifiedURI());
          var g = o("ZeroRewrites").getTransportBuilderForURI(p)();
          (g.open(_, p.toString(), !0),
            Object.entries(r("getAsyncHeaders")(p)).forEach(function (e) {
              var t = e[0],
                n = e[1];
              g.setRequestHeader(t, n);
            }),
            l === !0
              ? (g.onreadystatechange = function () {
                  if (g.readyState >= 4) {
                    var e = d.indexOf(g);
                    e >= 0 && d.splice(e, 1);
                    var t;
                    try {
                      t = g.status;
                    } catch (e) {
                      t = 0;
                    }
                    t === 200
                      ? (a && a(), r("NetworkStatus").reportSuccess())
                      : (i && i(t), r("NetworkStatus").reportError());
                  }
                })
              : (g.onreadystatechange = function () {
                  (u || (u = r("JSScheduler"))).scheduleNormalPriCallback(
                    function () {
                      if (g.readyState >= 4) {
                        var e = d.indexOf(g);
                        e >= 0 && d.splice(e, 1);
                        var t;
                        try {
                          t = g.status;
                        } catch (e) {
                          t = 0;
                        }
                        t === 200
                          ? (a && a(),
                            r("NetworkStatus").reportSuccess(),
                            f.inform((c || (c = r("BanzaiConsts"))).OK))
                          : (i && i(t),
                            r("NetworkStatus").reportError(),
                            f.inform((c || (c = r("BanzaiConsts"))).ERROR));
                      }
                    },
                  );
                }),
            d.push(g),
            r("NetworkStatus").isOnline()
              ? g.send(n)
              : (t = r("NetworkStatus").onChange(function (e) {
                  var r = e.online;
                  r && (g.send(n), t.remove());
                })));
        },
        setHooks: function () {},
        setUnloadHook: function (t) {
          o("Run").onAfterUnload(t._unload);
        },
        subscribe: function (t, n) {
          if (Array.isArray(t)) {
            var e = [];
            return (
              t.forEach(function (t) {
                return e.push(m.addListener(t, n));
              }),
              {
                remove: function () {
                  e.forEach(function (e) {
                    return e.remove();
                  });
                },
              }
            );
          } else return m.addListener(t, n);
        },
        useBeacon: !1,
        wrapInTimeSlice: function (t, n) {
          return (
            r("FBLogger")("banzai").mustfix(
              "wrapInTimeSlice is not implemented",
            ),
            function () {}
          );
        },
      },
      g = f;
    l.default = g;
  },
  98,
);
