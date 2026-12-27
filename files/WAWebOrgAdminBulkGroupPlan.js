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
      c = { includedByKey: new Map(), names: new Map() },
      d = /[^\u0131]+/g,
      m = [];
    function p(t) {
      var n = t.candidates,
        r = t.edits,
        a = r === void 0 ? c : r,
        i = t.existingGroups,
        l = i === void 0 ? m : i,
        s = t.maxGroupNameLength,
        d = t.maxGroupsPerRun,
        p = d === void 0 ? 1 / 0 : d,
        g = t.maxMembersPerGroup,
        h = t.selection,
        y = t.template,
        v = new Map(),
        R = 0,
        L = 0,
        E = h.scope == null ? [] : [h.scope],
        k = C(h) ? b(n, h.scope) : [],
        I = new Map(
          h.tags.map(function (e) {
            return [
              e,
              new Map(
                S(k, e).map(function (e) {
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
      k.forEach(function (t) {
        if (!o("WAWebOrgAdminGroupCandidate").canAddOrgAdminGroupCandidate(t)) {
          L += 1;
          return;
        }
        var n = D(t, h.tags, I),
          r = n == null ? null : [].concat(E, n),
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
          i = v.get(a);
        if (i == null) {
          v.set(a, { membersByKey: new Map([[t.key, t]]), tagValues: r });
          return;
        }
        (i.membersByKey.has(t.key) && (R += 1), i.membersByKey.set(t.key, t));
      });
      var x = new Set(
          l.map(function (e) {
            var t = e.subject;
            return f(t);
          }),
        ),
        P = function (t) {
          return x.has(f(t));
        },
        N = Array.from(v.entries())
          .map(function (e) {
            var t,
              n = e[0],
              r = e[1],
              i = r.membersByKey,
              l = r.tagValues,
              u = Array.from(i.values()),
              c =
                l == null
                  ? T(y)
                  : o(
                      "WAWebOrgAdminBulkGroupNaming",
                    ).formatOrgAdminBulkGroupName(y, l),
              d = ((t = a.names.get(n)) != null ? t : "").trim(),
              m = d === "" ? c : d,
              p = [];
            return (
              m.length > s && p.push("name_too_long"),
              u.length > g && p.push("too_many_members"),
              {
                autoName: c,
                included: !P(c),
                key: n,
                members: u,
                name: m,
                nameExists: P(m),
                tagValues: l != null ? l : E,
                validationErrors: p,
              }
            );
          })
          .sort($),
        M = o("WAWebOrgAdminTableSort").sortOrgAdminTableRows(
          N,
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
        w = M.filter(function (e) {
          return e.included;
        }),
        A = new Set(
          w.slice(0, p).map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        F = _(
          M.map(function (e) {
            var t;
            return babelHelpers.extends({}, e, {
              included:
                (t = a.includedByKey.get(e.key)) != null ? t : A.has(e.key),
            });
          }),
        ),
        O = F.filter(function (e) {
          return e.included;
        });
      return {
        collapsedMemberCount: R,
        excludedMemberCount: L,
        exceedsGroupsPerRun: w.slice(p).some(function (t) {
          var n = t.key;
          return n !== e;
        }),
        groups: F,
        includedGroups: O,
        invalidGroupCount: O.filter(function (e) {
          return e.validationErrors.length > 0;
        }).length,
      };
    }
    function _(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = e.included,
            o = e.name,
            a = f(o);
          t.set(a, ((n = t.get(a)) != null ? n : 0) + (r ? 1 : 0));
        }),
        e.map(function (e) {
          var n;
          return babelHelpers.extends({}, e, {
            nameIsShared:
              e.included && ((n = t.get(f(e.name))) != null ? n : 0) > 1,
          });
        })
      );
    }
    function f(e) {
      return o("WAWebOrgAdminBulkGroupNaming")
        .getOrgAdminBulkGroupMemberTagKey(e)
        .replace(d, function (e) {
          return e.toUpperCase();
        })
        .normalize();
    }
    function g() {
      return s._(/*BTDS*/ "").toString();
    }
    function h(e) {
      var t = e.scope,
        n = e.tags;
      return t == null ? n : [t.tag].concat(n);
    }
    function y(e) {
      var t = e.scope,
        n = e.tags;
      return t == null && n.length === 1 ? ["value"] : n;
    }
    function C(e) {
      return e.scope != null || e.tags.length > 0;
    }
    function b(e, t) {
      if (t == null) return e;
      var n = o(
        "WAWebOrgAdminBulkGroupNaming",
      ).getOrgAdminBulkGroupMemberTagKey(t.value);
      return e.filter(function (e) {
        var r = v(e, t.tag);
        return (
          r != null &&
          o("WAWebOrgAdminBulkGroupNaming").getOrgAdminBulkGroupMemberTagKey(
            r,
          ) === n
        );
      });
    }
    function v(e, t) {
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
    function S(e, t) {
      var n = new Map();
      return (
        e.forEach(function (e) {
          var r,
            a = v(e, t);
          if (a != null) {
            var i = o(
                "WAWebOrgAdminBulkGroupNaming",
              ).getOrgAdminBulkGroupMemberTagKey(a),
              l = n.get(i);
            n.set(i, {
              count: ((r = l == null ? void 0 : l.count) != null ? r : 0) + 1,
              value: l == null ? a : x(l.value, a),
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
    function R(e) {
      return e.reduce(function (e, t) {
        return e + t.members.length;
      }, 0);
    }
    function L(e, t) {
      if (e === t) return !0;
      var n = E(e),
        r = E(t);
      return (
        n.size === r.size &&
        Array.from(n).every(function (e) {
          return r.has(e);
        })
      );
    }
    function E(e) {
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
    function k(e) {
      return e.reduce(function (e, t) {
        return Math.max(e, t.members.length);
      }, 0);
    }
    function I(e) {
      return (
        e.excludedMemberCount +
        R(
          e.groups.filter(function (e) {
            return !e.included;
          }),
        )
      );
    }
    function T(e) {
      var t = g();
      return e.organizationName !== "" &&
        e.pattern.includes(
          o("WAWebOrgAdminBulkGroupNaming")
            .ORG_ADMIN_BULK_GROUP_ORGANIZATION_TOKEN,
        )
        ? t + " \xB7 " + e.organizationName
        : t;
    }
    function D(e, t, n) {
      var r = [];
      for (var a of t) {
        var i,
          l,
          s = v(e, a);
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
    function x(e, t) {
      return e < t ? e : t;
    }
    function $(t, n) {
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
      (l.buildOrgAdminBulkGroupPlan = p),
      (l.getOrgAdminBulkGroupUnassignedName = g),
      (l.getOrgAdminBulkGroupSelectionTags = h),
      (l.getOrgAdminBulkGroupRequiredNameTokens = y),
      (l.isOrgAdminBulkGroupSelectionReady = C),
      (l.filterOrgAdminBulkGroupCandidatesToScope = b),
      (l.getOrgAdminBulkGroupCandidateTag = v),
      (l.getOrgAdminBulkGroupTagValueCounts = S),
      (l.countOrgAdminBulkGroupMembers = R),
      (l.haveSameOrgAdminBulkGroupMembers = L),
      (l.getOrgAdminBulkGroupLargestMemberCount = k),
      (l.getOrgAdminBulkGroupLeftOutMemberCount = I));
  },
  226,
);
