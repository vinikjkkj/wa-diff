__d(
  "WAWebMediaDownloadPromiseState",
  [
    "Promise",
    "WAAbortError",
    "WAPromiseRaceAbort",
    "WARaceSignal",
    "WASignalAggregator",
    "WAWebEnvironment",
    "WAWebMediaDownloadPromiseCache",
    "WAWebMediaInMemoryBlobCache",
    "WAWebMediaTypes",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new WeakMap();
    function u(e) {
      var t = e.inheritedShouldStoreInMemory,
        n = e.isAutoDownload;
      return t != null ? t : n !== !0 || r("WAWebEnvironment").isWindows;
    }
    function c(e) {
      var t = e.downloadQpl,
        n = e.existingDownloadConfig,
        a = e.existingDownloadPromise,
        i = e.mediaObject,
        l = e.mediaType,
        s = e.recoveryCancellationEnabled,
        u = e.retry,
        c = e.shouldStoreInMemory,
        d = e.shouldThrow,
        m = e.signal;
      if (!s)
        return o("WAWebMediaDownloadPromiseCache").finishExistingDownload({
          downloadQpl: t,
          existingDownloadConfig: n,
          existingDownloadPromise: a,
          mediaObject: i,
          shouldStoreInMemory: c,
          shouldThrow: !0,
        });
      if (n != null && n.isCancelled != null && n.isCancelled())
        return h({
          downloadQpl: t,
          existingDownloadPromise: a,
          mediaObject: i,
          mediaType: l,
          retry: u,
          shouldStoreInMemory: c,
          shouldThrow: d,
          signal: m,
        });
      var p = n == null ? void 0 : n.callerSignals;
      return (
        p != null && !p.signal.aborted && y(p, m),
        r("WARaceSignal")(
          [n == null ? void 0 : n.signal, m].filter(Boolean),
          function (e) {
            return o("WAWebMediaDownloadPromiseCache").finishExistingDownload({
              existingDownloadPromise: r("WAPromiseRaceAbort")(a, e),
              existingDownloadConfig: n,
              downloadQpl: t,
              mediaObject: i,
              shouldStoreInMemory: c,
              shouldThrow: d,
            });
          },
        )
      );
    }
    function d(e) {
      var t = e.mediaObject,
        n = e.retainConfig;
      t.getDownloadPromises().forEach(function (e) {
        var t;
        if (e != null) {
          var r = (t = s.get(e)) == null ? void 0 : t.abort;
          r != null && (n || s.delete(e), r());
        }
      });
    }
    function m(e) {
      var t = e.downloadPromiseConfig,
        n = e.mediaObject,
        r = e.mediaType,
        o = e.recoveryCancellationEnabled;
      if (!o) {
        n.clearDownloadPromise(r);
        return;
      }
      var a = n.getDownloadPromise(r);
      a != null &&
        s.get(a) === t &&
        p({ downloadPromise: a, mediaObject: n, mediaType: r });
    }
    function p(e) {
      var t = e.downloadPromise,
        n = e.mediaObject,
        r = e.mediaType;
      (s.delete(t), n.getDownloadPromise(r) === t && n.clearDownloadPromise(r));
    }
    function _(e) {
      return s.get(e);
    }
    function f(e) {
      var t = e.downloadPromise,
        n = e.downloadPromiseConfig;
      s.set(t, n);
    }
    function g(e) {
      var t = e.abortController,
        n = e.callerSignals,
        r = e.providedSignal,
        o = e.recoveryCancellationEnabled,
        a = e.shouldStoreInMemory;
      if (!o)
        return {
          abort: function () {
            return t.abort();
          },
          shouldStoreInMemory: a,
        };
      var i = !1;
      return {
        abort: function () {
          ((i = !0), t.abort());
        },
        callerSignals: n,
        isCancelled: function () {
          return i || (r == null ? void 0 : r.aborted) === !0;
        },
        shouldStoreInMemory: a,
      };
    }
    function h(t) {
      var a = t.downloadQpl,
        i = t.existingDownloadPromise,
        l = t.mediaObject,
        u = t.mediaType,
        c = t.retry,
        d = t.shouldStoreInMemory,
        m = t.shouldThrow,
        _ = t.signal,
        f = new AbortController(),
        g = new (r("WASignalAggregator"))();
      y(g, _);
      var h = r("WARaceSignal")([f.signal, g.signal], function (t) {
        var r = {
            abort: function () {
              return f.abort();
            },
            callerSignals: g,
            isCancelled: function () {
              return t.aborted;
            },
            signal: t,
            shouldStoreInMemory: d,
          },
          m = function () {
            return (
              t.throwIfAborted(),
              p({ downloadPromise: h, mediaObject: l, mediaType: u }),
              c({
                callerSignals: g,
                signal: t,
                shouldStoreInMemory: r.shouldStoreInMemory,
              })
            );
          },
          _ = function () {
            t.throwIfAborted();
            var i = l.filehash,
              s =
                l.mediaBlob != null ||
                (i != null &&
                  o("WAWebMediaInMemoryBlobCache").InMemoryMediaBlobCache.has(
                    i,
                  ));
            return l.downloadStage ===
              o("WAWebMediaTypes").DownloadStage.RESOLVED &&
              (!r.shouldStoreInMemory || s)
              ? (a.endSuccess({
                  string: { downloadResult: "existing_download_promise" },
                }),
                (e || (e = n("Promise"))).resolve())
              : m();
          },
          h = i.then(_, _).finally(function () {
            p({ downloadPromise: h, mediaObject: l, mediaType: u });
          });
        return (s.set(h, r), l.setDownloadPromise(h, u), h);
      }).finally(function () {
        return g.dispose();
      });
      return r("WARaceSignal")([f.signal, _].filter(Boolean), function (e) {
        return r("WAPromiseRaceAbort")(h, e);
      }).catch(function (e) {
        if (
          (o("WAWebMediaDownloadPromiseCache").endDownloadQplWithError(a, e),
          !(r("getErrorSafe")(e).name === o("WAAbortError").ABORT_ERROR && !m))
        )
          throw e;
      });
    }
    function y(e, t) {
      e.add(t != null ? t : new AbortController().signal);
    }
    ((l.getDownloadCachePreference = u),
      (l.consumeExistingDownload = c),
      (l.cancelDownloadPromises = d),
      (l.clearFinishedDownloadPromise = m),
      (l.clearOwnedDownloadPromise = p),
      (l.getDownloadPromiseConfig = _),
      (l.rememberDownloadPromise = f),
      (l.createDownloadPromiseConfig = g));
  },
  98,
);
