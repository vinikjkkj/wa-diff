__d(
  "WAWebDBOrgMemberDelta",
  ["WAWebDBOrg", "WAWebModelStorageUtils", "WAWebOrgOrder"],
  function (t, n, r, o, a, i, l) {
    var e = ["phoneNumber"];
    async function s(e, t) {
      var n = t.added,
        r = t.memberUpdatedTsUsec,
        a = t.removedLids,
        i = t.removesViewer,
        l = t.updated,
        s = { status: "missing_org" };
      return (
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            [o("WAWebDBOrg").ORG_TABLE, o("WAWebDBOrg").ORG_CONTACT_TABLE],
            async function (t) {
              var u = t[0],
                c = t[1],
                p = u,
                _ = c,
                f = await p.get(e);
              if (f != null) {
                if (!m(r, f.memberUpdatedTsUsec)) {
                  s = { status: "stale" };
                  return;
                }
                if (i) {
                  (await p.remove(e),
                    await o("WAWebDBOrg").removeOrgRoster(_, e),
                    (s = { orgs: await p.all(), status: "viewer_removed" }));
                  return;
                }
                var g = Array.from(
                    new Set(
                      [].concat(
                        n.map(function (e) {
                          return e.lid;
                        }),
                        a,
                        l.map(function (e) {
                          return e.lid;
                        }),
                      ),
                    ),
                  ),
                  h = new Map(
                    (await _.anyOf(["lid"], g))
                      .filter(function (t) {
                        return t.orgId === e;
                      })
                      .map(function (e) {
                        return [e.lid, e];
                      }),
                  );
                (await Promise.all(
                  a.map(function (t) {
                    return _.remove([e, t]);
                  }),
                ),
                  await _.bulkCreateOrReplace(
                    n.map(function (t) {
                      return o("WAWebDBOrg").mergeOrgContactRow(
                        babelHelpers.extends({}, t, { orgId: e }),
                        h.get(t.lid),
                      );
                    }),
                  ));
                var y = new Set(a);
                await _.bulkCreateOrReplace(
                  l.flatMap(function (e) {
                    var t = h.get(e.lid);
                    return t == null || y.has(e.lid) ? [] : [d(t, e)];
                  }),
                );
                var C = babelHelpers.extends({}, f, { memberUpdatedTsUsec: r });
                (await p.createOrReplace(C),
                  (s = {
                    org: C,
                    rows: await o("WAWebDBOrg").readRowsByLids(_, g),
                    status: "applied",
                  }));
              }
            },
            "applyOrgMemberDelta",
          ),
        s
      );
    }
    async function u(e, t) {
      var n = t.memberUpdatedTsUsec,
        r = t.newLid,
        a = t.oldLid,
        i = { status: "missing_org" };
      return (
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            [o("WAWebDBOrg").ORG_TABLE, o("WAWebDBOrg").ORG_CONTACT_TABLE],
            async function (t) {
              var l = t[0],
                s = t[1],
                u = l,
                d = s,
                p = await u.get(e);
              if (p != null) {
                if (!m(n, p.memberUpdatedTsUsec)) {
                  i = { status: "stale" };
                  return;
                }
                a !== r && (await c(d, e, a, r));
                var _ = babelHelpers.extends({}, p, { memberUpdatedTsUsec: n });
                await u.createOrReplace(_);
                var f = a === r ? [a] : [a, r];
                i = {
                  org: _,
                  rows: await o("WAWebDBOrg").readRowsByLids(d, f),
                  status: "applied",
                };
              }
            },
            "applyOrgMemberLidChange",
          ),
        i
      );
    }
    async function c(t, n, r, o) {
      var a = await Promise.all([t.get([n, r]), t.get([n, o])]),
        i = a[0],
        l = a[1];
      if (i != null && (await t.remove([n, r]), l == null)) {
        var s = i.phoneNumber,
          u = babelHelpers.objectWithoutPropertiesLoose(i, e),
          c = babelHelpers.extends({}, u, {
            lid: o,
            memberName: u.memberName === r ? "" : u.memberName,
          });
        (c.firstName === r && (c.firstName = ""), await t.createOrReplace(c));
      }
    }
    function d(e, t) {
      var n = t.memberTag,
        r = t.role;
      return babelHelpers.extends({}, e, {
        memberTag: n != null ? n : e.memberTag,
        role: r != null ? r : e.role,
      });
    }
    function m(e, t) {
      return (
        t == null || o("WAWebOrgOrder").compareUnsignedDecimalStrings(e, t) > 0
      );
    }
    ((l.applyOrgMemberDelta = s), (l.applyOrgMemberLidChange = u));
  },
  98,
);
