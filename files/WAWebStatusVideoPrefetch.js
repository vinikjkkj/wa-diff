__d(
  "WAWebStatusVideoPrefetch",
  [
    "WALogger",
    "WAWebMediaVideoStreaming",
    "WAWebNoop",
    "WAWebSWBus",
    "WAWebSWBusActions",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(t) {
      return d(t, r("WAWebSWBusActions").STATUS_VIDEO_PREFETCH).catch(
        function (t) {
          return (
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[status] video prefetch failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t)),
            !1
          );
        },
      );
    }
    function u(e) {
      d(e, r("WAWebSWBusActions").STATUS_VIDEO_PREFETCH_CANCEL).catch(
        r("WAWebNoop"),
      );
    }
    function c(e) {
      var t,
        n = (t = navigator.serviceWorker) == null ? void 0 : t.controller;
      n != null &&
        r("WAWebSWBus")
          .request(n, r("WAWebSWBusActions").STATUS_DOT_PREFETCH_FLAG, e)
          .catch(r("WAWebNoop"));
    }
    async function d(e, t) {
      var n,
        a = (n = navigator.serviceWorker) == null ? void 0 : n.controller;
      if (a == null) return !1;
      var i = await o("WAWebMediaVideoStreaming").videoStreamingInfo(e);
      if (i == null) return !1;
      var l = { clientUrl: i.streamData.clientUrl };
      return (await r("WAWebSWBus").request(a, t, l)) === !0;
    }
    ((l.prefetchStatusVideo = s),
      (l.cancelStatusVideoPrefetch = u),
      (l.sendDotPrefetchFlagToServiceWorker = c));
  },
  98,
);
