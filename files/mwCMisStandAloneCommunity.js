__d(
  "mwCMisStandAloneCommunity",
  ["I64", "LSIntEnum", "MessagingCommunityType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(t) {
      return t == null
        ? !1
        : (e || (e = o("I64"))).equal(
            t,
            (s || (s = o("LSIntEnum"))).ofNumber(
              r("MessagingCommunityType").STANDALONE_COMMUNITY,
            ),
          );
    }
    l.default = u;
  },
  98,
);
