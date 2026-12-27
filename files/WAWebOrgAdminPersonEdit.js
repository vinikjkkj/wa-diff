__d(
  "WAWebOrgAdminPersonEdit",
  [
    "fbt",
    "WALogger",
    "WAWebNoop",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminPeople",
    "WAWebOrgAdminPersonName",
    "WAWebOrgAdminRosterUploadMessages",
    "WAWebOrgAdminRosterUploadPlan",
    "WAWebOrgAdminRosterUploadRequest",
    "WAWebOrgAdminViewerRosterEntry",
    "WAWebOrgMemberDisplayName",
    "getErrorSafe",
    "intlNumUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = [
        "lastName",
        "memberTag",
        "name",
        "phoneNumber",
        "secondaryMemberTag",
      ];
    function d(e, t) {
      return (
        o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntries(e, t).length > 0
      );
    }
    function m(e, t) {
      var n = e.memberDirectoryEnabled,
        r = e.memberTagOptions,
        o = e.roster;
      return (
        t === void 0 && (t = []),
        _(
          r,
          [].concat(
            n
              ? []
              : o.map(function (e) {
                  var t = e.memberTag;
                  return t;
                }),
            t,
          ),
        )
      );
    }
    function p(e) {
      return _(
        [],
        e.map(function (e) {
          var t = e.secondaryMemberTag;
          return t;
        }),
      );
    }
    function _(e, t) {
      var n = new Set(
          e.map(o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption),
        ),
        r = new Map();
      for (var a of new Set(t)) {
        var i = o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(
            a != null ? a : "",
          ),
          l = o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(i);
        i !== "" && !n.has(l) && !r.has(l) && r.set(l, i);
      }
      return [].concat(
        e,
        Array.from(r.values()).sort(function (e, t) {
          return e.localeCompare(t);
        }),
      );
    }
    async function f(e, t, n, r, o) {
      var a = n.flatMap(function (t) {
        var n = e.roster.find(function (e) {
          var n = e.id;
          return n === t.id;
        });
        return n == null ? [] : [{ entry: n, openedEntry: t }];
      });
      if (a.length === 0)
        return S(t, e.roster) ? x() : $(t, n, e.memberDirectoryEnabled);
      var i = a.flatMap(function (e) {
        var n = e.entry,
          o = e.openedEntry,
          a = N(t, o, n, r);
        return a == null ? [] : [{ entry: n, update: a }];
      });
      if (i.length === 0) return null;
      try {
        var l = await C(e, i),
          u = v(t, l) ? $(t, n, e.memberDirectoryEnabled) : b(e, l);
        if (u != null) return u;
      } catch (e) {
        return P();
      }
      return (o(s._(/*BTDS*/ ""), i), null);
    }
    async function g(e, t) {
      var n = e.roster.flatMap(function (e) {
          var n = t.find(function (t) {
              var n = t.entry.id;
              return n === e.id;
            }),
            r = n == null ? null : w(n, e);
          return r == null ? [] : [{ entry: e, update: r }];
        }),
        r = n.length === 0 ? null : await y(e, n);
      if (r != null) return { error: r };
      var o = t.flatMap(function (t) {
        var n = t.entry,
          r = t.update,
          o = e.roster.find(function (e) {
            var t = e.id;
            return t === n.id;
          });
        return c
          .filter(function (e) {
            return r[e] != null;
          })
          .map(function (e) {
            var t, a, i;
            return (
              o != null &&
              [
                (t = n[e]) != null ? t : "",
                (a = r[e]) == null ? void 0 : a.normalize("NFC"),
              ].includes((i = o[e]) != null ? i : "")
            );
          });
      });
      return h(o);
    }
    function h(e) {
      return e.some(Boolean)
        ? e.every(Boolean)
          ? "undone"
          : "partly_undone"
        : "changed_since";
    }
    async function y(e, t) {
      return b(e, await C(e, t));
    }
    async function C(e, t) {
      var n = new Set(
        t.map(function (e) {
          var t = e.update;
          return t.memberTag;
        }),
      );
      return await e.upload({
        entries: t.map(function (e) {
          var t = e.entry;
          return o("WAWebOrgAdminRosterUploadPlan").toEntryInput(t);
        }),
        inviteEmails: [],
        memberTagOptions: e.memberTagOptions,
        mode: "append",
        newMemberTagOptions: Array.from(n).flatMap(function (t) {
          return t === "" ? [] : O(e, t);
        }),
        removes: [],
        roster: e.roster,
        updates: t.map(function (e) {
          var t = e.update;
          return t;
        }),
      });
    }
    function b(e, t) {
      return I(
        t,
        r("WAWebNoop"),
        o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
          e.memberDirectoryEnabled,
        ),
      );
    }
    function v(e, t) {
      var n;
      return (
        t.status === "network_changed" &&
        ((n = t.network) == null ? void 0 : n.rosterStatus) === "loaded" &&
        !S(e, t.network.roster)
      );
    }
    function S(e, t) {
      var n = e.emailAddress;
      return (
        o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntries(e, t).length >
          0 ||
        (n != null && k(t, n) != null)
      );
    }
    async function R(t, n, a) {
      var i = o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
        t.memberDirectoryEnabled,
      );
      if (t.roster.length >= i) return D(i);
      try {
        var l = await t.upload({
          entries: [F(n)],
          inviteEmails:
            t.memberDirectoryEnabled &&
            !o("WAWebOrgAdminViewerRosterEntry").isNewOrgAdminViewerPhoneNumber(
              n.phoneNumber,
              t.roster,
            )
              ? [n.emailAddress]
              : [],
          knownMemberTagNames: t.memberTagNames,
          memberTagOptions: t.memberTagOptions,
          mode: "append",
          newMemberTagOptions: O(t, n.memberTag),
          removes: [],
          roster: t.roster,
          updates: [null],
        });
        return I(l, a, i);
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] adding a person failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("org-admin-add-person-failed"),
          s._(/*BTDS*/ "", [
            s._param(
              "person name",
              o("WAWebOrgMemberDisplayName").getOrgMemberFullName(
                n.name,
                n.lastName,
              ),
            ),
          ])
        );
      }
    }
    async function L(e, t, n) {
      var a = e.roster.find(function (e) {
        var n = e.id;
        return n === t;
      });
      if (a == null || !A(a, n)) return "changed_since";
      var i = await e.upload({
          entries: [],
          inviteEmails: [],
          memberTagOptions: e.memberTagOptions,
          mode: "append",
          newMemberTagOptions: [],
          removes: [a],
          roster: e.roster,
          updates: [],
        }),
        l = I(
          i,
          r("WAWebNoop"),
          o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
            e.memberDirectoryEnabled,
          ),
        );
      return l == null ? "undone" : { error: l };
    }
    async function E(e, t) {
      try {
        var n = await e.upload({
          entries: [],
          inviteEmails: [],
          memberTagOptions: e.memberTagOptions,
          mode: "append",
          newMemberTagOptions: t.filter(function (t) {
            return (
              o("WAWebOrgAdminMemberTagOptions").findMemberTagOption(
                e.memberTagOptions,
                t,
              ) == null
            );
          }),
          removes: [],
          roster: e.roster,
          updates: [],
        });
        return I(
          n,
          r("WAWebNoop"),
          o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
            e.memberDirectoryEnabled,
          ),
        );
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[org-admin] adding a custom field failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("org-admin-add-custom-field-failed"),
          P()
        );
      }
    }
    function k(e, t) {
      var n = t.trim().toLowerCase();
      return e.find(function (e) {
        var t;
        return (
          ((t = e.emailAddress) == null ? void 0 : t.trim().toLowerCase()) === n
        );
      });
    }
    function I(e, t, n) {
      e: {
        var r = e;
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "success" &&
          "invitedCount" in r
        ) {
          var o,
            a = r.invitedCount;
          return (t(a, (o = e.addedEntryIDs) == null ? void 0 : o[0]), null);
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "network_changed"
        )
          return x();
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "validation_error" &&
          "errorReason" in r
        ) {
          var i = r.errorReason;
          return T(i, n);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    function T(e, t) {
      return e === "TOO_MANY_ROSTER_ENTRIES"
        ? D(t)
        : o(
            "WAWebOrgAdminRosterUploadMessages",
          ).getRosterReplaceValidationMessage(e, null, null, t);
    }
    function D(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "maximum people",
          r("intlNumUtils").formatNumberWithThousandDelimiters(e, 0),
        ),
      ]);
    }
    function x() {
      return s._(/*BTDS*/ "");
    }
    function $(e, t, n) {
      var r = o("WAWebOrgAdminPersonName").getOrgAdminPersonLabel(
          o("WAWebOrgAdminPersonName").getOrgAdminPersonName(e.member, e),
        ),
        a = o("WAWebOrgAdminPeople").getOrgAdminPersonRemovals(e, t, !n);
      return o("WAWebOrgAdminPeople").keepsOrgAdminMembers(a)
        ? s._(/*BTDS*/ "", [s._param("person name", r)])
        : s._(/*BTDS*/ "", [s._param("person name", r)]);
    }
    function P() {
      return s._(/*BTDS*/ "");
    }
    function N(e, t, n, r) {
      var a = {
        lastName: M(e.lastName, t.lastName, n.lastName, r.lastName),
        memberTag: M(e.memberTag, t.memberTag, n.memberTag, r.memberTag),
        name: M(e.name, t.name, n.name, r.name),
        phoneNumber: M(
          o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
            e.phoneNumber,
          ),
          o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
            t.phoneNumber,
          ),
          o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
            n.phoneNumber,
          ),
          r.phoneNumber,
        ),
        secondaryMemberTag: M(
          e.secondaryMemberTag,
          t.secondaryMemberTag,
          n.secondaryMemberTag,
          r.secondaryMemberTag,
        ),
      };
      return Object.values(a).some(function (e) {
        return e != null;
      })
        ? babelHelpers.extends({}, a, { id: n.id })
        : null;
    }
    function M(e, t, n, r) {
      var o = r != null ? r : "",
        a = n != null ? n : "",
        i = o === "" && a !== (t != null ? t : "");
      return o === (e != null ? e : "") || o === a || i ? null : o;
    }
    function w(e, t) {
      var n = e.entry,
        r = e.update,
        o = function (o) {
          var e, a, i;
          return ((e = t[o]) != null ? e : "") ===
            ((a = r[o]) == null ? void 0 : a.normalize("NFC"))
            ? (i = n[o]) != null
              ? i
              : ""
            : null;
        },
        a = {
          lastName: o("lastName"),
          memberTag: o("memberTag"),
          name: o("name"),
          phoneNumber: o("phoneNumber"),
          secondaryMemberTag: o("secondaryMemberTag"),
        };
      return Object.values(a).some(function (e) {
        return e != null;
      })
        ? babelHelpers.extends({}, a, { id: t.id })
        : null;
    }
    function A(e, t) {
      var n = e.memberLID != null || e.status === "JOINED";
      return (
        (!n || o("WAWebOrgAdminPersonName").isOrgAdminViewer(e.memberLID)) &&
        c.every(function (n) {
          var r, o;
          return (
            ((r = e[n]) != null ? r : "") ===
            ((o = t[n]) != null ? o : "").normalize("NFC")
          );
        })
      );
    }
    function F(e) {
      var t = e.emailAddress,
        n = e.lastName,
        r = e.memberTag,
        o = e.name,
        a = e.phoneNumber,
        i = e.secondaryMemberTag,
        l = {
          emailAddress: t,
          lastName: n === "" ? null : n,
          memberTag: r,
          name: o,
          phoneNumber: a,
        };
      return i == null
        ? l
        : babelHelpers.extends({}, l, { secondaryMemberTag: i });
    }
    function O(e, t) {
      var n = e.memberDirectoryEnabled,
        r = e.memberTagOptions;
      return n && t != null && !r.includes(t) ? [t] : [];
    }
    ((l.canEditOrgAdminPerson = d),
      (l.getOrgAdminPersonEditMemberTags = m),
      (l.getOrgAdminPersonEditSecondaryMemberTags = p),
      (l.saveOrgAdminPerson = f),
      (l.undoOrgAdminPersonEdit = g),
      (l.getOrgAdminUndoResult = h),
      (l.addOrgAdminPerson = R),
      (l.undoOrgAdminAddPerson = L),
      (l.addOrgAdminMemberTagOptions = E),
      (l.findOrgAdminRosterEntryByEmail = k),
      (l.getNewMemberTagOptions = O));
  },
  226,
);
