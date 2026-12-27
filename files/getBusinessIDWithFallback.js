__d(
  "getBusinessIDWithFallback",
  ["AdsInterfacesLogger", "CurrentBusinessUser", "ExecutionEnvironment"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function (t, n, o) {
        r("AdsInterfacesLogger").log({
          eventName: "message_marketing_missing_business_id_error",
          data: { business_id: t, ad_account_id: n, subsequent_data: o },
        });
      };
    function u() {
      var t = r("CurrentBusinessUser").business_id;
      if (t == null && (e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var n = new URLSearchParams(window.location.search),
          o = n.get("business_id");
        o !== null && ((t = o), s(t, n.get("act"), window.location.href));
      }
      return t;
    }
    l.default = u;
  },
  98,
);
