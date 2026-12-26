__d(
  "WAWebOrgAdminBulkGroupPlan",
  [
    "fbt",
    "WAWebOrgAdminBulkGroupNaming",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminTableSort",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = "",
      u = "",
      c = { includedByKey: new Map(), names: new Map() };
    function d(t) {
      var n = t.candidates,
        r = t.edits,
        a = r === void 0 ? c : r,
        i = t.maxGroupNameLength,
        l = t.maxMembersPerGroup,
        s = t.selection,
        d = t.template,
        m = new Map(),
        p = 0,
        _ = 0,
        h = s.scope == null ? [] : [s.scope],
        C = f(s) ? g(n, s.scope) : [],
        b = new Map(
          s.tags.map(function (e) {
            return [
              e,
              new Map(
                y(C, e).map(function (e) {
                  var t = e.value;
                  return [
                    o(
                      "WAWebOrgAdminBulkGroupNaming",
                    ).getOrgAdminBulkGroupMemberTagKey(t),
                    t,
                  ];
                }),
              ),
            ];
          }),
        );
      C.forEach(function (t) {
        if (!o("WAWebOrgAdminGroupCandidate").canAddOrgAdminGroupCandidate(t)) {
          _ += 1;
          return;
        }
        var n = E(t, s.tags, b),
          r = n == null ? null : [].concat(h, n),
          a =
            r == null
              ? e
              : r
                  .map(function (e) {
                    var t = e.value;
                    return o(
                      "WAWebOrgAdminBulkGroupNaming",
                    ).getOrgAdminBulkGroupMemberTagKey(t);
                  })
                  .join(u),
          i = m.get(a);
        if (i == null) {
          m.set(a, { membersByKey: new Map([[t.key, t]]), tagValues: r });
          return;
        }
        (i.membersByKey.has(t.key) && (p += 1), i.membersByKey.set(t.key, t));
      });
      var v = Array.from(m.entries())
          .map(function (e) {
            var t,
              n,
              r = e[0],
              s = e[1],
              u = s.membersByKey,
              c = s.tagValues,
              m = Array.from(u.values()),
              p =
                c == null
                  ? L(d)
                  : o(
                      "WAWebOrgAdminBulkGroupNaming",
                    ).formatOrgAdminBulkGroupName(d, c),
              _ = ((t = a.names.get(r)) != null ? t : "").trim(),
              f = _ === "" ? p : _,
              g = [];
            return (
              f.length > i && g.push("name_too_long"),
              m.length > l && g.push("too_many_members"),
              {
                autoName: p,
                included: (n = a.includedByKey.get(r)) != null ? n : !0,
                key: r,
                members: m,
                name: f,
                tagValues: c != null ? c : h,
                validationErrors: g,
              }
            );
          })
          .sort(I),
        S = o("WAWebOrgAdminTableSort").sortOrgAdminTableRows(
          v,
          o("WAWebOrgAdminTableSort").ORG_ADMIN_TABLE_NAME_SORT,
          function (t) {
            var n = t.key,
              r = t.tagValues;
            return n === e ? null : r[0].value;
          },
          function (e) {
            var t,
              n,
              r = e.tagValues;
            return (t = (n = r[1]) == null ? void 0 : n.value) != null ? t : "";
          },
        ),
        R = S.filter(function (e) {
          return e.included;
        });
      return {
        collapsedMemberCount: p,
        excludedMemberCount: _,
        groups: S,
        includedGroups: R,
        invalidGroupCount: R.filter(function (e) {
          return e.validationErrors.length > 0;
        }).length,
      };
    }
    function m() {
      return s._(/*BTDS*/ "").toString();
    }
    function p(e) {
      var t = e.scope,
        n = e.tags;
      return t == null ? n : [t.tag].concat(n);
    }
    function _(e) {
      var t = e.scope,
        n = e.tags;
      return t == null && n.length === 1 ? ["value"] : n;
    }
    function f(e) {
      return e.scope != null || e.tags.length > 0;
    }
    function g(e, t) {
      if (t == null) return e;
      var n = o(
        "WAWebOrgAdminBulkGroupNaming",
      ).getOrgAdminBulkGroupMemberTagKey(t.value);
      return e.filter(function (e) {
        var r = h(e, t.tag);
        return (
          r != null &&
          o("WAWebOrgAdminBulkGroupNaming").getOrgAdminBulkGroupMemberTagKey(
            r,
          ) === n
        );
      });
    }
    function h(e, t) {
      return o(
        "WAWebOrgAdminBulkGroupNaming",
      ).normalizeOrgAdminBulkGroupMemberTag(
        t === "member_tag"
          ? e.memberTag
          : o(
              "WAWebOrgAdminGroupCandidate",
            ).getOrgAdminGroupCandidateSecondaryMemberTag(e),
      );
    }
    function y(e, t) {
      var n = new Map();
      return (
        e.forEach(function (e) {
          var r,
            a = h(e, t);
          if (a != null) {
            var i = o(
                "WAWebOrgAdminBulkGroupNaming",
              ).getOrgAdminBulkGroupMemberTagKey(a),
              l = n.get(i);
            n.set(i, {
              count: ((r = l == null ? void 0 : l.count) != null ? r : 0) + 1,
              value: l == null ? a : k(l.value, a),
            });
          }
        }),
        o("WAWebOrgAdminTableSort").sortOrgAdminTableRows(
          Array.from(n.keys())
            .sort()
            .flatMap(function (e) {
              var t;
              return (t = n.get(e)) != null ? t : [];
            }),
          o("WAWebOrgAdminTableSort").ORG_ADMIN_TABLE_NAME_SORT,
          function (e) {
            var t = e.value;
            return t;
          },
          function (e) {
            var t = e.value;
            return t;
          },
        )
      );
    }
    function C(e) {
      return e.reduce(function (e, t) {
        return e + t.members.length;
      }, 0);
    }
    function b(e, t) {
      if (e === t) return !0;
      var n = v(e),
        r = v(t);
      return (
        n.size === r.size &&
        Array.from(n).every(function (e) {
          return r.has(e);
        })
      );
    }
    function v(e) {
      return new Set(
        e.flatMap(function (e) {
          var t = e.key,
            n = e.members;
          return n.map(function (e) {
            return [
              t,
              e.key,
              o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(e),
            ].join(u);
          });
        }),
      );
    }
    function S(e) {
      return e.reduce(function (e, t) {
        return Math.max(e, t.members.length);
      }, 0);
    }
    function R(e) {
      return (
        e.excludedMemberCount +
        C(
          e.groups.filter(function (e) {
            return !e.included;
          }),
        )
      );
    }
    function L(e) {
      var t = m();
      return e.organizationName !== "" &&
        e.pattern.includes(
          o("WAWebOrgAdminBulkGroupNaming")
            .ORG_ADMIN_BULK_GROUP_ORGANIZATION_TOKEN,
        )
        ? t + " \xB7 " + e.organizationName
        : t;
    }
    function E(e, t, n) {
      var r = [];
      for (var a of t) {
        var i,
          l,
          s = h(e, a);
        if (s == null) return null;
        r.push({
          tag: a,
          value:
            (i =
              (l = n.get(a)) == null
                ? void 0
                : l.get(
                    o(
                      "WAWebOrgAdminBulkGroupNaming",
                    ).getOrgAdminBulkGroupMemberTagKey(s),
                  )) != null
              ? i
              : s,
        });
      }
      return r;
    }
    function k(e, t) {
      return e < t ? e : t;
    }
    function I(t, n) {
      var r = t.key === e;
      return r !== (n.key === e)
        ? r
          ? 1
          : -1
        : t.key < n.key
          ? -1
          : t.key > n.key
            ? 1
            : 0;
    }
    ((l.ORG_ADMIN_BULK_GROUP_NO_MEMBER_TAG_KEY = e),
      (l.buildOrgAdminBulkGroupPlan = d),
      (l.getOrgAdminBulkGroupUnassignedName = m),
      (l.getOrgAdminBulkGroupSelectionTags = p),
      (l.getOrgAdminBulkGroupRequiredNameTokens = _),
      (l.isOrgAdminBulkGroupSelectionReady = f),
      (l.filterOrgAdminBulkGroupCandidatesToScope = g),
      (l.getOrgAdminBulkGroupCandidateTag = h),
      (l.getOrgAdminBulkGroupTagValueCounts = y),
      (l.countOrgAdminBulkGroupMembers = C),
      (l.haveSameOrgAdminBulkGroupMembers = b),
      (l.getOrgAdminBulkGroupLargestMemberCount = S),
      (l.getOrgAdminBulkGroupLeftOutMemberCount = R));
  },
  226,
);
