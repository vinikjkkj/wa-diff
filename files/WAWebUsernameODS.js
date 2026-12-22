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
    function d() {
      r("WAWebODS").incr("web.username.phone_number_row.read_only_view");
    }
    function m() {
      r("WAWebODS").incr("web.username.phone_number_row.read_only_click");
    }
    ((l.logUsernameSideSubHashCollision = e),
      (l.logUsernameSideSubNoLidForHash = s),
      (l.logUsernameKeyRowReadOnlyView = u),
      (l.logUsernameKeyRowReadOnlyClick = c),
      (l.logUsernamePhoneNumberRowReadOnlyView = d),
      (l.logUsernamePhoneNumberRowReadOnlyClick = m));
  },
  98,
);
