__d(
  "WAWebNotificationsSettingsDisabledReasons",
  ["fbt"],
  function (t, n, r, o, a, i, l, s) {
    function e() {
      return s._(/*BTDS*/ "");
    }
    function u() {
      return s._(/*BTDS*/ "");
    }
    function c() {
      return s._(/*BTDS*/ "");
    }
    function d() {
      return s._(/*BTDS*/ "");
    }
    function m() {
      return s._(/*BTDS*/ "");
    }
    function p(t, n, r) {
      var o = null;
      t ? (o = e()) : n && (o = c());
      var a = m();
      return (
        n ? (a = c()) : r && (a = d()),
        {
          messageNotifications: o != null ? o : e(),
          messageDependent: o != null ? o : d(),
          callDependent: n ? c() : m(),
          offlineCalls: a,
        }
      );
    }
    function _() {
      return u();
    }
    function f(e) {
      return e ? c() : d();
    }
    function g() {
      return m();
    }
    function h() {
      return s._(/*BTDS*/ "");
    }
    ((l.getNotificationsDisabledReasons = p),
      (l.callNotificationsBlockedReason = _),
      (l.statusReactionsDisabledReason = f),
      (l.callNotificationsOffReason = g),
      (l.granularShowNotificationsOffReason = h));
  },
  226,
);
