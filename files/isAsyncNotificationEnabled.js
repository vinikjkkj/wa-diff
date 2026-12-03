__d(
  "isAsyncNotificationEnabled",
  ["ALToolTab", "justknobx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("justknobx")._("150");
    }
    var s = new Set([
      "Account Overview",
      "Ad Account Settings",
      "Ad Limits",
      "Ads Manager (Campaigns)",
      "Ads Reporting",
      "Advertising Settings",
      "Audience Insights",
      "Audiences",
      "Automated Rules",
      "Billing & Payments",
      "Business Help Center",
      "Business Support",
      "Creation Package",
      "Insights",
      "MBS",
    ]);
    function u(e) {
      e === void 0 && (e = !1);
      var t = o("ALToolTab").getCurrentToolTab(),
        n = t.tool;
      return n == null || !s.has(n)
        ? !1
        : n === "Business Support" || n === "Business Help Center"
          ? e
            ? (r("qex")._("3885"), r("qex")._("1469") === !0)
            : r("qex")._("1735") === !0
          : !0;
    }
    ((u.isSupportServerCompletionEnabled = e), (l.default = u));
  },
  98,
);
