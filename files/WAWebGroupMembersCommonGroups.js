__d(
  "WAWebGroupMembersCommonGroups",
  [
    "WALogger",
    "WAWebFindCommonGroupsContactAction",
    "WAWebGroupAdminGroupSort",
    "WAWebUserUtils",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = new WeakSet(),
      u = new WeakSet(),
      c = new Set();
    function d(e) {
      return m(
        e.map(function (e) {
          return e.contact;
        }),
      );
    }
    function m(t) {
      var n = t.filter(function (e) {
        return (
          !o("WAWebUserUtils").isMeAccount(e.id) &&
          !s.has(e) &&
          (e.commonGroups == null || e.commonGroups.stale)
        );
      });
      return n.length === 0
        ? null
        : (n.forEach(function (e) {
            (s.add(e), u.delete(e));
          }),
          y(),
          o("WAWebFindCommonGroupsContactAction")
            .findCommonGroupsForContacts(n)
            .catch(function (t) {
              (o("WALogger")
                .WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "loadGroupMembersCommonGroups: reading the groups in common failed",
                    ])),
                )
                .catching(r("getErrorSafe")(t)),
                n.forEach(function (e) {
                  return u.add(e);
                }));
            })
            .finally(function () {
              (n.forEach(function (e) {
                return s.delete(e);
              }),
                y());
            }));
    }
    function p(e) {
      return e.some(function (e) {
        return s.has(e.contact);
      });
    }
    function _(e) {
      return u.has(e);
    }
    function f(e) {
      return (
        c.add(e),
        function () {
          c.delete(e);
        }
      );
    }
    function g(e, t) {
      var n;
      return (n = e.commonGroups) == null
        ? void 0
        : n.filter(function (e) {
            return !e.id.equals(t);
          }).length;
    }
    function h(e, t) {
      var n = e.commonGroups;
      return n == null
        ? null
        : n
            .filter(function (e) {
              return !e.id.equals(t);
            })
            .sort(o("WAWebGroupAdminGroupSort").compareByRecent);
    }
    function y() {
      c.forEach(function (e) {
        return e();
      });
    }
    ((l.loadGroupMembersCommonGroups = d),
      (l.loadContactsCommonGroups = m),
      (l.isReadingGroupMembersCommonGroups = p),
      (l.didCommonGroupsReadFail = _),
      (l.subscribeToGroupMembersCommonGroupsReads = f),
      (l.countOtherCommonGroups = g),
      (l.getOtherCommonGroups = h));
  },
  98,
);
