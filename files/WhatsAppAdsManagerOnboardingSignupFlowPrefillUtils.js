__d(
  "WhatsAppAdsManagerOnboardingSignupFlowPrefillUtils",
  ["WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryConfig"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 50,
      s = function (n) {
        if (n != null) {
          var t = [],
            r = new Map();
          o(
            "WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryConfig",
          ).SupportedCategories.forEach(function (e) {
            var a = u(
                o(
                  "WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryConfig",
                ).CategoryConfig[e].label.toString(),
                n,
              ),
              i = r.get(a);
            i !== void 0
              ? r.set(
                  a,
                  [].concat(i, [
                    o(
                      "WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryConfig",
                    ).CategoryConfig[e].id,
                  ]),
                )
              : (r.set(a, [
                  o(
                    "WhatsAppBusinessAccountManagerPhoneNumberProfileCategoryConfig",
                  ).CategoryConfig[e].id,
                ]),
                t.push(a));
          });
          var a = Math.max.apply(Math, t);
          if (a >= e) {
            var i = r.get(a);
            if (i !== void 0 && i.length === 1) return i[0];
          }
        }
      },
      u = function (t, n) {
        var e = t,
          r = n;
        t.length < n.length && ((e = n), (r = t));
        var o = e.length;
        return o === 0 ? 1 : (((o - c(e, r)) / o) * 1e4) / 100;
      },
      c = function (t, n) {
        for (
          var e = t.toLowerCase(), r = n.toLowerCase(), o = [], a = 0;
          a <= e.length;
          a++
        ) {
          for (var i = a, l = 0; l <= r.length; l++)
            if (a === 0) o[l] = l;
            else if (l > 0) {
              var s = o[l - 1];
              (e.charAt(a - 1) !== r.charAt(l - 1) &&
                (s = Math.min(Math.min(s, i), o[l]) + 1),
                (o[l - 1] = i),
                (i = s));
            }
          a > 0 && (o[r.length] = i);
        }
        return o[r.length];
      };
    l.getSuggestedCategory = s;
  },
  98,
);
