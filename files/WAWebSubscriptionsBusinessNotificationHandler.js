__d(
  "WAWebSubscriptionsBusinessNotificationHandler",
  [
    "WAWebParseSubscriptionNotification",
    "WAWebSubscriptionNotificationDelivery",
    "WAWebSubscriptions",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      matches: function (t) {
        return t.hasChild("subscriptions");
      },
      parse: function (t) {
        var e = o(
            "WAWebParseSubscriptionNotification",
          ).parseSubscriptionsAndFeatureFlags(t),
          n = e.featureFlags,
          r = e.subscriptions,
          a = o(
            "WAWebParseSubscriptionNotification",
          ).parseSubscriptionNotification(t);
        return async function () {
          (await o("WAWebSubscriptions").applySubscriptionsAndFeatureFlags(
            r,
            n,
            "update",
          ),
            a != null &&
              o(
                "WAWebSubscriptionNotificationDelivery",
              ).deliverSubscriptionNotification(a));
        };
      },
    };
    l.default = e;
  },
  98,
);
