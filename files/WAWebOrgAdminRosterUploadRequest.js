__d(
  "WAWebOrgAdminRosterUploadRequest",
  [
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminRosterUploadPlan",
    "WAWebOrgAdminViewerRosterEntry",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 5e3,
      s = 1e5,
      u = 500,
      c = {
        joined: [],
        nobodyMatched: !1,
        removed: [],
        withoutEmail: [],
        inLeftOutRow: [],
      },
      d = {},
      m = { people: new Set(), rows: new Set() };
    function p(e) {
      var t = e.entries,
        n = e.removes;
      return t.length + n.length > u;
    }
    function _(e) {
      var t = e.holds,
        n = e.knownMemberTagNames,
        r = e.memberDirectoryEnabled,
        a = e.memberTagNames,
        i = a === void 0 ? d : a,
        l = e.memberTagOptions,
        s = e.mode,
        u = e.plan,
        m = e.roster,
        p = e.rosterStatus,
        _ = s === "replace",
        g = _
          ? o(
              "WAWebOrgAdminRosterUploadPlan",
            ).getOrgAdminRosterUploadPeopleNotInFile(u, m)
          : c,
        y = u.added.filter(function (e) {
          var n = e.rowNumber;
          return !t.rows.has(n);
        }),
        v = u.updated.filter(function (e) {
          var n = e.rowNumber;
          return !t.rows.has(n);
        }),
        R = g.removed.filter(function (e) {
          var n = e.id;
          return !t.people.has(n);
        }),
        L = [].concat(y, v),
        E = L.length + R.length > 0,
        k = E ? s : "append",
        I = m.length - R.length + y.length,
        T = f(r),
        D = new Set(l),
        x = Array.from(
          new Set(
            L.filter(function (e) {
              var t = e.changes,
                n = e.match;
              return n == null || t.includes("member_tag");
            }).flatMap(function (e) {
              var t = e.entry.memberTag;
              return t == null || D.has(t) ? [] : [t];
            }),
          ),
        ),
        $ = r && x.length > 0;
      return {
        blocker: S({
          entryCount: I,
          maxEntryCount: T,
          memberTagCount: l.length + x.length,
          rosterStatus: p,
          savesMemberTags: $,
        }),
        counts: {
          added: y.length,
          notImported:
            u.incomplete.length + u.unnamed.length + u.repeated.length,
          removed: R.length,
          skippedPhones: [].concat(L, u.unchanged).filter(function (e) {
            var t = e.isPhoneSkipped;
            return t;
          }).length,
          updated: v.length,
        },
        maxRosterEntries: T,
        memberTagNames: i,
        newMemberTags: x,
        notInFile: g,
        notInFileCount:
          _ || p !== "loaded"
            ? 0
            : o(
                "WAWebOrgAdminRosterUploadPlan",
              ).getOrgAdminRosterUploadNotInFileCount(u, m),
        request: {
          entries: L.map(function (e) {
            var t = e.entry;
            return t;
          }),
          inviteEmails: r ? h(y, v, R, m) : [],
          isCompleteList: _,
          knownMemberTagNames: n,
          memberTagNames: Object.keys(i).length === 0 ? void 0 : i,
          memberTagOptions: l,
          memberTagOptionsInUse: b(
            k,
            r,
            babelHelpers.extends({}, u, { added: y, updated: v }),
            m,
            R,
          ),
          mode: k,
          newMemberTagOptions: $ ? x : [],
          removes: R,
          roster: m,
          unchanged: u.unchanged.flatMap(function (e) {
            var t = e.match;
            return t != null ? t : [];
          }),
          updates: L.map(C),
        },
        rosterCount: I,
        rowNumbers: L.map(function (e) {
          var t = e.rowNumber;
          return t;
        }),
      };
    }
    function f(t) {
      return t ? e : s;
    }
    function g(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "person" &&
          "id" in t
        ) {
          var n = t.id;
          return babelHelpers.extends({}, e, { people: v(e.people, n) });
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "row" &&
          "rowNumber" in t
        ) {
          var r = t.rowNumber;
          return babelHelpers.extends({}, e, { rows: v(e.rows, r) });
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function h(e, t, n, r) {
      var a = new Set(
          [].concat(
            n.map(function (e) {
              var t = e.id;
              return t;
            }),
            t.map(function (e) {
              var t = e.match;
              return t == null ? void 0 : t.id;
            }),
          ),
        ),
        i = [].concat(
          r.filter(function (e) {
            var t = e.id;
            return !a.has(t);
          }),
          t.map(y),
        );
      return o("WAWebOrgAdminViewerRosterEntry")
        .linkOrgAdminViewerRosterEntry([].concat(i, e.map(y)))
        .slice(i.length)
        .flatMap(function (e) {
          var t = e.emailAddress,
            n = e.memberLID;
          return t == null || n != null ? [] : [t];
        });
    }
    function y(e) {
      var t,
        n = e.changes,
        r = e.entry,
        o = e.match,
        a = e.rowNumber;
      return {
        emailAddress: r.emailAddress,
        id: (t = o == null ? void 0 : o.id) != null ? t : "row-" + a,
        memberLID:
          n.includes("phone") && (o == null ? void 0 : o.status) !== "JOINED"
            ? null
            : o == null
              ? void 0
              : o.memberLID,
        memberTag: r.memberTag,
        name: r.name,
        phoneNumber: r.phoneNumber,
      };
    }
    function C(e) {
      var t,
        n,
        r,
        o = e.changes,
        a = e.entry,
        i = e.match;
      return i == null
        ? null
        : {
            id: i.id,
            lastName: o.includes("last_name")
              ? (t = a.lastName) != null
                ? t
                : ""
              : null,
            memberTag: o.includes("member_tag")
              ? (n = a.memberTag) != null
                ? n
                : ""
              : null,
            name: o.includes("name") ? a.name : null,
            phoneNumber: o.includes("phone") ? a.phoneNumber : null,
            secondaryMemberTag: o.includes("secondary_member_tag")
              ? (r = a.secondaryMemberTag) != null
                ? r
                : ""
              : null,
          };
    }
    function b(e, t, n, r, a) {
      if (!(e !== "replace" || t)) {
        var i = new Map(
            [].concat(n.updated, n.unchanged).map(function (e) {
              var t = e.entry,
                n = e.match;
              return [n == null ? void 0 : n.id, t];
            }),
          ),
          l = new Set(a),
          s = r
            .filter(function (e) {
              return !l.has(e);
            })
            .map(function (e) {
              var t;
              return ((t = i.get(e.id)) != null ? t : e).memberTag;
            });
        return Array.from(
          new Set(
            o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOptions(
              []
                .concat(
                  s,
                  n.added.map(function (e) {
                    var t = e.entry;
                    return t.memberTag;
                  }),
                )
                .filter(function (e) {
                  return e != null;
                }),
            ),
          ),
        );
      }
    }
    function v(e, t) {
      var n = new Set(e);
      return (n.delete(t) || n.add(t), n);
    }
    function S(e) {
      var t = e.entryCount,
        n = e.maxEntryCount,
        r = e.memberTagCount,
        a = e.rosterStatus,
        i = e.savesMemberTags;
      return a !== "loaded"
        ? a === "truncated"
          ? "roster_truncated"
          : "roster_unavailable"
        : t > n
          ? "too_many_people"
          : i && r > o("WAWebOrgAdminMemberTagOptions").MAX_MEMBER_TAG_OPTIONS
            ? "too_many_member_tags"
            : null;
    }
    ((l.MAX_ORG_ADMIN_ROSTER_REPLACE_ENTRIES = e),
      (l.MAX_HIDDEN_ORG_ADMIN_ROSTER_ENTRIES = s),
      (l.CHANGES_PER_REQUEST = u),
      (l.NO_ORG_ADMIN_ROSTER_UPLOAD_HOLDS = m),
      (l.isUploadedInBatches = p),
      (l.getOrgAdminRosterUploadDraft = _),
      (l.getMaxOrgAdminRosterEntries = f),
      (l.toggleOrgAdminRosterUploadHold = g));
  },
  98,
);
