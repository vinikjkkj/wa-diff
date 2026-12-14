__d(
  "WAWebSubscriptionRowMapper",
  [],
  function (t, n, r, o, a, i) {
    var e = ["ACTIVE", "FREE_TRIAL", "IN_GRACE_PERIOD"];
    function l(t) {
      return t.map(function (t) {
        var n,
          r,
          o,
          a = {
            id: t.id,
            isAutoRenewing: t.status === "ACTIVE",
            isDeactivated: !e.includes(t.status),
            expirationDate:
              t.expirationDate !== void 0
                ? parseInt(String(t.expirationDate), 10)
                : void 0,
            creationTime:
              t.creationTime !== void 0
                ? parseInt(String(t.creationTime), 10)
                : void 0,
            newMessageCappingEnabled: t.newMessageCappingEnabled,
            tier: (n = t.tier) != null ? n : null,
            status: (r = t.status) != null ? r : null,
            source: (o = t.source) != null ? o : null,
            isPlatformChanged: null,
            startTime:
              t.startTime != null ? parseInt(String(t.startTime), 10) : null,
          };
        return (
          t.status === "CANCELED" &&
            (a.expirationDate || 0) > Date.now() / 1e3 &&
            (a.isDeactivated = !1),
          a
        );
      });
    }
    function s(e) {
      return e.map(function (e) {
        var t;
        return {
          id: e.name,
          enabled: e.enabled,
          expirationTime: null,
          limit: (t = e.limit) != null ? t : null,
        };
      });
    }
    ((i.mapSubscriptionRows = l), (i.mapFeatureFlagRows = s));
  },
  66,
);
