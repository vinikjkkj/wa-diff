__d(
  "ServiceWorkerRegistration",
  [
    "ClientServiceWorkerMessage",
    "EventListener",
    "Promise",
    "Run",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = !!navigator.serviceWorker,
      u = {};
    function c() {
      var e = navigator.serviceWorker;
      if (!s || !e) {
        var t = new Error("serviceWorker is not supported in this browser");
        throw (t.stack, t);
      }
      return e;
    }
    var d = {
        isSupported: function () {
          return s;
        },
        registerWorkerIfUnregisteredAfterDD: function (t) {
          o("Run").onAfterLoad(function () {
            r("promiseDone")(d.registerWorkerIfUnregistered(t));
          });
        },
        registerWorkerIfUnregistered: function (o) {
          if (u[o]) return u[o];
          var t = c(),
            a = (u[o] = new (e || (e = n("Promise")))(function (a, i) {
              r("promiseDone")(d.getWorkerRegistration(o), function (l) {
                if (l) a(l);
                else {
                  var s = r("EventListener").listen(
                    window,
                    "message",
                    function (e) {
                      if (e instanceof MessageEvent) {
                        var t = e.data;
                        typeof t == "object" &&
                          (t == null ? void 0 : t.command) ===
                            "ServiceWorkerInstallError" &&
                          i();
                      }
                    },
                  );
                  r("promiseDone")(
                    (e || (e = n("Promise"))).resolve(
                      t.register(o, { updateViaCache: "all" }),
                    ),
                    function () {
                      (s.remove(),
                        r("promiseDone")(
                          (e || (e = n("Promise"))).resolve(t.ready),
                          a,
                        ));
                    },
                  );
                }
              });
            }));
          return a;
        },
        unregisterControllingWorker: function () {
          return new (e || (e = n("Promise")))(function (e, t) {
            var n = new (r("ClientServiceWorkerMessage"))(
              "unregister",
              {},
              function () {
                e(!0);
              },
            );
            n.sendViaController();
          });
        },
        getWorkerRegistration: function (t) {
          var e = c();
          return e.getRegistration(t);
        },
        isAWorkerActivated: function () {
          return !navigator.serviceWorker ||
            !navigator.serviceWorker.getRegistration
            ? (e || (e = n("Promise"))).resolve(!1)
            : navigator.serviceWorker.getRegistration().then(function (e) {
                return !!(e && e.active);
              });
        },
      },
      m = d;
    l.default = m;
  },
  98,
);
