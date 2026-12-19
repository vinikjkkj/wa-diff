__d(
  "WAWebBizBroadcastBackendWorkerQuery",
  [
    "WAAbortError",
    "WAPromiseTimeout",
    "WAWebABPropsCache",
    "WAWebBackendWorkerClient",
    "WAWebDbEncryptionKey",
    "WAWebModelStorage",
    "WAWebUA",
    "WAWebUserPrefsMeUser",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 115,
      s = 3e3,
      u = 6e4;
    function c(e) {
      var t = e.isClassicWorker,
        n = e.loadInPageQueries,
        r = e.startupTimeoutMessage;
      return async function (e) {
        var a = e.queryInPage,
          i = e.queryInWorker,
          l = e.requestTimeoutMessage,
          c = f()
            ? null
            : await o("WAPromiseTimeout").promiseTimeout(
                o("WAWebBackendWorkerClient")
                  .getBackendWorkerBridge()
                  .then(async function (e) {
                    return (await t(e)) ? null : e;
                  }),
                s,
                r,
              ),
          m = c == null ? a(await d(n, r)) : i(c);
        return o("WAPromiseTimeout").promiseTimeout(m, u, l);
      };
    }
    async function d(e, t) {
      var n = _();
      if (n == null) throw new (o("WAAbortError").AbortError)();
      var r = !0;
      try {
        var a = await o("WAPromiseTimeout").promiseTimeout(
            Promise.all([
              m(n, function () {
                return r;
              }),
              e(),
            ]),
            s,
            t,
          ),
          i = a[1];
        return (p(n), i);
      } finally {
        r = !1;
      }
    }
    async function m(e, t) {
      if (
        (await Promise.all([
          o("WAWebDbEncryptionKey").DbEncKeyStore.waitForFinalDbMsgEncKey(),
          o("WAWebABPropsCache").waitForABPropConfigsReady(),
        ]),
        !t())
      )
        throw new (o("WAAbortError").AbortError)();
      (p(e), await o("WAWebModelStorage").initialize());
    }
    function p(e) {
      if (e !== _()) throw new (o("WAAbortError").AbortError)();
    }
    function _() {
      var e, t;
      return (e =
        (t = o("WAWebUserPrefsMeUser").getMaybeMeDeviceLid(!1)) != null
          ? t
          : o("WAWebUserPrefsMeUser").getMaybeMeDevicePn()) == null
        ? void 0
        : e.toString();
    }
    function f() {
      return (
        o("WAWebUA").UA.isFirefox &&
        parseInt(o("WAWebUA").UA.browserVersion.split(".")[0], 10) <= e
      );
    }
    l.createBackendWorkerQuery = c;
  },
  98,
);
