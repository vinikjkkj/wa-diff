__d(
  "WAWebGroupMembersCommonGroups",
  [
    "Promise",
    "WALogger",
    "WAWebFindCommonGroupsContactAction",
    "WAWebGroupAdminGroupSort",
    "WAWebGroupMembersCommonGroupsCache",
    "WAWebNoop",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new WeakSet(),
      c = new WeakSet(),
      d = new Set();
    function m(e) {
      (o("WAWebGroupMembersCommonGroupsCache").keepCachedCommonGroupsUpToDate(),
        o(
          "WAWebGroupMembersCommonGroupsCache",
        ).forgetCachedCommonGroupsOfLiveLists(
          e.map(function (e) {
            return e.contact;
          }),
        ));
      var t = e
        .map(function (e) {
          return e.contact;
        })
        .filter(function (e) {
          return !o("WAWebUserUtils").isMeAccount(e.id) && !u.has(e) && v(e);
        });
      if (t.length === 0) return null;
      var a = t.filter(function (e) {
          return e.commonGroups != null;
        }),
        i = t.filter(function (e) {
          return e.commonGroups == null;
        });
      return (s || (s = n("Promise")))
        .all([
          S(a, function () {
            return o(
              "WAWebFindCommonGroupsContactAction",
            ).findCommonGroupsForContacts(a);
          }),
          S(i, function () {
            var e = o(
              "WAWebGroupMembersCommonGroupsCache",
            ).startCachedCommonGroupsRead();
            return o("WAWebFindCommonGroupsContactAction")
              .readCommonGroupsForContacts(i)
              .then(function (t) {
                return o(
                  "WAWebGroupMembersCommonGroupsCache",
                ).cacheCommonGroups(t, e);
              });
          }),
        ])
        .then(r("WAWebNoop"));
    }
    function p(e) {
      var t = e.filter(function (e) {
        return (
          !o("WAWebUserUtils").isMeAccount(e.id) &&
          !u.has(e) &&
          (e.commonGroups == null || e.commonGroups.stale)
        );
      });
      return t.length === 0
        ? null
        : S(t, function () {
            return o(
              "WAWebFindCommonGroupsContactAction",
            ).findCommonGroupsForContacts(t);
          });
    }
    function _(e) {
      return e.some(function (e) {
        return u.has(e.contact);
      });
    }
    function f(e) {
      return c.has(e);
    }
    function g(e) {
      d.add(e);
      var t = o(
        "WAWebGroupMembersCommonGroupsCache",
      ).subscribeToCachedCommonGroups(e);
      return function () {
        (d.delete(e), t());
      };
    }
    function h(e) {
      var t;
      return (t = b(e)) == null ? void 0 : t.length;
    }
    function y(e, t) {
      var n;
      return (n = b(e)) == null
        ? void 0
        : n.filter(function (e) {
            return !e.id.equals(t);
          }).length;
    }
    function C(e, t) {
      var n = b(e);
      return n == null
        ? null
        : n
            .filter(function (e) {
              return !e.id.equals(t);
            })
            .sort(o("WAWebGroupAdminGroupSort").compareByRecent);
    }
    function b(e) {
      var t;
      return (t = e.commonGroups) != null
        ? t
        : o("WAWebGroupMembersCommonGroupsCache").getCachedCommonGroups(e);
    }
    function v(e) {
      var t = e.commonGroups;
      return t != null
        ? t.stale
        : o("WAWebGroupMembersCommonGroupsCache").needsCachedCommonGroupsRead(
            e,
          );
    }
    function S(t, n) {
      return t.length === 0
        ? null
        : (t.forEach(function (e) {
            (u.add(e), c.delete(e));
          }),
          R(),
          n()
            .catch(function (n) {
              (o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "loadGroupMembersCommonGroups: reading the groups in common failed",
                    ])),
                )
                .catching(r("getErrorSafe")(n)),
                t.forEach(function (e) {
                  return c.add(e);
                }));
            })
            .finally(function () {
              (t.forEach(function (e) {
                return u.delete(e);
              }),
                R());
            }));
    }
    function R() {
      d.forEach(function (e) {
        return e();
      });
    }
    ((l.loadGroupMembersCommonGroups = m),
      (l.loadContactsCommonGroups = p),
      (l.isReadingGroupMembersCommonGroups = _),
      (l.didCommonGroupsReadFail = f),
      (l.subscribeToGroupMembersCommonGroupsReads = g),
      (l.countCommonGroups = h),
      (l.countOtherCommonGroups = y),
      (l.getOtherCommonGroups = C));
  },
  98,
);
