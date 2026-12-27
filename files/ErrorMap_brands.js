__d(
  "ErrorMap.brands",
  ["ads-lib-connect_DEPRECATED"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return { msg: e.error_user_msg || s(e), title: e.error_user_title || "" };
    }
    function s(e) {
      var t = o("ads-lib-connect_DEPRECATED").getErrorMessage(e);
      return u((t.msg || e.message || "").replace(/^\(.*\)\s/, ""));
    }
    function u(e) {
      return !e || !e.length ? e : e.charAt(0).toUpperCase() + e.slice(1);
    }
    l.lookup = e;
  },
  98,
);
