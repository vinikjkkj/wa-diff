__d(
  "WAWebCustomerManagerProfileRequest",
  [
    "WAPromiseTimeout",
    "WAWebCustomerManagerRequestErrors",
    "WAWebFBLogger",
    "WAWebFetchAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 3e4;
    async function s(t, n, a) {
      var i = a === void 0 ? {} : a,
        l = i.onTokenSettled,
        s = i.rateLimitSurface,
        d = o("WAWebFetchAdAccountToken").fetchToken(),
        m =
          l == null
            ? await d
            : await d.finally(function () {
                l();
              });
      if (m.type !== "success")
        throw r("err")(
          "[CustomerManager] " + t + ": no access token (" + m.type + ")",
        );
      await r("WAWebNetworkStatus").waitIfOffline();
      try {
        return await u(
          t,
          function (r) {
            return o("WAPromiseTimeout").promiseTimeout(
              n({ accessToken: r, environmentType: "facebook" }),
              e,
              "[CustomerManager] " + t + ": request timed out",
            );
          },
          m.token,
        );
      } catch (e) {
        throw (
          s != null && c(e, s),
          o("WAWebCustomerManagerRequestErrors").asCustomerManagerRequestError(
            e,
          )
        );
      }
    }
    async function u(e, t, n) {
      try {
        return await t(n);
      } catch (i) {
        if (
          !(i instanceof Error) ||
          !o("WAWebFetchAdAccountToken").hasGraphQLAuthError(i)
        )
          throw i;
        var a = await o("WAWebFetchAdAccountToken").refreshRejectedToken(n);
        if (a.type !== "success")
          throw r("err")(
            "[CustomerManager] " + e + ": no access token (" + a.type + ")",
          );
        return t(a.token);
      }
    }
    function c(e, t) {
      o("WAWebGraphQLServerError").isRateLimitError(e) &&
        o("WAWebFBLogger")
          .WAWebFBLogger()
          .catching(r("getErrorSafe")(e))
          .warn(
            "[CustomerManager] customer profile %s rate limited (customer_manager_profiles_rate_limited)",
            t,
          );
    }
    l.runCustomerProfileRequest = s;
  },
  98,
);
