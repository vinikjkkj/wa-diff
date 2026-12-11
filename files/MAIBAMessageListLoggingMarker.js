__d(
  "MAIBAMessageListLoggingMarker",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { maiba_message_list: "webview" },
      l = 0;
    function s() {
      l += 1;
      var e = !0;
      return function () {
        e && ((e = !1), (l -= 1));
      };
    }
    function u() {
      return l > 0 ? e : null;
    }
    ((i.registerMAIBAWebViewMessageListLogging = s),
      (i.getMAIBAMessageListLoggingMarker = u));
  },
  66,
);
