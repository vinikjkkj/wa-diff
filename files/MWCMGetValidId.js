__d(
  "MWCMGetValidId",
  ["FBLogger", "I64"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      return (
        n === void 0 && (n = !1),
        t == null
          ? (n && r("FBLogger")("cc_web").warn("FB Group ID is not defined"),
            !1)
          : (e || (e = o("I64"))).le(t, (e || (e = o("I64"))).zero)
            ? (n &&
                r("FBLogger")("cc_web").warn(
                  "FB Group ID is invalid: %s",
                  (e || (e = o("I64"))).to_string(t),
                ),
              !1)
            : !0
      );
    }
    function u(t) {
      if (t != null && !(e || (e = o("I64"))).le(t, (e || (e = o("I64"))).zero))
        return t;
    }
    ((l.MWCMHasValidFbGroupId = s), (l.MWCMGetValidFbGroupIdOrUndefined = u));
  },
  98,
);
