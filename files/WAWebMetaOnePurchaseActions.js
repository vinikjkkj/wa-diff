__d(
  "WAWebMetaOnePurchaseActions",
  [
    "JSResourceForInteraction",
    "WAWebMetaOneGating",
    "WAWebMetaOneMobileHandoffUtils",
    "WAWebMetaOneSubscriptionActions",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s(t, n, a) {
      var i = ++e,
        l = o("WAWebMetaOneMobileHandoffUtils").getMetaOnePurchaseRoute(
          o("WAWebMetaOneGating").getMetaOneEligibility(),
          o("WAWebMetaOneSubscriptionActions").hasActiveMetaOneSubscription(),
        );
      if (l === "web") {
        if ((t.onBeforeOpen == null ? void 0 : t.onBeforeOpen()) === !1) {
          a == null || a();
          return;
        }
        (n(), t.onOpen == null || t.onOpen());
      } else
        l === "mobile"
          ? r("JSResourceForInteraction")("WAWebMetaOneMobileHandoffActions")
              .__setRef("WAWebMetaOnePurchaseActions")
              .load()
              .then(
                function (n) {
                  var r = n.openMetaOneMobileHandoff;
                  if (i !== e) {
                    t.onCancel == null || t.onCancel();
                    return;
                  }
                  if (
                    o("WAWebMetaOneGating").getMetaOneEligibility() !==
                      "mobile_purchase" ||
                    o(
                      "WAWebMetaOneSubscriptionActions",
                    ).hasActiveMetaOneSubscription() ||
                    (t.onBeforeOpen == null ? void 0 : t.onBeforeOpen()) === !1
                  ) {
                    a == null || a();
                    return;
                  }
                  (r(t), t.onOpen == null || t.onOpen());
                },
                function () {
                  i === e
                    ? a == null || a()
                    : t.onCancel == null || t.onCancel();
                },
              )
          : a == null || a();
    }
    l.openMetaOnePurchase = s;
  },
  98,
);
