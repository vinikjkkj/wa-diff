__d(
  "WAWebGroupInfoEntry",
  [
    "WAWebChatGetters",
    "WAWebDrawerManagerGlobalContext",
    "WAWebGroupInfoEntryHandlers",
    "WAWebInfoFlowStep",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t, n) {
      if (o("WAWebChatGetters").getIsGroup(e)) {
        var r = [];
        for (var a of o("WAWebGroupInfoEntryHandlers").groupInfoEntryHandlers) {
          var i = a(e);
          i != null && r.push(i(t, n));
        }
        return r.length === 0
          ? void 0
          : function () {
              r.forEach(function (e) {
                return e();
              });
            };
      }
    }
    function u(e, t, n) {
      return !o("WAWebChatGetters").getIsGroup(e) ||
        (n != null && n !== o("WAWebInfoFlowStep").InfoFlowStep.GroupInfo)
        ? t
        : babelHelpers.extends({}, t, {
            onDrawerIdAssigned: function (r) {
              (t.onDrawerIdAssigned == null || t.onDrawerIdAssigned(r),
                d(e, r));
            },
          });
    }
    function c(e, t) {
      var n,
        r =
          (n = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "right",
          )) == null
            ? void 0
            : n.getCurrentDrawerId();
      r != null && m(e, r, t);
    }
    function d(t, n) {
      var r;
      ((r = e) == null ? void 0 : r.id) !== n && m(t, n);
    }
    function m(t, n, r) {
      var a = function () {
        var e;
        return (
          ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "right",
          )) == null
            ? void 0
            : e.isCurrentDrawer(n)) === !0
        );
      };
      if (a()) {
        var i = e;
        if (
          !(
            (i == null ? void 0 : i.id) !== n &&
            !o("WAWebDrawerManagerGlobalContext").registerDrawerExit(
              n,
              function () {
                return p(n);
              },
            )
          )
        ) {
          var l = { id: n, dispose: null },
            u = function () {
              return e === l && a();
            };
          ((e = l),
            i == null || i.dispose == null || i.dispose(),
            (l.dispose = s(t, u, r)),
            u() || l.dispose == null || l.dispose());
        }
      }
    }
    function p(t) {
      var n = e;
      if (!(n == null || n.id !== t)) {
        var r = n.dispose;
        ((e = null), r == null || r());
      }
    }
    ((l.startGroupInfoEntry = s),
      (l.withGroupInfoEntry = u),
      (l.startGroupInfoEntryOnBack = c));
  },
  98,
);
