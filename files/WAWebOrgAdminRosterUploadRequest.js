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
        n = e.memberDirectoryEnabled,
        r = e.memberTagNames,
        a = r === void 0 ? d : r,
        i = e.memberTagOptions,
        l = e.mode,
        s = e.plan,
        u = e.roster,
        m = e.rosterStatus,
        p = l === "replace",
        _ = p
          ? o(
              "WAWebOrgAdminRosterUploadPlan",
            ).getOrgAdminRosterUploadPeopleNotInFile(s, u)
          : c,
        g = s.added.filter(function (e) {
          var n = e.rowNumber;
          return !t.rows.has(n);
        }),
        y = s.updated.filter(function (e) {
          var n = e.rowNumber;
          return !t.rows.has(n);
        }),
        v = _.removed.filter(function (e) {
          var n = e.id;
          return !t.people.has(n);
        }),
        R = [].concat(g, y),
        L = R.length + v.length > 0,
        E = L ? l : "append",
        k = u.length - v.length + g.length,
        I = f(n),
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
        blocker: S({
          entryCount: k,
          maxEntryCount: I,
          memberTagCount: i.length + D.length,
          rosterStatus: m,
          savesMemberTags: x,
        }),
        counts: {
          added: g.length,
          notImported:
            s.incomplete.length + s.unnamed.length + s.repeated.length,
          removed: v.length,
          skippedPhones: [].concat(R, s.unchanged).filter(function (e) {
            var t = e.isPhoneSkipped;
            return t;
          }).length,
          updated: y.length,
        },
        maxRosterEntries: I,
        memberTagNames: a,
        newMemberTags: D,
        notInFile: _,
        request: {
          entries: R.map(function (e) {
            var t = e.entry;
            return t;
          }),
          inviteEmails: n ? h(g, y, v, u) : [],
          memberTagNames: Object.keys(a).length === 0 ? void 0 : a,
          memberTagOptions: i,
          memberTagOptionsInUse: b(
            E,
            n,
            babelHelpers.extends({}, s, { added: g, updated: y }),
            u,
            v,
          ),
          mode: E,
          newMemberTagOptions: x ? D : [],
          removes: v,
          roster: u,
          updates: R.map(C),
        },
        rosterCount: k,
        rowNumbers: R.map(function (e) {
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
