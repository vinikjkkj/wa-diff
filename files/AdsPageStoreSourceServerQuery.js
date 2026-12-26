__d(
  "AdsPageStoreSourceServerQuery",
  [
    "AdsPageStoreSourceServerQuery.graphql",
    "AdsPageStoreSourceServerQuery_callPromptSnapshot.graphql",
    "StartConversationsCallPromptPage",
    "readClientFragment",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = e !== void 0 ? e : (e = n("AdsPageStoreSourceServerQuery.graphql")),
      c =
        s !== void 0
          ? s
          : (s = n("AdsPageStoreSourceServerQuery_callPromptSnapshot.graphql"));
    function d(e, t, n) {
      if (n.id !== t) return null;
      var a = { ids: [t.toString()] },
        i = r("readClientFragment")(e, u, c, a, {}, t, function (e) {
          return (e == null ? void 0 : e.basepage_spec) === n ? e : null;
        }).getValue();
      return i != null &&
        o(
          "StartConversationsCallPromptPage",
        ).readStartConversationsCallPromptPage(i, t) != null
        ? i
        : null;
    }
    ((l.AdsPageStoreSourceServerQuery = u),
      (l.readCachedCallPromptPageRef = d));
  },
  98,
);
