__d(
  "WAWebStatusSwPrefetchHandler",
  [
    "WATimeUtils",
    "WAWebSWBusActions",
    "WAWebStatusSwReadDotPrefetchFlag",
    "WAWebSwFeature",
    "WAWebSwObjectStores",
    "WAWebSwVideoStreamer",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e = (function (e) {
      function t() {
        var t;
        return (
          (t = e.call(this) || this),
          (t.$StatusSwPrefetchHandler$p_1 = new Map()),
          (t.matchAction = function (e) {
            return (
              e === r("WAWebSWBusActions").STATUS_VIDEO_PREFETCH ||
              e === r("WAWebSWBusActions").STATUS_VIDEO_PREFETCH_CANCEL ||
              e === r("WAWebSWBusActions").STATUS_DOT_PREFETCH_FLAG
            );
          }),
          (t.onAction = async function (e, n) {
            if (e === r("WAWebSWBusActions").STATUS_DOT_PREFETCH_FLAG)
              return r("WAWebSwObjectStores").prefs.put(
                o("WAWebStatusSwReadDotPrefetchFlag").DOT_PREFETCH_FLAG_KEY,
                n === !0,
              );
            var a = s(n);
            if (a == null)
              return Promise.reject(
                r("err")("Invalid status video prefetch message"),
              );
            var i = a.clientUrl;
            if (e === r("WAWebSWBusActions").STATUS_VIDEO_PREFETCH_CANCEL) {
              t.$StatusSwPrefetchHandler$p_1.forEach(function (e, t) {
                e === i && t.abort();
              });
              return;
            }
            if (
              (self.registration.installing != null ||
                self.registration.waiting != null) &&
              (await o(
                "WAWebStatusSwReadDotPrefetchFlag",
              ).readDotPrefetchFlag())
            )
              return !1;
            var l = o("WAWebSwVideoStreamer").computeServerRange(0, null),
              u = l.serverRangeEnd,
              c = l.serverRangeStart,
              d = new Request(i);
            return t.$StatusSwPrefetchHandler$p_2(
              i,
              o("WAWebSwVideoStreamer").createServerRequest(d, c, u, i),
            );
          }),
          (t.$StatusSwPrefetchHandler$p_2 = async function (e, n) {
            var r = new AbortController();
            t.$StatusSwPrefetchHandler$p_1.set(r, e);
            var a = self.setTimeout(function () {
              return r.abort();
            }, o("WATimeUtils").MINUTE_MILLISECONDS);
            try {
              var i = await self.fetch(n, { signal: r.signal });
              return (await i.arrayBuffer(), i.status < 400);
            } catch (e) {
              if (!r.signal.aborted) throw e;
              return !1;
            } finally {
              (self.clearTimeout(a), t.$StatusSwPrefetchHandler$p_1.delete(r));
            }
          }),
          self.registration.addEventListener("updatefound", async function () {
            (await o(
              "WAWebStatusSwReadDotPrefetchFlag",
            ).readDotPrefetchFlag()) &&
              t.$StatusSwPrefetchHandler$p_1.forEach(function (e, t) {
                t.abort();
              });
          }),
          t
        );
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(o("WAWebSwFeature").SWFeature);
    function s(e) {
      if (e != null && typeof e == "object") {
        var t = e.clientUrl;
        if (typeof t == "string") return { clientUrl: t };
      }
      return null;
    }
    l.default = e;
  },
  98,
);
