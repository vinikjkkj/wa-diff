__d(
  "RelayEverywhereAdAccount-resolvers",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "ADACCOUNTID";
    function l(t) {
      return { id: e };
    }
    function s(e) {
      return {
        read: function () {
          return { id: e };
        },
        subscribe: function () {
          return function () {};
        },
      };
    }
    ((i.REID = e), (i.ad_account = l), (i.AdAccountNamespace = s));
  },
  66,
);
