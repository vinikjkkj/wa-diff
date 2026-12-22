__d(
  "WAWebGlobalSearchPeopleRuntime",
  [
    "WAWebGlobalSearchPeoplePresentation",
    "WAWebGlobalSearchPeopleSend",
    "WAWebGlobalSearchPeopleSession",
  ],
  function (t, n, r, o, a, i) {
    var e = importNamespace(
        "WAWebGlobalSearchPeoplePresentation",
      ).presentPeople,
      l = importNamespace(
        "WAWebGlobalSearchPeoplePresentation",
      ).selectedPeopleMetrics,
      s = importNamespace("WAWebGlobalSearchPeopleSend").trackPeopleSend,
      u = importNamespace(
        "WAWebGlobalSearchPeopleSession",
      ).GlobalSearchPeopleSession;
    ((i.presentPeople = e),
      (i.selectedPeopleMetrics = l),
      (i.trackPeopleSend = s),
      (i.GlobalSearchPeopleSession = u));
  },
  66,
);
