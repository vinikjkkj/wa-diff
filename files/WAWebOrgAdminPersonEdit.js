__d(
  "WAWebOrgAdminPersonEdit",
  [
    "fbt",
    "WALogger",
    "WAWebNoop",
    "WAWebOrgAdminAnswerLost",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminManagedRosterUtils",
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
      if (a.length === 0)
        return R(t, e.roster) ? A() : F(t, n, e.memberDirectoryEnabled);
      var i = a.flatMap(function (e) {
        var n = e.entry,
          o = e.openedEntry,
          a = B(t, o, n, r);
        return a == null ? [] : [{ entry: n, update: a }];
      });
      if (i.length === 0) return null;
      try {
        var l = f(
          e,
          t,
          n,
          i.map(function (e) {
            var t = e.update;
            return t.phoneNumber;
          }),
          await b(e, i),
        );
        if (l != null) return l;
      } catch (e) {
        return O();
      }
      return (o(g(), i), null);
    }
    function f(e, t, n, r, o) {
      return P(o, r)
        ? "phone_number_refused"
        : S(t, o)
          ? F(t, n, e.memberDirectoryEnabled)
          : v(e, o);
    }
    function g() {
      return s._(/*BTDS*/ "");
    }
    async function h(e, t) {
      var n = e.roster.flatMap(function (e) {
          var n = t.find(function (t) {
              var n = t.entry.id;
              return n === e.id;
            }),
            r = n == null ? null : q(n, e);
          return r == null ? [] : [{ entry: e, update: r }];
        }),
        r = n.length === 0 ? null : await C(e, n);
      if (r != null) return { error: r };
      var a = t.flatMap(function (t) {
        var n = t.entry,
          r = t.update,
          a = e.roster.find(function (e) {
            var t = e.id;
            return t === n.id;
          });
        return o("WAWebOrgAdminManagedRosterUtils")
          .EDITABLE_FIELDS.filter(function (e) {
            return r[e] != null;
          })
          .map(function (e) {
            var t, o, i;
            return (
              a != null &&
              [
                (t = n[e]) != null ? t : "",
                (o = r[e]) == null ? void 0 : o.normalize("NFC"),
              ].includes((i = a[e]) != null ? i : "")
            );
          });
      });
      return y(a);
    }
    function y(e) {
      return e.some(Boolean)
        ? e.every(Boolean)
          ? "undone"
          : "partly_undone"
        : "changed_since";
    }
    async function C(e, t) {
      return v(e, await b(e, t));
    }
    async function b(e, t) {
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
          return t === "" ? [] : H(e, t);
        }),
        removes: [],
        roster: e.roster,
        updates: t.map(function (e) {
          var t = e.update;
          return t;
        }),
      });
    }
    function v(e, t) {
      return N(
        t,
        r("WAWebNoop"),
        o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
          e.memberDirectoryEnabled,
        ),
      );
    }
    function S(e, t) {
      var n;
      return (
        t.status === "network_changed" &&
        ((n = t.network) == null ? void 0 : n.rosterStatus) === "loaded" &&
        !R(e, t.network.roster)
      );
    }
    function R(e, t) {
      var n = e.emailAddress;
      return (
        o("WAWebOrgAdminPeople").getOrgAdminPersonRosterEntries(e, t).length >
          0 ||
        (n != null && x(t, n) != null)
      );
    }
    async function L(t, n, a) {
      var i = o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
        t.memberDirectoryEnabled,
      );
      if (t.roster.length >= i) return w(i);
      try {
        var l = await t.upload({
          entries: [V(n)],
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
          newMemberTagOptions: H(t, n.memberTag),
          removes: [],
          roster: t.roster,
          updates: [null],
        });
        return P(l, [n.phoneNumber]) ? "phone_number_refused" : N(l, a, i);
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
    function E(e) {
      return e === "phone_number_refused"
        ? o("WAWebOrgAdminRosterUploadMessages").getServerRowValidationMessage()
        : e;
    }
    function k(e) {
      return s._(/*BTDS*/ "", [s._param("value", e)]);
    }
    async function I(e, t, n) {
      var a = e.roster.find(function (e) {
        var n = e.id;
        return n === t;
      });
      if (a == null || !U(a, n)) return "changed_since";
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
        l = N(
          i,
          r("WAWebNoop"),
          o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
            e.memberDirectoryEnabled,
          ),
        );
      return l == null ? "undone" : { error: l };
    }
    async function T(e, t, n) {
      try {
        var a,
          i = await e.upload(
            babelHelpers.extends({}, n, {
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
            }),
          );
        return {
          changedNames: (a = i.network) == null ? void 0 : a.memberTagNames,
          error: N(
            i,
            r("WAWebNoop"),
            o("WAWebOrgAdminRosterUploadRequest").getMaxOrgAdminRosterEntries(
              e.memberDirectoryEnabled,
            ),
          ),
        };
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
          { error: D(e) }
        );
      }
    }
    function D(e) {
      return o("WAWebOrgAdminAnswerLost").isOrgAdminAnswerLost(e)
        ? s._(/*BTDS*/ "")
        : O();
    }
    function x(e, t) {
      var n = t.trim().toLowerCase();
      return e.find(function (e) {
        var t;
        return (
          ((t = e.emailAddress) == null ? void 0 : t.trim().toLowerCase()) === n
        );
      });
    }
    function $(e, t) {
      var n = t.slice(-2),
        r = e.find(function (e) {
          var r;
          return (
            ((r = e.phoneNumber) == null
              ? void 0
              : r.replace(/\D/g, "").endsWith(n)) === !0 &&
            o("WAWebOrgAdminGroupCandidate").normalizeOrgAdminRosterPhoneNumber(
              e.phoneNumber,
            ) === t
          );
        });
      return r == null
        ? null
        : o("WAWebOrgAdminPersonName").getOrgAdminPersonName(null, r);
    }
    function P(e, t) {
      var n, r;
      return (
        e.status === "validation_error" &&
        e.errorReason === "INVALID_ROSTER_ENTRY" &&
        ((n = t[((r = e.entryNumber) != null ? r : 0) - 1]) != null
          ? n
          : "") !== ""
      );
    }
    function N(e, t, n) {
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
          return A();
        if (
          ((typeof r == "object" && r !== null) || typeof r == "function") &&
          r.status === "validation_error" &&
          "errorReason" in r
        ) {
          var i = r.errorReason;
          return M(i, n);
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            r,
        );
      }
    }
    function M(e, t) {
      return e === "TOO_MANY_ROSTER_ENTRIES"
        ? w(t)
        : o(
            "WAWebOrgAdminRosterUploadMessages",
          ).getRosterReplaceValidationMessage(e, null, t);
    }
    function w(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "maximum people",
          r("intlNumUtils").formatNumberWithThousandDelimiters(e, 0),
        ),
      ]);
    }
    function A() {
      return s._(/*BTDS*/ "");
    }
    function F(e, t, n) {
      var r = o("WAWebOrgAdminPersonName").getOrgAdminPersonLabel(
          o("WAWebOrgAdminPersonName").getOrgAdminPersonName(e.member, e),
        ),
        a = o("WAWebOrgAdminPeople").getOrgAdminPersonRemovals(e, t, !n);
      return o("WAWebOrgAdminPeople").keepsOrgAdminMembers(a)
        ? s._(/*BTDS*/ "", [s._param("person name", r)])
        : s._(/*BTDS*/ "", [s._param("person name", r)]);
    }
    function O() {
      return s._(/*BTDS*/ "");
    }
    function B(e, t, n, r) {
      var a = {
        lastName: W(e.lastName, t.lastName, n.lastName, r.lastName),
        memberTag: W(e.memberTag, t.memberTag, n.memberTag, r.memberTag),
        name: W(e.name, t.name, n.name, r.name),
        phoneNumber: W(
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
        secondaryMemberTag: W(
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
    function W(e, t, n, r) {
      var o = r != null ? r : "",
        a = n != null ? n : "",
        i = o === "" && a !== (t != null ? t : "");
      return o === (e != null ? e : "") || o === a || i ? null : o;
    }
    function q(e, t) {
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
    function U(e, t) {
      var n = e.memberLID != null || e.status === "JOINED";
      return (
        (!n || o("WAWebOrgAdminPersonName").isOrgAdminViewer(e.memberLID)) &&
        o("WAWebOrgAdminManagedRosterUtils").isOrgAdminRosterEntryAsSent(e, t)
      );
    }
    function V(e) {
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
    function H(e, t) {
      var n = e.memberDirectoryEnabled,
        r = e.memberTagOptions;
      return n && t != null && !r.includes(t) ? [t] : [];
    }
    ((l.canEditOrgAdminPerson = c),
      (l.getOrgAdminPersonEditMemberTags = d),
      (l.getOrgAdminPersonEditSecondaryMemberTags = m),
      (l.saveOrgAdminPerson = _),
      (l.undoOrgAdminPersonEdit = h),
      (l.getOrgAdminUndoResult = y),
      (l.addOrgAdminPerson = L),
      (l.getOrgAdminPersonSaveMessage = E),
      (l.getOrgAdminValueGoneMessage = k),
      (l.undoOrgAdminAddPerson = I),
      (l.addOrgAdminMemberTagOptions = T),
      (l.findOrgAdminRosterEntryByEmail = x),
      (l.getNameWithPhoneNumber = $),
      (l.getNewMemberTagOptions = H));
  },
  226,
);
