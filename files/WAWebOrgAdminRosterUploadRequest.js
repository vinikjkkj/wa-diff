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
      u = {
        joined: [],
        nobodyMatched: !1,
        removed: [],
        withoutEmail: [],
        inLeftOutRow: [],
      },
      c = {},
      d = { people: new Set(), rows: new Set() };
    function m(e) {
      var t = e.holds,
        n = e.memberDirectoryEnabled,
        r = e.memberTagNames,
        a = r === void 0 ? c : r,
        i = e.memberTagOptions,
        l = e.mode,
        s = e.plan,
        d = e.roster,
        m = e.rosterStatus,
        _ = l === "replace",
        g = _
          ? o(
              "WAWebOrgAdminRosterUploadPlan",
            ).getOrgAdminRosterUploadPeopleNotInFile(s, d)
          : u,
        C = s.added.filter(function (e) {
          var n = e.rowNumber;
          return !t.rows.has(n);
        }),
        v = s.updated.filter(function (e) {
          var n = e.rowNumber;
          return !t.rows.has(n);
        }),
        S = g.removed.filter(function (e) {
          var n = e.id;
          return !t.people.has(n);
        }),
        R = [].concat(C, v),
        L = R.length + S.length > 0,
        E = L ? l : "append",
        k = d.length - S.length + C.length,
        I = p(n),
        T = new Set(i),
        D = Array.from(
          new Set(
            R.filter(function (e) {
              var t = e.changes,
                n = e.match;
              return n == null || t.includes("member_tag");
            }).flatMap(function (e) {
              var t = e.entry.memberTag;
              return t == null || T.has(t) ? [] : [t];
            }),
          ),
        ),
        x = n && D.length > 0;
      return {
        blocker: b({
          entryCount: k,
          maxEntryCount: I,
          memberTagCount: i.length + D.length,
          rosterStatus: m,
          savesMemberTags: x,
        }),
        counts: {
          added: C.length,
          notImported:
            s.incomplete.length + s.unnamed.length + s.repeated.length,
          removed: S.length,
          updated: v.length,
        },
        maxRosterEntries: I,
        memberTagNames: a,
        newMemberTags: D,
        notInFile: g,
        request: {
          entries: R.map(function (e) {
            var t = e.entry;
            return t;
          }),
          inviteEmails: n ? f(C, v, S, d) : [],
          memberTagNames: Object.keys(a).length === 0 ? void 0 : a,
          memberTagOptions: i,
          memberTagOptionsInUse: y(
            E,
            n,
            babelHelpers.extends({}, s, { added: C, updated: v }),
            d,
            S,
          ),
          mode: E,
          newMemberTagOptions: x ? D : [],
          removes: S,
          roster: d,
          updates: R.map(h),
        },
        rosterCount: k,
        rowNumbers: R.map(function (e) {
          var t = e.rowNumber;
          return t;
        }),
      };
    }
    function p(t) {
      return t ? e : s;
    }
    function _(e, t) {
      return (function (t) {
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "person" &&
          "id" in t
        ) {
          var n = t.id;
          return babelHelpers.extends({}, e, { people: C(e.people, n) });
        }
        if (
          ((typeof t == "object" && t !== null) || typeof t == "function") &&
          t.kind === "row" &&
          "rowNumber" in t
        ) {
          var r = t.rowNumber;
          return babelHelpers.extends({}, e, { rows: C(e.rows, r) });
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(t);
    }
    function f(e, t, n, r) {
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
          t.map(g),
        );
      return o("WAWebOrgAdminViewerRosterEntry")
        .linkOrgAdminViewerRosterEntry([].concat(i, e.map(g)))
        .slice(i.length)
        .flatMap(function (e) {
          var t = e.emailAddress,
            n = e.memberLID;
          return t == null || n != null ? [] : [t];
        });
    }
    function g(e) {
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
    function h(e) {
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
    function y(e, t, n, r, a) {
      if (!(e !== "replace" || t))
        return Array.from(
          new Set(
            o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOptions(
              o("WAWebOrgAdminRosterUploadPlan")
                .getOrgAdminRosterUploadReplacement(n, r, a)
                .flatMap(function (e) {
                  var t = e.entry.memberTag;
                  return t == null ? [] : [t];
                }),
            ),
          ),
        );
    }
    function C(e, t) {
      var n = new Set(e);
      return (n.delete(t) || n.add(t), n);
    }
    function b(e) {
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
      (l.NO_ORG_ADMIN_ROSTER_UPLOAD_HOLDS = d),
      (l.getOrgAdminRosterUploadDraft = m),
      (l.getMaxOrgAdminRosterEntries = p),
      (l.toggleOrgAdminRosterUploadHold = _));
  },
  98,
);
