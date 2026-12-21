__d(
  "WAWebOpenGroupJoinRequestsFromChat",
  [
    "JSResourceForInteraction",
    "Promise",
    "WAWebGetMaybeChatById",
    "WAWebGroupMembersGating",
    "WAWebGroupMembersRequestsTabResources",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebOpenGroupMembersRequests",
      ).__setRef("WAWebOpenGroupJoinRequestsFromChat"),
      u = r("JSResourceForInteraction")("WAWebGroupMembersView.react").__setRef(
        "WAWebOpenGroupJoinRequestsFromChat",
      );
    function c(t, r) {
      var a = r.entryPoint,
        i = r.isShown,
        l = r.onOpened,
        c = r.openRequestsDrawer;
      return o("WAWebGroupMembersGating").isGroupMembersViewEnabled(t)
        ? (o(
            "WAWebGroupMembersRequestsTabResources",
          ).preloadGroupMembersRequestsTab(),
          (e || (e = n("Promise")))
            .all([s.load(), u.load()])
            .then(function (e) {
              var n = e[0];
              return d(t, n, {
                entryPoint: a,
                isShown: i,
                onOpened: l,
                openRequestsDrawer: c,
              });
            }))
        : (c(), (e || (e = n("Promise"))).resolve());
    }
    function d(e, t, n) {
      var r = n.entryPoint,
        a = n.isShown,
        i = n.onOpened,
        l = n.openRequestsDrawer;
      if (
        !(o("WAWebGetMaybeChatById").getMaybeChatById(e.id) == null || !a())
      ) {
        if (!o("WAWebGroupMembersGating").isGroupMembersViewEnabled(e)) {
          l();
          return;
        }
        (t({ chatId: e.id, entryPoint: r }), i == null || i());
      }
    }
    l.default = c;
  },
  98,
);
