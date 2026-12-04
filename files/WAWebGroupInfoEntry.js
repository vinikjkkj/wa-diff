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
      r != null &&
        s(
          e,
          function () {
            var e;
            return (
              ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
                "right",
              )) == null
                ? void 0
                : e.isCurrentDrawer(r)) === !0
            );
          },
          t,
        );
    }
    function d(t, n) {
      var r = function () {
        var e;
        return (
          ((e = o("WAWebDrawerManagerGlobalContext").getGlobalDrawerManager(
            "right",
          )) == null
            ? void 0
            : e.isCurrentDrawer(n)) === !0
        );
      };
      e === n || !r() || ((e = n), s(t, r));
    }
    ((l.startGroupInfoEntry = s),
      (l.withGroupInfoEntry = u),
      (l.startGroupInfoEntryOnBack = c));
  },
  98,
);
