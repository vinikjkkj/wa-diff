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
      return p(
        e,
        t.map(function (e) {
          var t = e.memberTag;
          return t;
        }),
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
      for (var a of t)
        if (a != null) {
          var i = o(
            "WAWebOrgAdminMemberTagOptions",
          ).getCanonicalMemberTagOption(a);
          !n.has(i) &&
            !r.has(i) &&
            r.set(
              i,
              o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(a),
            );
        }
      return [].concat(
        e,
        Array.from(r.values()).sort(function (e, t) {
          return e.localeCompare(t);
        }),
      );
    }
    async function _(e, t, n, r, a) {
      var i = o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntries(
        t,
        e.roster,
      );
      if (i.length === 0) return v();
      var l = i.flatMap(function (e) {
        var o = S(
          t,
          n.find(function (t) {
            var n = t.id;
            return n === e.id;
          }),
          e,
          r,
        );
        return o == null ? [] : [{ entry: e, update: o }];
      });
      if (l.length === 0) return null;
      try {
        var u = await g(e, l);
        if (u != null) return u;
      } catch (e) {
        return v();
      }
      return (a(s._(/*BTDS*/ ""), l), null);
    }
    async function f(e, t) {
      var n = e.roster.flatMap(function (e) {
        var n = t.find(function (t) {
            var n = t.entry.id;
            return n === e.id;
          }),
          r = n == null ? null : L(n, e);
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
            return t === "" ? [] : k(e, t);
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
      if (t.roster.length >= i)
        return s._(/*BTDS*/ "", [
          s._param(
            "maximum people",
            r("intlNumUtils").formatNumberWithThousandDelimiters(i, 0),
          ),
        ]);
      try {
        var l = await t.upload({
          entries: [E(n)],
          inviteEmails: t.memberDirectoryEnabled ? [n.emailAddress] : [],
          memberTagOptions: t.memberTagOptions,
          mode: "append",
          newMemberTagOptions: k(t, n.memberTag),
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
          v()
        );
      }
    }
    async function y(e, t) {
      var n = new Set(
        e.memberTagOptions.map(
          o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption,
        ),
      );
      try {
        var a = await e.upload({
          entries: [],
          inviteEmails: [],
          memberTagOptions: e.memberTagOptions,
          mode: "append",
          newMemberTagOptions: t.filter(function (e) {
            return !n.has(
              o("WAWebOrgAdminMemberTagOptions").getCanonicalMemberTagOption(e),
            );
          }),
          removes: [],
          roster: e.roster,
          updates: [],
        });
        return b(
          a,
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
          v()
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
          var a,
            i = r.invitedCount;
          return (t(i, (a = e.addedEntryIDs) == null ? void 0 : a[0]), null);
          break e;
        }
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "network_changed"
        )
          return s._(/*BTDS*/ "");
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "validation_error" &&
          "errorReason" in r
        ) {
          var l = r.errorReason;
          return o(
            "WAWebOrgAdminRosterUploadMessages",
          ).getRosterReplaceValidationMessage(l, null, null, n);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    function v() {
      return s._(/*BTDS*/ "");
    }
    function S(e, t, n, r) {
      var a = {
        lastName: R(
          e.lastName,
          t == null ? void 0 : t.lastName,
          n.lastName,
          r.lastName,
        ),
        memberTag: R(
          e.memberTag,
          t == null ? void 0 : t.memberTag,
          n.memberTag,
          r.memberTag,
        ),
        name: R(e.name, t == null ? void 0 : t.name, n.name, r.name),
        phoneNumber: R(
          o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
            e.phoneNumber,
          ),
          o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
            t == null ? void 0 : t.phoneNumber,
          ),
          o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
            n.phoneNumber,
          ),
          r.phoneNumber,
        ),
        secondaryMemberTag: R(
          e.secondaryMemberTag,
          t == null ? void 0 : t.secondaryMemberTag,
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
    function R(e, t, n, r) {
      var o = r != null ? r : "",
        a = n != null ? n : "",
        i = o === "" && a !== (t != null ? t : "");
      return o === (e != null ? e : "") || o === a || i ? null : o;
    }
    function L(e, t) {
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
    function E(e) {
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
    function k(e, t) {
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
      (l.getNewMemberTagOptions = k));
  },
  226,
);
