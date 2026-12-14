__d(
  "WAWebSubscriptionGraphQLValueMapper",
  ["WAWebSubscriptionSource"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return e == null
        ? null
        : (function (e) {
            return e === "STATUS_ACTIVE"
              ? "ACTIVE"
              : e === "STATUS_CANCELED"
                ? "CANCELED"
                : e === "STATUS_DISCOUNT_TRIAL"
                  ? "DISCOUNT_TRIAL"
                  : e === "STATUS_EXPIRED"
                    ? "EXPIRED"
                    : e === "STATUS_FREE_TRIAL"
                      ? "FREE_TRIAL"
                      : e === "STATUS_IN_GRACE_PERIOD"
                        ? "IN_GRACE_PERIOD"
                        : e === "STATUS_ON_HOLD"
                          ? "ON_HOLD"
                          : null;
          })(e);
    }
    function s(e) {
      return e == null
        ? null
        : (function (e) {
            return e === "AURA"
              ? o("WAWebSubscriptionSource").SubscriptionSource.AURA
              : e === "META_NOVA"
                ? o("WAWebSubscriptionSource").SubscriptionSource.META_NOVA
                : e === "SOURCE_BLUE"
                  ? o("WAWebSubscriptionSource").SubscriptionSource.BLUE
                  : e === "SOURCE_PREMIUM"
                    ? o("WAWebSubscriptionSource").SubscriptionSource.PREMIUM
                    : e === "MP4B"
                      ? o("WAWebSubscriptionSource").SubscriptionSource.MP4B
                      : null;
          })(e);
    }
    ((l.mapStatus = e), (l.mapSource = s));
  },
  98,
);
