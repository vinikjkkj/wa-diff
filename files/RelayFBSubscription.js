__d(
  "RelayFBSubscription",
  ["ClientIDs", "warning"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return function (n, a) {
        var t = {},
          i = a.variables.input;
        if (i != null && typeof i == "object") {
          var l = "client_subscription_id" in i;
          (r("warning")(
            !l,
            "RelayFBSubscription: found `client_subscription_id` in `input`. In the Facebook context, `client_subscription_id` are added automatically.",
          ),
            (t = babelHelpers.extends({}, a.variables, {
              input: babelHelpers.extends({}, i, {
                client_subscription_id: o("ClientIDs").getNewClientID(),
              }),
            })));
        } else t = babelHelpers.extends({}, a.variables);
        return e(n, {
          cacheConfig: a.cacheConfig,
          configs: a.configs,
          onCompleted: a.onCompleted,
          onError: a.onError,
          onNext: a.onNext,
          subscription: a.subscription,
          updater: a.updater,
          variables: t,
        });
      };
    }
    i.exports = { addFBisms: e };
  },
  34,
);
