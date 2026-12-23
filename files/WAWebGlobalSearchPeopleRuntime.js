__d(
  "WAWebGlobalSearchPeopleRuntime",
  [
    "WAWebGlobalSearchChatOrder",
    "WAWebGlobalSearchPeoplePresentation",
    "WAWebGlobalSearchPeopleSend",
    "WAWebGlobalSearchPeopleSession",
  ],
  function (t, n, r, o, a, i) {
    var e = importNamespace("WAWebGlobalSearchChatOrder").orderChats,
      l = importNamespace("WAWebGlobalSearchPeoplePresentation").presentPeople,
      s = importNamespace(
        "WAWebGlobalSearchPeoplePresentation",
      ).selectedPeopleMetrics,
      u = importNamespace("WAWebGlobalSearchPeopleSend").trackPeopleSend,
      c = importNamespace(
        "WAWebGlobalSearchPeopleSession",
      ).GlobalSearchPeopleSession;
    ((i.orderChats = e),
      (i.presentPeople = l),
      (i.selectedPeopleMetrics = s),
      (i.trackPeopleSend = u),
      (i.GlobalSearchPeopleSession = c));
  },
  66,
);
