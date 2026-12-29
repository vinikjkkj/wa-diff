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
      m = [],
      p = [],
      _ = o(
        "WAWebOrgAdminBulkGroupNaming",
      ).getDefaultOrgAdminBulkGroupNameTemplate("");
    function f(t) {
      var n = t.candidates,
        r = t.edits,
        a = r === void 0 ? c : r,
        i = t.existingGroups,
        l = i === void 0 ? m : i,
        s = t.maxGroupNameLength,
        d = t.maxGroupsPerRun,
        f = d === void 0 ? 1 / 0 : d,
        y = t.maxMembersPerGroup,
        C = t.notAddedNames,
        b = C === void 0 ? p : C,
        R = t.selection,
        E = t.template,
        k = new Map(),
        I = 0,
        T = 0,
        D = R.scope == null ? [] : [R.scope],
        x = v(R) ? S(n, R.scope) : [],
        N = new Map(
          R.tags.map(function (e) {
            return [
              e,
              new Map(
                L(x, e).map(function (e) {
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
      x.forEach(function (t) {
        if (!o("WAWebOrgAdminGroupCandidate").canAddOrgAdminGroupCandidate(t)) {
          T += 1;
          return;
        }
        var n = P(t, R.tags, N),
          r = n == null ? null : [].concat(D, n),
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
          i = k.get(a);
        if (i == null) {
          k.set(a, { membersByKey: new Map([[t.key, t]]), tagValues: r });
          return;
        }
        (i.membersByKey.has(t.key) && (I += 1), i.membersByKey.set(t.key, t));
      });
      var w = new Map(
          l.map(function (e) {
            var t = e.subject;
            return [h(t), t];
          }),
        ),
        A = function (t) {
          return w.get(h(t));
        },
        F = new Set(b.map(h)),
        O = function (t) {
          return F.has(h(t));
        },
        B = Array.from(k.entries())
          .map(function (e) {
            var t,
              n = e[0],
              r = e[1],
              i = r.membersByKey,
              l = r.tagValues,
              u = Array.from(i.values()),
              c =
                l == null
                  ? $(E)
                  : o(
                      "WAWebOrgAdminBulkGroupNaming",
                    ).formatOrgAdminBulkGroupName(E, l),
              d =
                l == null
                  ? null
                  : A(
                      o(
                        "WAWebOrgAdminBulkGroupNaming",
                      ).formatOrgAdminBulkGroupName(_, l),
                    ),
              m = ((t = a.names.get(n)) != null ? t : "").trim(),
              p = m === "" ? c : m,
              f = [];
            return (
              p.length > s && f.push("name_too_long"),
              u.length > y && f.push("too_many_members"),
              {
                autoName: c,
                existingValueName: d,
                included: d == null && A(c) == null && !O(c),
                key: n,
                members: u,
                name: p,
                nameExists: A(p) != null,
                nameIsNotAdded: O(p),
                tagValues: l != null ? l : D,
                validationErrors: f,
              }
            );
          })
          .sort(M),
        W = o("WAWebOrgAdminTableSort").sortOrgAdminTableRows(
          B,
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
        q = W.filter(function (e) {
          return e.included;
        }),
        U = new Set(
          q.slice(0, f).map(function (e) {
            var t = e.key;
            return t;
          }),
        ),
        V = function (t, n) {
          var e,
            r = (e = a.groupsWhenTickedByKey) == null ? void 0 : e.get(t);
          return (
            n != null &&
            r != null &&
            !r.some(function (e) {
              var t = e.subject;
              return h(t) === h(n);
            })
          );
        },
        H = g(
          W.map(function (e) {
            var t;
            return babelHelpers.extends({}, e, {
              included:
                ((t = a.includedByKey.get(e.key)) != null ? t : U.has(e.key)) &&
                !V(e.key, A(e.name)) &&
                !V(e.key, e.existingValueName),
            });
          }),
        ),
        G = H.filter(function (e) {
          return e.included;
        });
      return {
        collapsedMemberCount: I,
        excludedMemberCount: T,
        exceedsGroupsPerRun: q.slice(f).some(function (t) {
          var n = t.key;
          return n !== e;
        }),
        groups: H,
        includedGroups: G,
      };
    }
    function g(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = e.included,
            o = e.name,
            a = h(o);
          t.set(a, ((n = t.get(a)) != null ? n : 0) + (r ? 1 : 0));
        }),
        e.map(function (e) {
          var n;
          return babelHelpers.extends({}, e, {
            nameIsShared:
              e.included && ((n = t.get(h(e.name))) != null ? n : 0) > 1,
          });
        })
      );
    }
    function h(e) {
      return o("WAWebOrgAdminBulkGroupNaming")
        .getOrgAdminBulkGroupMemberTagKey(e)
        .replace(d, function (e) {
          return e.toUpperCase();
        })
        .normalize();
    }
    function y() {
      return s._(/*BTDS*/ "").toString();
    }
    function C(e) {
      var t = e.scope,
        n = e.tags;
      return t == null ? n : [t.tag].concat(n);
    }
    function b(e) {
      var t = e.scope,
        n = e.tags;
      return t == null && n.length === 1 ? ["value"] : n;
    }
    function v(e) {
      return e.scope != null || e.tags.length > 0;
    }
    function S(e, t) {
      if (t == null) return e;
      var n = o(
        "WAWebOrgAdminBulkGroupNaming",
      ).getOrgAdminBulkGroupMemberTagKey(t.value);
      return e.filter(function (e) {
        var r = R(e, t.tag);
        return (
          r != null &&
          o("WAWebOrgAdminBulkGroupNaming").getOrgAdminBulkGroupMemberTagKey(
            r,
          ) === n
        );
      });
    }
    function R(e, t) {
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
    function L(e, t) {
      var n = new Map();
      return (
        e.forEach(function (e) {
          var r,
            a = R(e, t);
          if (a != null) {
            var i = o(
                "WAWebOrgAdminBulkGroupNaming",
              ).getOrgAdminBulkGroupMemberTagKey(a),
              l = n.get(i);
            n.set(i, {
              count: ((r = l == null ? void 0 : l.count) != null ? r : 0) + 1,
              value: l == null ? a : N(l.value, a),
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
    function E(e) {
      return e.reduce(function (e, t) {
        return e + t.members.length;
      }, 0);
    }
    function k(e, t) {
      if (e === t) return !0;
      var n = new Set(
        e.flatMap(function (e) {
          var t = e.key,
            n = e.members;
          return n.map(function (e) {
            return I(t, e);
          });
        }),
      );
      return (
        t.every(function (e) {
          var t = e.key,
            r = e.members;
          return r.every(function (e) {
            return (
              n.delete(I(t, e)) ||
              T(e).some(function (e) {
                return n.delete(I(t, e));
              })
            );
          });
        }) && n.size === 0
      );
    }
    function I(e, t) {
      return [
        e,
        t.key,
        o("WAWebOrgAdminGroupCandidate").getOrgAdminGroupCandidateLID(t),
      ].join(u);
    }
    function T(e) {
      return o("WAWebOrgAdminGroupCandidate")
        .getOrgAdminGroupCandidateRosterEntries(e)
        .map(function (e) {
          return o("WAWebOrgAdminGroupCandidate").rosterEntryToGroupCandidate(
            babelHelpers.extends({}, e, { memberLID: null }),
          );
        });
    }
    function D(e) {
      return e.reduce(function (e, t) {
        return Math.max(e, t.members.length);
      }, 0);
    }
    function x(e) {
      return (
        e.excludedMemberCount +
        E(
          e.groups.filter(function (e) {
            return !e.included;
          }),
        )
      );
    }
    function $(e) {
      var t = y();
      return e.organizationName !== "" &&
        e.pattern.includes(
          o("WAWebOrgAdminBulkGroupNaming")
            .ORG_ADMIN_BULK_GROUP_ORGANIZATION_TOKEN,
        )
        ? t + " \xB7 " + e.organizationName
        : t;
    }
    function P(e, t, n) {
      var r = [];
      for (var a of t) {
        var i,
          l,
          s = R(e, a);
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
    function N(e, t) {
      return e < t ? e : t;
    }
    function M(t, n) {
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
      (l.buildOrgAdminBulkGroupPlan = f),
      (l.getOrgAdminBulkGroupUnassignedName = y),
      (l.getOrgAdminBulkGroupSelectionTags = C),
      (l.getOrgAdminBulkGroupRequiredNameTokens = b),
      (l.isOrgAdminBulkGroupSelectionReady = v),
      (l.filterOrgAdminBulkGroupCandidatesToScope = S),
      (l.getOrgAdminBulkGroupCandidateTag = R),
      (l.getOrgAdminBulkGroupTagValueCounts = L),
      (l.countOrgAdminBulkGroupMembers = E),
      (l.haveSameOrgAdminBulkGroupMembers = k),
      (l.getOrgAdminBulkGroupLargestMemberCount = D),
      (l.getOrgAdminBulkGroupLeftOutMemberCount = x));
  },
  226,
);
