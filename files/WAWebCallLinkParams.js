__d(
  "WAWebCallLinkParams",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "clear_stale_vc",
      l = "user_logged_in";
    function s(e, t) {
      return (
        "/?cmd=call_link&call_type=" +
        encodeURIComponent(e) +
        "&call_token=" +
        encodeURIComponent(t)
      );
    }
    ((i.CLEAR_STALE_VC_PARAM = e),
      (i.USER_LOGGED_IN_PARAM = l),
      (i.buildCallLinkCmdUrl = s));
  },
  66,
);
