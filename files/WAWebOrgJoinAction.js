__d(
  "WAWebOrgJoinAction",
  ["WALogger", "WAWebOrgJoinGraphQL", "WAWebOrgOpenJoinedNetworkAction"],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t) {
      var n = await o("WAWebOrgJoinGraphQL").joinOrg(t);
      if (n.status === "error") return n;
      var r = await o("WAWebOrgOpenJoinedNetworkAction").openJoinedOrgNetwork(
        n.orgId,
      );
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[org-join] joined a network, opened=",
              "",
            ])),
          String(r),
        ),
        { opened: r, orgId: n.orgId, status: "joined" }
      );
    }
    l.joinOrgNetwork = s;
  },
  98,
);
