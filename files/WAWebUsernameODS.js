__d(
  "WAWebUsernameODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e() {
      r("WAWebODS").incr("web.username.side_sub.hash_collision");
    }
    function s() {
      r("WAWebODS").incr("web.username.side_sub.no_lid_for_hash");
    }
    function u() {
      r("WAWebODS").incr("web.username.key_row.read_only_view");
    }
    function c() {
      r("WAWebODS").incr("web.username.key_row.read_only_click");
    }
    ((l.logUsernameSideSubHashCollision = e),
      (l.logUsernameSideSubNoLidForHash = s),
      (l.logUsernameKeyRowReadOnlyView = u),
      (l.logUsernameKeyRowReadOnlyClick = c));
  },
  98,
);
