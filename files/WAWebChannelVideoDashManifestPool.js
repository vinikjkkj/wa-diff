__d(
  "WAWebChannelVideoDashManifestPool",
  [
    "WAWebCanPlayChannelVideoDash",
    "WAWebChannelVideoDashManifestPrefetchLoadable",
    "WAWebChannelVideoDashPrefetchODS",
    "WAWebMediaTypes",
    "WAWebNearestChannelVideos",
    "WAWebNoop",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Map(),
      s = new Set(),
      u = new Map(),
      c = null,
      d = !1;
    function m(t, n) {
      (e.set(t, n), y());
    }
    function p(t) {
      e.delete(t) && y();
    }
    function _(t) {
      if (Array.from(u.values()).includes(t)) return "NEAREST";
      var n = Array.from(e.values()).some(function (e) {
        return e.url === t;
      });
      return n ? "REPORTED" : "ABSENT";
    }
    function f() {
      return c === !1;
    }
    function g(e) {
      return (
        s.add(e),
        function () {
          s.delete(e);
        }
      );
    }
    function h() {
      (e.clear(), (u = new Map()), v(null));
    }
    function y() {
      d ||
        ((d = !0),
        queueMicrotask(function () {
          ((d = !1), C());
        }));
    }
    function C() {
      if (c !== !1) {
        var t = Array.from(e)
            .filter(function (e) {
              var t = e[1];
              return t.element.isConnected;
            })
            .sort(function (e, t) {
              var n = e[1],
                r = t[1];
              return S(n.element, r.element);
            }),
          n = o("WAWebNearestChannelVideos").selectNearestChannelVideos(
            t.map(function (e) {
              var t = e[0],
                n = e[1];
              return { isOnScreen: n.isOnScreen, key: t };
            }),
            Array.from(u.keys()),
          ),
          r = u;
        ((u = new Map()),
          n.forEach(function (t) {
            var n = e.get(t);
            n != null && u.set(t, n.url);
          }),
          u.forEach(function (t, n) {
            var o = e.get(n);
            o != null && r.get(n) !== t && b(o);
          }));
      }
    }
    function b(e) {
      var t,
        n = e.isNewsletterMsg,
        a = e.url;
      (c == null &&
        v(
          o("WAWebCanPlayChannelVideoDash").canPlayChannelVideoDashFor({
            isNewsletterMsg: n,
            manifestUrl: a,
          }),
        ),
        c === !0 &&
          (((t = e.mediaData) == null ? void 0 : t.mediaStage) ===
            o("WAWebMediaTypes").MediaDataStage.RESOLVED &&
            o(
              "WAWebChannelVideoDashPrefetchODS",
            ).bumpPrefetchResolvedAtTrigger(),
          o("WAWebChannelVideoDashManifestPrefetchLoadable")
            .requireChannelVideoDashManifestPrefetch()
            .then(function (e) {
              return e.prefetchChannelVideoDashManifest(a);
            }, r("WAWebNoop"))));
    }
    function v(e) {
      var t = f();
      ((c = e),
        t !== f() &&
          s.forEach(function (e) {
            return e();
          }));
    }
    function S(e, t) {
      if (e === t) return 0;
      var n = e.compareDocumentPosition(t);
      return n === Node.DOCUMENT_POSITION_FOLLOWING ||
        n ===
          Node.DOCUMENT_POSITION_FOLLOWING + Node.DOCUMENT_POSITION_CONTAINED_BY
        ? -1
        : 1;
    }
    ((l.reportChannelVideo = m),
      (l.removeChannelVideo = p),
      (l.getChannelVideoReach = _),
      (l.isChannelVideoDashPrefetchRefused = f),
      (l.subscribeToChannelVideoDashPrefetchGate = g),
      (l.clearChannelVideos = h));
  },
  98,
);
