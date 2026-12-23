__d(
  "WAWebStatusUnreadDotPrefetcher",
  [
    "Promise",
    "WAPromiseTimeout",
    "WATimeUtils",
    "WAWebAck",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebMediaDataGetters",
    "WAWebMediaGatingUtils",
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
            a.length !== 0 && (d(), e() && (c = f(a, { isReplyBounded: !0 })));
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
    function f(t, a) {
      var i = a === void 0 ? {} : a,
        l = i.isReplyBounded,
        c = l === void 0 ? !1 : l,
        d = null,
        m = !1,
        p = !1,
        _ = function () {
          ((m = !0),
            d != null &&
              p &&
              o("WAWebStatusVideoPrefetch").cancelStatusVideoPrefetch(d));
        },
        f = function (t) {
          var e = g(t);
          d != null &&
            e instanceof r("WAWebStatusModel") &&
            e.msgs.get(d.id) == null &&
            _();
        };
      return (
        o("WAWebModalManager").ModalManager.on("open_media", f),
        t
          .reduce(
            function (e, t) {
              return e.then(function () {
                var e = t.id.toString();
                if (
                  !(
                    m ||
                    o("WAWebMediaGatingUtils").isMediaAutoDownloadDisabled()
                  )
                ) {
                  d = t;
                  var n = s.get(e);
                  if (((p = n == null), n != null))
                    return c
                      ? o("WAPromiseTimeout")
                          .promiseTimeout(
                            n,
                            o("WATimeUtils").MINUTE_MILLISECONDS,
                          )
                          .catch(function () {
                            s.get(e) === n && s.delete(e);
                          })
                      : n;
                  var r = o("WAWebStatusVideoPrefetch").prefetchStatusVideo(t),
                    a = (
                      c
                        ? o("WAPromiseTimeout").promiseTimeout(
                            r,
                            o("WATimeUtils").MINUTE_MILLISECONDS,
                          )
                        : r
                    )
                      .catch(function () {
                        return (
                          o(
                            "WAWebStatusVideoPrefetch",
                          ).cancelStatusVideoPrefetch(t),
                          !1
                        );
                      })
                      .then(function (n) {
                        (s.get(e) === a && s.delete(e),
                          (d = null),
                          n && !m && u.add(t));
                      });
                  return (s.set(e, a), a);
                }
              });
            },
            (e || (e = n("Promise"))).resolve(),
          )
          .finally(function () {
            return o("WAWebModalManager").ModalManager.off("open_media", f);
          }),
        _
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
        !o("WAWebMediaGatingUtils").isMediaAutoDownloadDisabled() &&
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
