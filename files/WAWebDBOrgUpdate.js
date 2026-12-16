__d(
  "WAWebDBOrgUpdate",
  ["WAWebDBOrg", "WAWebModelStorageUtils", "WAWebOrgOrder"],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r = { status: "missing_org" };
      return (
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            [o("WAWebDBOrg").ORG_TABLE],
            async function (o) {
              var a = o[0],
                i = a,
                l = await i.get(e);
              if (l != null) {
                if (!c(t, l.orgUpdatedTsUsec)) {
                  r = { status: "stale" };
                  return;
                }
                var s = u(l, n, t);
                (await i.createOrReplace(s),
                  (r = { org: s, status: "applied" }));
              }
            },
            "applyOrgMetadataUpdate",
          ),
        r
      );
    }
    async function s(e, t) {
      var n = { status: "missing_org" };
      return (
        await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            [o("WAWebDBOrg").ORG_TABLE, o("WAWebDBOrg").ORG_CONTACT_TABLE],
            async function (r) {
              var a = r[0],
                i = r[1],
                l = a,
                s = i,
                u = await l.get(e);
              if (u != null) {
                if (!c(t, u.orgUpdatedTsUsec)) {
                  n = { status: "stale" };
                  return;
                }
                (await l.remove(e),
                  await o("WAWebDBOrg").removeOrgRoster(s, e),
                  (n = { orgs: await l.all(), status: "deleted" }));
              }
            },
            "applyOrgDeletion",
          ),
        n
      );
    }
    function u(e, t, n) {
      var r = babelHelpers.extends({}, e, {
        name: t.name,
        orgUpdatedTsUsec: n,
      });
      return (
        delete r.coverPhotoHandle,
        delete r.coverPhotoUrl,
        delete r.description,
        delete r.iconHandle,
        delete r.iconThumbUrl,
        delete r.memberTagOptions,
        (t.iconHandle == null || t.iconHandle !== e.iconHandle) &&
          delete r.iconFullUrl,
        t.coverPhotoHandle != null && (r.coverPhotoHandle = t.coverPhotoHandle),
        t.coverPhotoUrl != null && (r.coverPhotoUrl = t.coverPhotoUrl),
        t.description != null && (r.description = t.description),
        t.iconHandle != null && (r.iconHandle = t.iconHandle),
        t.iconThumbUrl != null && (r.iconThumbUrl = t.iconThumbUrl),
        t.memberTagOptions != null && (r.memberTagOptions = t.memberTagOptions),
        r
      );
    }
    function c(e, t) {
      return (
        t == null || o("WAWebOrgOrder").compareUnsignedDecimalStrings(e, t) >= 0
      );
    }
    ((l.applyOrgMetadataUpdate = e), (l.applyOrgDeletion = s));
  },
  98,
);
