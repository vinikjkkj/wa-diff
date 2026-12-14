__d(
  "WAWebParseSubscriptionNotification",
  [
    "WALogger",
    "WAParsableWapNode",
    "WAWebFeatureFlagName",
    "WAWebSubscriptionSource",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    function u(e) {
      return e == null
        ? null
        : e === "AURA"
          ? o("WAWebSubscriptionSource").SubscriptionSource.AURA
          : e === "META_NOVA"
            ? o("WAWebSubscriptionSource").SubscriptionSource.META_NOVA
            : e === "BLUE"
              ? o("WAWebSubscriptionSource").SubscriptionSource.BLUE
              : e === "PREMIUM"
                ? o("WAWebSubscriptionSource").SubscriptionSource.PREMIUM
                : e === "MP4B"
                  ? o("WAWebSubscriptionSource").SubscriptionSource.MP4B
                  : null;
    }
    function c(e) {
      return e === "INFO"
        ? "INFO"
        : e === "SUCCESS"
          ? "SUCCESS"
          : e === "WARNING"
            ? "WARNING"
            : "UNKNOWN";
    }
    function d(e, t) {
      var n = e.maybeChild(t);
      if (n == null) return null;
      try {
        return n.contentString().trim() || null;
      } catch (e) {
        if (e instanceof o("WAParsableWapNode").XmppParsingFailure) return null;
        throw e;
      }
    }
    function m(t) {
      try {
        var n = d(t, "type"),
          r = d(t, "text");
        return n == null && r == null
          ? null
          : n == null || r == null
            ? (o("WALogger").LOG(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[sub-notif] dropped: no type or text, id=",
                    ", type=",
                    "",
                  ])),
                t.maybeAttrString("id"),
                n,
              ),
              null)
            : {
                stanzaId: t.attrString("id"),
                timestamp: t.attrInt("t"),
                notificationType: n,
                title: d(t, "title"),
                text: r,
                link: d(t, "link"),
                linkText: d(t, "link_text"),
                level: c(d(t, "level")),
              };
      } catch (e) {
        if (e instanceof o("WAParsableWapNode").XmppParsingFailure)
          return (
            o("WALogger").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[sub-notif] dropped: parse failed, id=",
                  ", error=",
                  "",
                ])),
              t.maybeAttrString("id"),
              e.message,
            ),
            null
          );
        throw e;
      }
    }
    function p(e) {
      var t = [],
        n = null,
        r = e.maybeChild("feature_flags");
      r != null &&
        r.forEachChildWithTag("feature_flag", function (e) {
          var r = _(e);
          (t.push(r),
            o("WAWebFeatureFlagName").FeatureFlagName.cast(r.name) ===
              o("WAWebFeatureFlagName").FeatureFlagName.NEW_CHATS_LIMIT &&
              (n = r.enabled));
        });
      var a = [],
        i = e.maybeChild("subscriptions");
      return (
        i != null &&
          i.forEachChildWithTag("subscription", function (e) {
            a.push(f(e, n));
          }),
        { subscriptions: a, featureFlags: t }
      );
    }
    function _(e) {
      var t = e.attrString("name"),
        n = e.attrString("enabled").toLowerCase() === "true",
        r = e.maybeAttrString("limit"),
        o = r != null ? parseInt(r, 10) : null;
      return { name: t, enabled: n, limit: o };
    }
    function f(e, t) {
      var n = e.attrString("status"),
        r = e.maybeAttrInt("subscription_end_time"),
        o = e.maybeAttrInt("subscription_creation_time"),
        a = e.attrString("id"),
        i = e.maybeAttrInt("subscription_tier"),
        l = e.maybeAttrString("source"),
        s = u(l),
        c = e.maybeAttrInt("subscription_start_time");
      return {
        id: a,
        status: n,
        expirationDate: r,
        creationTime: o,
        newMessageCappingEnabled: t,
        tier: i,
        source: s,
        startTime: c,
      };
    }
    ((l.parseSubscriptionNotification = m),
      (l.parseSubscriptionsAndFeatureFlags = p));
  },
  98,
);
