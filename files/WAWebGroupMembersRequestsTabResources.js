__d(
  "WAWebGroupMembersRequestsTabResources",
  ["JSResourceForInteraction", "WAWebLazyLoadedRetriable", "WAWebNoop"],
  function (t, n, r, o, a, i, l) {
    var e = r("JSResourceForInteraction")(
        "WAWebGroupMembersRequestsPanel.react",
      ).__setRef("WAWebGroupMembersRequestsTabResources"),
      s = r("JSResourceForInteraction")(
        "WAWebGroupMembersRequestsSort.react",
      ).__setRef("WAWebGroupMembersRequestsTabResources"),
      u = r("WAWebLazyLoadedRetriable")(function () {
        return e.load();
      }, "GroupMembersRequestsPanel"),
      c = r("WAWebLazyLoadedRetriable")(function () {
        return s.load();
      }, "GroupMembersRequestsSort");
    function d() {
      (u().catch(r("WAWebNoop")), c().catch(r("WAWebNoop")));
    }
    ((l.requireGroupMembersRequestsPanel = u),
      (l.requireGroupMembersRequestsSort = c),
      (l.preloadGroupMembersRequestsTab = d));
  },
  98,
);
