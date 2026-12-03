__d(
  "WAWebStatusUnreadDotPrefetcher",
  [
    "Promise",
    "WAWebAck",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebMediaDataGetters",
    "WAWebModalManager",
    "WAWebNetworkType",
    "WAWebNoop",
    "WAWebStatusCollection",
    "WAWebStatusGatingUtils",
    "WAWebStatusModel",
    "WAWebStatusVideoPrefetch",
    "WAWebStatusVisibilityUtils",
    "WAWebVideoUtils",
    "useWAWebStatusActivityIndicator",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new Map(),
      u = new WeakSet(),
      c = new Set(["slow-2g", "2g"]);
    function d(e, t, n, a) {
      (t === void 0 &&
        (t = o("useWAWebStatusActivityIndicator").getStatusesBehindUnreadDot),
        n === void 0 &&
          (n = o("WAWebStatusGatingUtils").getStatusListPrefetchDepth));
      var i = a === void 0 ? {} : a,
        l = i.cancelDownloadOnStop,
        s = l === void 0 ? !1 : l,
        u = !1,
        c = r("WAWebNoop"),
        d = function () {
          ((u = !0),
            o("WAWebStatusCollection").StatusCollection.off("add", _),
            o("WAWebStatusCollection").StatusCollection.off(
              "change:msgsChanged",
              _,
            ),
            document.removeEventListener("visibilitychange", _),
            window.removeEventListener("online", _));
        },
        m = null,
        p = !1,
        _ = function () {
          if (y()) {
            if (
              !o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd()
            ) {
              p ||
                ((p = !0),
                o("WAWebEventsWaitForOfflineDeliveryEnd")
                  .waitForOfflineDeliveryEnd({ ignoreInit: !0 })
                  .then(function () {
                    ((p = !1),
                      !u &&
                        o(
                          "WAWebEventsWaitForOfflineDeliveryEnd",
                        ).isOfflineDeliveryEnd() &&
                        _());
                  }));
              return;
            }
            var r = t().filter(
              o("WAWebStatusVisibilityUtils")
                .isUserOrTrustedGroupOrNewsletterStatus,
            );
            if (m == null) {
              if (
                !r.some(function (e) {
                  return h(e) != null;
                })
              )
                return;
              m = n();
            }
            var a = r.slice(0, m).map(h).filter(Boolean);
            a.length !== 0 && (d(), e() && (c = f(a)));
          }
        };
      return (
        o("WAWebEventsWaitForOfflineDeliveryEnd")
          .waitForOfflineDeliveryEnd({ ignoreInit: !0 })
          .then(function () {
            u ||
              (o("WAWebStatusCollection").StatusCollection.on("add", _),
              o("WAWebStatusCollection").StatusCollection.on(
                "change:msgsChanged",
                _,
              ),
              document.addEventListener("visibilitychange", _),
              window.addEventListener("online", _),
              _());
          }),
        function () {
          (d(), s && c());
        }
      );
    }
    var m = null,
      p = r("WAWebNoop");
    function _(e) {
      var t = h(e);
      if (
        !(
          t == null ||
          !y() ||
          !o("WAWebEventsWaitForOfflineDeliveryEnd").isOfflineDeliveryEnd()
        )
      ) {
        var n = t.id.toString();
        (n === m && s.has(n)) || (p(), (m = n), !u.has(t) && (p = f([t])));
      }
    }
    function f(t) {
      var a = null,
        i = !1,
        l = !1,
        c = function () {
          ((i = !0),
            a != null &&
              l &&
              o("WAWebStatusVideoPrefetch").cancelStatusVideoPrefetch(a));
        },
        d = function (t) {
          var e = g(t);
          a != null &&
            e instanceof r("WAWebStatusModel") &&
            e.msgs.get(a.id) == null &&
            c();
        };
      return (
        o("WAWebModalManager").ModalManager.on("open_media", d),
        t
          .reduce(
            function (e, t) {
              return e.then(function () {
                var e = t.id.toString();
                if (!i) {
                  a = t;
                  var n = s.get(e);
                  if (((l = n == null), n != null)) return n;
                  var r = o("WAWebStatusVideoPrefetch")
                    .prefetchStatusVideo(t)
                    .then(function (n) {
                      (s.delete(e), (a = null), n && !i && u.add(t));
                    });
                  return (s.set(e, r), r);
                }
              });
            },
            (e || (e = n("Promise"))).resolve(),
          )
          .finally(function () {
            return o("WAWebModalManager").ModalManager.off("open_media", d);
          }),
        c
      );
    }
    function g(e) {
      return e == null ||
        typeof e != "object" ||
        e.props == null ||
        typeof e.props != "object"
        ? null
        : e.props.initialStatus;
    }
    function h(e) {
      var t = e.msgs.getModelsArray().find(function (e) {
        return e.ack !== o("WAWebAck").ACK.READ;
      });
      if (t == null || !o("WAWebVideoUtils").isMsgStreamable(t)) return null;
      var n = t.mediaData;
      return n != null && o("WAWebMediaDataGetters").getMediaBlob(n) == null
        ? t
        : null;
    }
    function y() {
      return (
        document.visibilityState === "visible" &&
        navigator.onLine &&
        !C() &&
        !c.has(o("WAWebNetworkType").getEffectiveNetworkType())
      );
    }
    function C() {
      var e = Reflect.get(navigator, "connection");
      return typeof e == "object" && (e == null ? void 0 : e.saveData) === !0;
    }
    ((l.prefetchUnreadDotVideoWhenReady = d),
      (l.prefetchHoveredStatus = _),
      (l.getVideoToPrefetch = h));
  },
  98,
);
