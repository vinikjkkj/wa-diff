__d(
  "WAWebParticipantPickerContactUtils",
  [
    "WAWebContactCollection",
    "WAWebContactCollectionUtils",
    "WAWebContactComparator",
    "WAWebContactGetters",
    "WAWebGroupMetadataCollection",
    "WAWebL10NAccentFold",
    "WAWebLidMigrationUtils",
    "WAWebOutContactModel",
    "WAWebPhoneNumberSearch",
    "WAWebReachoutTimelockUtils",
    "WAWebUserUtils",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.excludedContactIds,
        n = e.frequentlyContacted,
        a = e.members,
        i = e.participantIds,
        l = e.retainSelected,
        s = e.searchText,
        u = e.selectedSubgroup,
        d = e.showCommunityDirectory,
        m = e.showSubgroupFilter,
        p = L(i),
        _ = L(Array.from(t != null ? t : [])),
        f = l ? [] : p;
      if (u != null && m) {
        var g = r("WAWebGroupMetadataCollection").assertGet(u),
          h = g.participants
            .map(function (e) {
              return e.contact;
            })
            .filter(function (e) {
              return !o("WAWebContactGetters").getIsMe(e);
            });
        return {
          contacts: c(S(h, [].concat(f, _), l), s),
          communityDirectory: [],
        };
      }
      var y =
          d && a != null
            ? a
                .filter(function (e) {
                  var t = e.id;
                  return !o("WAWebUserUtils").isMeAccount(t) && !t.isLid();
                })
                .slice()
                .sort(o("WAWebContactComparator").ContactComparator)
            : [],
        C = o("WAWebContactCollectionUtils").getFilteredContacts(
          o("WAWebContactCollection").ContactCollection,
          {},
        ),
        b = S(C, y, l),
        v = S(b, [].concat(f, n, _), l);
      return {
        contacts: c(v, s),
        communityDirectory: c(
          S(l ? [].concat(y, C) : y, [].concat(R(_, p, l), b), l),
          s,
        ),
      };
    }
    function s(e) {
      var t,
        n = e.excludedContactIds,
        r = e.parentGroupId,
        o = e.participantIds,
        a = e.retainSelected,
        i = e.searchText,
        l = e.sourceGroupMemberIds,
        s = e.suggestedContactIds;
      return s == null ||
        i !== "" ||
        r != null ||
        ((t = l == null ? void 0 : l.length) != null ? t : 0) > 0
        ? []
        : S(L(s), R(L(Array.from(n != null ? n : [])), L(o), a), a);
    }
    function u(e, t, n, r) {
      var o = L(e),
        a = r ? S(o, L(Array.from(t != null ? t : [])), !0) : o;
      return c(a, n);
    }
    function c(e, t) {
      if (t === "") return Array.from(e);
      var n = o("WAWebL10NAccentFold").accentFold(t),
        r = o("WAWebPhoneNumberSearch").numberSearch(n);
      return e.filter(function (e) {
        return e.searchMatchExact(n, r) != null;
      });
    }
    function d(e) {
      var t = e.isRegularUser()
        ? o("WAWebLidMigrationUtils").toUserLid(e)
        : null;
      return (t != null ? t : e).toString();
    }
    function m(e, t) {
      var n = d(t);
      return e.find(function (e) {
        return d(e) === n;
      });
    }
    function p(e, t, n) {
      if (!n)
        return e.filter(function (e) {
          return !e.equals(t);
        });
      var r = d(t);
      return e.filter(function (e) {
        return d(e) !== r;
      });
    }
    function _(e) {
      return (
        !o("WAWebReachoutTimelockUtils").isUserReachoutTimelockedAndVisible() ||
        e.canSendMsgWhileTimelocked
      );
    }
    function f(e, t, n, r) {
      return !n || (!(r != null ? r : m(e, t.id) != null) && _(t));
    }
    function g(e, t) {
      var n = new Set(t.map(d)),
        r = v(e);
      return Array.from(r.values()).filter(function (e) {
        return !n.has(d(e.id)) && !e.isContactBlocked && _(e);
      });
    }
    function h(e, t, n) {
      return n
        ? m(e, t)
        : e.find(function (e) {
            return e.equals(t);
          });
    }
    function y(e, t, n) {
      var r = n ? new Set(e.map(d)).size : e.length;
      return r + t;
    }
    function C(e, t, n, r, o) {
      return o && m(t, e) != null ? "duplicate" : n >= r ? "limit" : "add";
    }
    function b(e) {
      var t = e.allowOutContacts,
        n = e.contacts,
        o = e.currentCount,
        a = e.outContacts,
        i = e.participantIds,
        l = e.retainSelected,
        s = e.selectedOutContactIds,
        u = e.selectionSizeLimit,
        c = n.flatMap(function (e) {
          return e instanceof r("WAWebOutContactModel") ? [] : [e];
        }),
        d = l
          ? g(c, i)
          : c.filter(function (e) {
              return !e.isContactBlocked;
            }),
        m = new Set(s);
      return (
        (!l || t) &&
          a.forEach(function (e) {
            return m.add(e.id);
          }),
        {
          contacts: d,
          outContactIds: m,
          overLimit: o + d.length + m.size - s.size > u,
          hasBlockedContacts: l
            ? c.some(function (e) {
                return e.isContactBlocked;
              })
            : d.length !== c.length,
        }
      );
    }
    function v(e) {
      var t = new Map();
      for (var n of e) {
        var r = d(n.id),
          o = t.get(r);
        (o == null || (n.isContactBlocked && !o.isContactBlocked)) &&
          t.set(r, n);
      }
      return t;
    }
    function S(e, t, n) {
      if (!n) return Array.from(new Set(e).difference(new Set(t)));
      var a = new Set(
          t.map(function (e) {
            return d(e.id);
          }),
        ),
        i = new Set(
          e.map(function (e) {
            return d(e.id);
          }),
        ),
        l = v(
          [].concat(
            e,
            o("WAWebContactCollection").ContactCollection.getModelsArray(),
          ),
        );
      return Array.from(i)
        .filter(function (e) {
          return !a.has(e);
        })
        .map(function (e) {
          return r("nullthrows")(l.get(e));
        });
    }
    function R(e, t, n) {
      return n ? e : t;
    }
    function L(e) {
      return e.flatMap(function (e) {
        var t;
        return (t = o("WAWebContactCollection").ContactCollection.get(e)) !=
          null
          ? t
          : [];
      });
    }
    ((l.getParticipantPickerContacts = e),
      (l.getParticipantPickerSuggestions = s),
      (l.getParticipantPickerSourceContacts = u),
      (l.getParticipantPickerContactKey = d),
      (l.findSelectedParticipantPickerContact = m),
      (l.getParticipantsWithoutContact = p),
      (l.isUnpickedParticipantPickerContact = f),
      (l.getNewParticipantPickerContacts = g),
      (l.getParticipantPickerSelectedContact = h),
      (l.getParticipantPickerSelectedCount = y),
      (l.getParticipantPickerContactAddition = C),
      (l.getParticipantPickerBulkSelection = b));
  },
  98,
);
