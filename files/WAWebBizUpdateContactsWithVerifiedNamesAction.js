__d(
  "WAWebBizUpdateContactsWithVerifiedNamesAction",
  [
    "WAWebABProps",
    "WAWebApiVerifiedBusinessName",
    "WAWebBusinessProfileTypes",
    "WAWebContactCollection",
    "WAWebHandleMsgTypes",
    "WAWebWidFactory",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = {};
      for (var r of e) {
        var a = r.id;
        n[a.user] = r;
      }
      for (var i of t) {
        var l = i.id;
        if (!l.isBot()) {
          var u = n[l.user],
            c = !!u,
            d = u || {},
            m = d.isApi,
            p = d.isSmb,
            _ = d.level,
            f = d.name,
            g = d.privacyMode,
            h = !!m,
            y = {
              isBusiness: c,
              isEnterprise: h,
              isSmb: !!p,
              verifiedLevel: o("WAWebBusinessProfileTypes").convertLevel(_),
              verifiedName: f,
              privacyMode: s(i.privacyMode, g),
            };
          i.set(y);
        }
      }
    }
    function s(e, t) {
      return e === t || !u(e, t)
        ? t
        : o("WAWebABProps").getABPropConfigValue(
              "web_filtered_contacts_coalesce_recompute",
            ) === !0
          ? e
          : t;
    }
    function u(e, t) {
      return e == null || t == null
        ? e == null && t == null
        : e.actualActors === t.actualActors &&
            e.hostStorage === t.hostStorage &&
            e.privacyModeTs === t.privacyModeTs;
    }
    async function c() {
      var t = (
        await o("WAWebApiVerifiedBusinessName").getAllVerifiedNames()
      ).map(function (e) {
        var t = e.id,
          n = e.isApi,
          a = e.isSmb,
          i = e.level,
          l = e.name,
          s = e.privacyMode;
        return {
          id: o("WAWebWidFactory").createUserWidOrThrow(t),
          name: l,
          level: i,
          isApi: n,
          isSmb: a,
          privacyMode: s
            ? {
                actualActors: r("nullthrows")(
                  o("WAWebHandleMsgTypes").ActualActorsEnumType.cast(
                    s.actualActors,
                  ),
                ),
                hostStorage: r("nullthrows")(
                  o("WAWebHandleMsgTypes").HostStorageEnumType.cast(
                    s.hostStorage,
                  ),
                ),
                privacyModeTs: s.privacyModeTs,
              }
            : null,
        };
      });
      e(t, o("WAWebContactCollection").ContactCollection.toArray());
    }
    ((l.updateContactsWithVerifiedNames = e),
      (l.applyContactBusinessProps = c));
  },
  98,
);
