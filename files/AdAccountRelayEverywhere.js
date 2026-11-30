__d(
  "AdAccountRelayEverywhere",
  [
    "AdAccountRelayEverywhereFragment.graphql",
    "RelayEverywhere-resolvers",
    "RelayHooks",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t) {
      return (
        o("RelayHooks").readFragment(
          e !== void 0
            ? e
            : (e = n("AdAccountRelayEverywhereFragment.graphql")),
          t,
        ),
        { id: o("RelayEverywhere-resolvers").REID }
      );
    }
    l.relay_everywhere = s;
  },
  98,
);
