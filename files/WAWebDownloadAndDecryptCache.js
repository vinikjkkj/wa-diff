__d(
  "WAWebDownloadAndDecryptCache",
  [
    "WALogger",
    "WAWebMediaDataUtils",
    "WAWebMediaPartialVideoSidecarGating",
    "WAWebMediaStore",
    "WAWebSerializeError",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      var t,
        n,
        r = (t = e.progressiveJpegOpts) == null ? void 0 : t.scanCount,
        a = (n = e.progressiveJpegOpts) == null ? void 0 : n.scanLengths;
      if (r != null && a)
        return e.filehash + "-" + r + "/" + a.length + "-scans";
      if (e.partialVideoOpts) {
        var i = e.partialVideoOpts.secondsToDownload,
          l = o(
            "WAWebMediaPartialVideoSidecarGating",
          ).isPartialVideoSidecarCheckEnabled()
            ? "-seconds-sidecar-checked"
            : "-seconds";
        return e.filehash + "-" + i + l;
      }
      return e.filehash;
    }
    var c = (function () {
      function t() {}
      var n = t.prototype;
      return (
        (n.get = async function (n, a) {
          var t = a.downloadQpl;
          if (!o("WAWebMediaDataUtils").shouldUseLruMediaStore(a.type))
            return null;
          var i = await o("WAWebMediaStore").LruMediaStore.getName();
          try {
            t.addPoint("lru_cache_read_start");
            var l = await o("WAWebMediaStore").LruMediaStore.get(u(a)),
              s = d(l);
            return (
              t.addPoint(
                "lru_cache_read_end",
                babelHelpers.extends(
                  {},
                  l == null ? {} : { int: { byteLength: l.byteLength } },
                  { string: { lruCacheBackend: i, lruCacheReadResult: s } },
                ),
              ),
              s === "hit" ? l : null
            );
          } catch (n) {
            return (
              t.addPoint("lru_cache_read_fail", {
                string: { lruCacheBackend: i, lruCacheReadResult: "error" },
              }),
              o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose(
                      [
                        `downloadManager.asyncCache.get error:
`,
                        "",
                      ],
                      ["downloadManager.asyncCache.get error:\\n", ""],
                    )),
                  r("WAWebSerializeError")(n),
                )
                .verbose(),
              null
            );
          }
        }),
        (n.set = async function (t, n, a) {
          var e = a.downloadQpl;
          if (o("WAWebMediaDataUtils").shouldUseLruMediaStore(a.type)) {
            var i = await o("WAWebMediaStore").LruMediaStore.getName();
            try {
              (e.addPoint("lru_cache_write_start", {
                int: { byteLength: n.byteLength },
              }),
                await o("WAWebMediaStore").LruMediaStore.put(u(a), n),
                e.addPoint("lru_cache_write_end", {
                  string: {
                    lruCacheBackend: i,
                    lruCacheWriteResult: "completed",
                  },
                }));
            } catch (t) {
              (e.addPoint("lru_cache_write_fail", {
                string: { lruCacheBackend: i, lruCacheWriteResult: "error" },
              }),
                o("WALogger")
                  .WARN(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose(
                        [
                          `downloadManager.asyncCache.set error:
`,
                          "",
                        ],
                        ["downloadManager.asyncCache.set error:\\n", ""],
                      )),
                    r("WAWebSerializeError")(t),
                  )
                  .verbose());
            }
          }
        }),
        t
      );
    })();
    function d(e) {
      return e == null ? "miss" : e.byteLength === 0 ? "empty" : "hit";
    }
    ((l.getLRUStoreKey = u), (l.DownloadAndDecryptCache = c));
  },
  98,
);
