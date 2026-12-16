__d(
  "WAWebSubscriptions",
  [
    "WAExponentialBackoff",
    "WALogger",
    "WAPromiseDelays",
    "WAWebBackendApi",
    "WAWebBackendErrors",
    "WAWebFetchSubscriptions",
    "WAWebSchemaFeatureFlag",
    "WAWebSchemaSubscription",
    "WAWebSubscriptionRowMapper",
    "WAWebSubscriptionsGatingUtils",
    "WAWebUserPrefsMeUser",
    "WAWebUserPrefsSubscription",
    "WAWebWorkerSafeBackendApi",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = { minTimeout: 5e3, maxTimeout: 3e4, retries: 10 },
      m = 86400 * 1e3;
    function p(e) {
      return (
        e instanceof o("WAWebBackendErrors").ServerStatusCodeError &&
        e.statusCode === 500
      );
    }
    async function _() {
      if (o("WAWebSubscriptionsGatingUtils").subscriptionFetchEnabled()) {
        var t =
          o("WAWebUserPrefsSubscription").getNextSubscriptionQuery() -
          Date.now();
        t > 0 && (await o("WAPromiseDelays").delayMs(t));
        try {
          await o("WAExponentialBackoff").exponentialBackoff(
            d,
            function (t, n) {
              return y().catch(function (r) {
                if (p(r))
                  return (
                    o("WALogger").WARN(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[sub-mgr] query failed, retriable: ",
                          " fail=",
                          "",
                        ])),
                      r.message,
                      n,
                    ),
                    t(r)
                  );
                throw r;
              });
            },
          );
        } catch (e) {
          if (
            (o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "Subscriptions manager pull failed, error: ",
                    "",
                  ])),
                e,
              )
              .verbose()
              .sendLogs("Subscriptions manager run failed"),
            !p(e))
          )
            return;
        }
        (o("WAWebUserPrefsSubscription").setNextSubscriptionQuery(
          Date.now() + m,
        ),
          await o("WAPromiseDelays").delayMs(m),
          o("WAWebUserPrefsMeUser").getMaybeMePnUser() && _());
      }
    }
    async function f(e, t, n) {
      (n === void 0 && (n = "update"),
        await g(e, n),
        await h(t, n),
        o("WAWebWorkerSafeBackendApi").workerSafeFireAndForget(
          "loadQuickPromotions",
          { trigger: "prefetch" },
        ));
    }
    async function g(e, t) {
      var n = o("WAWebSubscriptionRowMapper").mapSubscriptionRows(e);
      e: {
        if (t === "update") {
          (await o("WAWebSchemaSubscription")
            .getSubscriptionTable()
            .bulkCreateOrMerge(n),
            o("WAWebBackendApi").frontendFireAndForget("updateSubscriptions", {
              command: "update",
              subscriptions: n,
            }));
          break e;
        }
        if (t === "rewrite") {
          (await o("WAWebSchemaSubscription").getSubscriptionTable().clear(),
            n.length &&
              (await o("WAWebSchemaSubscription")
                .getSubscriptionTable()
                .bulkCreate(n)),
            o("WAWebBackendApi").frontendFireAndForget("updateSubscriptions", {
              command: "rewrite",
              subscriptions: n,
            }));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    async function h(e, t) {
      if (!o("WAWebSchemaFeatureFlag").isFeatureFlagTableAvailable()) {
        o("WALogger").WARN(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "subscription sync, feature flags table not available",
            ])),
        );
        return;
      }
      var n = o("WAWebSubscriptionRowMapper").mapFeatureFlagRows(e);
      e: {
        if (t === "update") {
          (await o("WAWebSchemaFeatureFlag")
            .getFeatureFlagTable()
            .bulkCreateOrMerge(n),
            o("WAWebBackendApi").frontendFireAndForget("updateFeatureFlags", {
              command: "update",
              featureFlags: n,
            }));
          break e;
        }
        if (t === "rewrite") {
          (await o("WAWebSchemaFeatureFlag").getFeatureFlagTable().clear(),
            n.length &&
              (await o("WAWebSchemaFeatureFlag")
                .getFeatureFlagTable()
                .bulkCreate(n)),
            o("WAWebBackendApi").frontendFireAndForget("updateFeatureFlags", {
              command: "rewrite",
              featureFlags: n,
            }));
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    async function y() {
      if (o("WAWebUserPrefsMeUser").getMaybeMePnUser()) {
        var e = await o("WAWebFetchSubscriptions").fetchSubscriptions();
        if (e.type === "success" && e.subscriptions != null) {
          var t;
          await f(
            e.subscriptions,
            (t = e.featureFlags) != null ? t : [],
            "rewrite",
          );
          return;
        }
        throw (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "subscription sync: GraphQL fetch failed with type: ",
                  "",
                ])),
              e.type,
            )
            .verbose()
            .sendLogs("premium-subscriptions-fetch-error", { sampling: 0.01 }),
          e.type === "error" ||
          e.type === "graphql-error" ||
          e.type === "auth-failure"
            ? new (o("WAWebBackendErrors").ServerStatusCodeError)(500)
            : r("err")("Failed to fetch subscriptions via GraphQL: " + e.type)
        );
      }
    }
    ((l.runSubscriptionsManager = _),
      (l.applySubscriptionsAndFeatureFlags = f),
      (l.query = y));
  },
  98,
);
