__d(
  "WAWebCustomerManagerProfileRequest",
  [
    "WAWebCustomerManagerRequestErrors",
    "WAWebFBLogger",
    "WAWebFetchAdAccountToken",
    "WAWebGraphQLServerError",
    "WAWebNetworkStatus",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var a = n === void 0 ? {} : n,
        i = a.onTokenSettled,
        l = a.rateLimitSurface,
        c = o("WAWebFetchAdAccountToken").fetchToken(),
        d =
          i == null
            ? await c
            : await c.finally(function () {
                i();
              });
      if (d.type !== "success")
        throw r("err")(
          "[CustomerManager] " + e + ": no access token (" + d.type + ")",
        );
      await r("WAWebNetworkStatus").waitIfOffline();
      try {
        return await s(
          e,
          function (e) {
            return t({ accessToken: e, environmentType: "facebook" });
          },
          d.token,
        );
      } catch (e) {
        throw (
          l != null && u(e, l),
          o("WAWebCustomerManagerRequestErrors").asCustomerManagerRequestError(
            e,
          )
        );
      }
    }
    async function s(e, t, n) {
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
    function u(e, t) {
      o("WAWebGraphQLServerError").isRateLimitError(e) &&
        o("WAWebFBLogger")
          .WAWebFBLogger()
          .catching(r("getErrorSafe")(e))
          .warn(
            "[CustomerManager] customer profile %s rate limited (customer_manager_profiles_rate_limited)",
            t,
          );
    }
    l.runCustomerProfileRequest = e;
  },
  98,
);
