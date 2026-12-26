__d(
  "WAWebOrgAdminPersonEdit",
  [
    "fbt",
    "WALogger",
    "WAWebNoop",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminPeople",
    "WAWebOrgAdminRosterUploadMessages",
    "WAWebOrgAdminRosterUploadPlan",
    "WAWebOrgAdminRosterUploadRequest",
    "WAWebOrgAdminViewerRosterEntry",
    "WAWebOrgMemberDisplayName",
    "getErrorSafe",
    "intlNumUtils",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u;
    function c(e, t) {
      return (
        o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntries(e, t).length > 0
      );
    }
    function d(e, t) {
      var n = e.memberDirectoryEnabled,
        r = e.memberTagOptions,
        o = e.roster;
      return (
        t === void 0 && (t = []),
        p(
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
    function m(e) {
      return p(
        [],
        e.map(function (e) {
          var t = e.secondaryMemberTag;
          return t;
        }),
      );
    }
    function p(e, t) {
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
    async function _(e, t, n, r, o) {
      var a = n.flatMap(function (t) {
        var n = e.roster.find(function (e) {
          var n = e.id;
          return n === t.id;
        });
        return n == null ? [] : [{ entry: n, openedEntry: t }];
      });
      if (a.length === 0) return R();
      var i = a.flatMap(function (e) {
        var n = e.entry,
          o = e.openedEntry,
          a = E(t, o, n, r);
        return a == null ? [] : [{ entry: n, update: a }];
      });
      if (i.length === 0) return null;
      try {
        var l = await g(e, i);
        if (l != null) return l;
      } catch (e) {
        return L();
      }
      return (o(s._(/*BTDS*/ ""), i), null);
    }
    async function f(e, t) {
      var n = e.roster.flatMap(function (e) {
        var n = t.find(function (t) {
            var n = t.entry.id;
            return n === e.id;
          }),
          r = n == null ? null : I(n, e);
        return r == null ? [] : [{ entry: e, update: r }];
      });
      if (n.length === 0) return "nothing_to_undo";
      var r = await g(e, n);
      return r == null ? "undone" : { error: r };
    }
    async function g(e, t) {
      var n = new Set(
          t.map(function (e) {
            var t = e.update;
            return t.memberTag;
          }),
        ),
        a = await e.upload({
          entries: t.map(function (e) {
            var t = e.entry;
            return o("WAWebOrgAdminRosterUploadPlan").toEntryInput(t);
          }),
          inviteEmails: [],
          memberTagOptions: e.memberTagOptions,
          mode: "append",
          newMemberTagOptions: Array.from(n).flatMap(function (t) {
            return t === "" ? [] : D(e, t);
          }),
          removes: [],
          roster: e.roster,
          updates: t.map(function (e) {
            var t = e.update;
            return t;
          }),
        });
      return b(
        a,
        r("WAWebNoop"),
        o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
          e.memberDirectoryEnabled,
        ),
      );
    }
    async function h(t, n, a) {
      var i = o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
        t.memberDirectoryEnabled,
      );
      if (t.roster.length >= i) return S(i);
      try {
        var l = await t.upload({
          entries: [T(n)],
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
          newMemberTagOptions: D(t, n.memberTag),
          removes: [],
          roster: t.roster,
          updates: [null],
        });
        return b(l, a, i);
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
    async function y(e, t) {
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
        return b(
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
          L()
        );
      }
    }
    function C(e, t) {
      var n = t.trim().toLowerCase();
      return e.find(function (e) {
        var t;
        return (
          ((t = e.emailAddress) == null ? void 0 : t.trim().toLowerCase()) === n
        );
      });
    }
    function b(e, t, n) {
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
          return R();
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "validation_error" &&
          "errorReason" in r
        ) {
          var i = r.errorReason;
          return v(i, n);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    function v(e, t) {
      return e === "TOO_MANY_ROSTER_ENTRIES"
        ? S(t)
        : o(
            "WAWebOrgAdminRosterUploadMessages",
          ).getRosterReplaceValidationMessage(e, null, null, t);
    }
    function S(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "maximum people",
          r("intlNumUtils").formatNumberWithThousandDelimiters(e, 0),
        ),
      ]);
    }
    function R() {
      return s._(/*BTDS*/ "");
    }
    function L() {
      return s._(/*BTDS*/ "");
    }
    function E(e, t, n, r) {
      var a = {
        lastName: k(e.lastName, t.lastName, n.lastName, r.lastName),
        memberTag: k(e.memberTag, t.memberTag, n.memberTag, r.memberTag),
        name: k(e.name, t.name, n.name, r.name),
        phoneNumber: k(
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
        secondaryMemberTag: k(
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
    function k(e, t, n, r) {
      var o = r != null ? r : "",
        a = n != null ? n : "",
        i = o === "" && a !== (t != null ? t : "");
      return o === (e != null ? e : "") || o === a || i ? null : o;
    }
    function I(e, t) {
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
    function T(e) {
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
    function D(e, t) {
      var n = e.memberDirectoryEnabled,
        r = e.memberTagOptions;
      return n && t != null && !r.includes(t) ? [t] : [];
    }
    ((l.canEditOrgAdminPerson = c),
      (l.getOrgAdminPersonEditMemberTags = d),
      (l.getOrgAdminPersonEditSecondaryMemberTags = m),
      (l.saveOrgAdminPerson = _),
      (l.undoOrgAdminPersonEdit = f),
      (l.addOrgAdminPerson = h),
      (l.addOrgAdminMemberTagOptions = y),
      (l.findOrgAdminRosterEntryByEmail = C),
      (l.getNewMemberTagOptions = D));
  },
  226,
);
