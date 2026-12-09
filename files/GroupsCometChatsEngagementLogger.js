__d(
  "GroupsCometChatsEngagementLogger",
  ["requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e == null) throw new TypeError("Cannot destructure " + e);
    }
    var s = r("requireDeferred")("C4gEngagementFalcoEvent").__setRef(
      "GroupsCometChatsEngagementLogger",
    );
    function u(t) {
      var n = babelHelpers.extends({}, (e(t), t));
      s.onReady(function (e) {
        return e.log(function () {
          return babelHelpers.extends({}, n);
        });
      });
    }
    l.log = u;
  },
  98,
);
