__d(
  "WAWebOrgAdminGroupCandidate",
  [
    "WACountriesTrunkPrefixes",
    "WAPhoneFindCC",
    "WAWebApiContact",
    "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebOrgAdminManagedRosterUtils",
    "WAWebOrgAdminPersonName",
    "WAWebOrgAdminSearch",
    "WAWebPhoneUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e =
        /(?:[\t-\r \(\)\x2D-\/\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u2015\u2028-\u202F\u205F-\u2064\u2066-\u206F\u2212\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/g,
      s = /^(\d+)\.0$/,
      u = /[\uff01-\uff5e]+/g,
      c = /^(?:\+|00|011)/,
      d =
        /^(?:[\t-\r \(\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u2064\u2066-\u206F\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])*(?:\+|00)/,
      m = "1",
      p = /^\D*\d{3}(?:\D*\d{3}\D*\d{4}\D+\d+|\D+\d{3}\D+\d{5})\D*$/,
      _ = 10,
      f = 11;
    function g(e) {
      return W(e, null);
    }
    function h(e) {
      return q(e, null);
    }
    function y(e) {
      var t = e.adminRoster,
        n = e.adminRosterEnabled,
        r = e.directory,
        a = e.selfLID,
        i = e.selfPhoneNumber,
        l = r.filter(function (e) {
          return e.lid !== a;
        });
      if (!n) {
        var s = o(
          "WAWebOrgAdminManagedRosterUtils",
        ).getWAWebOrgAdminRosterDetailsByMemberLID(t);
        return l.map(function (e) {
          return W(e, s.get(e.lid));
        });
      }
      var u = new Map(
          l.map(function (e) {
            return [e.lid, e];
          }),
        ),
        c = new Set(
          t.flatMap(function (e) {
            return e.memberLID == null ? [] : [e.memberLID];
          }),
        );
      return []
        .concat(
          t
            .filter(function (e) {
              return !P(e, a, i);
            })
            .map(function (e) {
              return q(e, u.get(e.memberLID));
            }),
          l
            .filter(function (e) {
              return !c.has(e.lid);
            })
            .map(g),
        )
        .sort(v);
    }
    function C(e, t, n) {
      var r = new Set(
        [n].concat(
          t.map(function (e) {
            var t = e.lid;
            return t;
          }),
        ),
      );
      return e.map(function (e) {
        return r.has(e.memberLID)
          ? e
          : babelHelpers.extends({}, e, { memberLID: null });
      });
    }
    function b(e, t, n, r) {
      var o = new Set(
          e.map(function (e) {
            return e.source === "roster" ? e.rosterEntry.id : null;
          }),
        ),
        a = t
          .filter(function (e) {
            return e.memberLID == null && !o.has(e.id) && !P(e, n, r);
          })
          .map(h);
      return [].concat(e, a).sort(v);
    }
    function v(e, t) {
      return o("WAWebOrgAdminPersonName")
        .getOrgAdminPersonLabel(e.displayName)
        .localeCompare(
          o("WAWebOrgAdminPersonName").getOrgAdminPersonLabel(t.displayName),
        );
    }
    function S(e) {
      if (e.source === "directory")
        return o(
          "WAWebOrgAdminDirectoryMemberDisplay",
        ).getOrgAdminDirectoryMemberIdentityLabel(e.directoryMember);
      var t = e.rosterEntry,
        n = t.emailAddress,
        r = t.phoneNumber,
        a = M(r);
      return n != null && n !== ""
        ? a == null
          ? n
          : n + " \xB7 " + o("WAWebPhoneUtils").formatPhone(a)
        : a == null
          ? null
          : o("WAWebPhoneUtils").formatPhone(a);
    }
    function R(e) {
      return e.source === "directory" ? e.directoryMember.lid : null;
    }
    function L(e) {
      return e.source === "directory"
        ? e.directoryMember.lid
        : e.rosterEntry.memberLID;
    }
    function E(e) {
      var t;
      return e.source === "roster"
        ? [e.rosterEntry]
        : (t = e.rosterEntries) != null
          ? t
          : [];
    }
    function k(e) {
      return e.source === "roster" ? e.rosterEntry.emailAddress : null;
    }
    function I(e) {
      return e.source === "roster"
        ? e.rosterEntry.secondaryMemberTag
        : e.secondaryMemberTag;
    }
    function T(e) {
      if (e.source !== "roster") return null;
      var t = e.rosterEntry,
        n = t.emailAddress,
        r = t.id;
      return n == null || n === "" ? null : r;
    }
    var D = o("WAWebOrgAdminSearch").createOrgAdminSearch(
      function (e) {
        var t, n;
        return [
          e.displayName,
          e.memberTag,
          (t = e.directoryMember) == null ? void 0 : t.displayName,
          o("WAWebOrgAdminDirectoryMemberDisplay").getOrgAdminShownUsername(
            (n = e.directoryMember) == null ? void 0 : n.username,
          ),
        ];
      },
      function (e, t) {
        var n;
        return e.source === "directory"
          ? o(
              "WAWebOrgAdminDirectoryMemberDisplay",
            ).getOrgAdminDirectoryMemberSearchedPhoneNumbers(
              e.directoryMember,
              t,
            )
          : [(n = e.directoryMember) == null ? void 0 : n.phoneNumber];
      },
    );
    function x(e, t) {
      return (
        t === "" ||
        E(e).some(function (e) {
          return o(
            "WAWebOrgAdminManagedRosterUtils",
          ).orgAdminRosterEntryMatchesQuery(e, t);
        }) ||
        D(e, t)
      );
    }
    function $(e) {
      return L(e) != null || T(e) != null;
    }
    function P(e, t, n) {
      return N(e, new Set([t]), new Set([n]));
    }
    function N(e, t, n) {
      if (e.memberLID != null) return t.has(e.memberLID);
      var r = M(e.phoneNumber);
      if (r == null) return !1;
      if (n.has(r)) return !0;
      try {
        var a,
          i =
            (a = o("WAWebApiContact").getCurrentLid(
              o("WAWebWidFactory").createUserWidOrThrow(r),
            )) == null
              ? void 0
              : a.user;
        return i != null && t.has(i);
      } catch (e) {
        return !1;
      }
    }
    function M(e) {
      if (e == null) return null;
      var t = e
        .trim()
        .replace(/[\s().-]/g, "")
        .replace(/^(?:\+|00)/, "");
      if (!/^[1-9][0-9]{6,14}$/.test(t)) return null;
      var n = o("WAPhoneFindCC").findCC(t);
      if (n === "") return null;
      var r = t.substring(n.length);
      return o(
        "WAWebLinkDevicePhoneNumberEntryInputFormatUtils",
      ).isPhoneNumberValid(Number(n), r)
        ? t
        : null;
    }
    function w(t) {
      var n = A(t),
        r = n.replace(e, ""),
        a = r.replace(c, ""),
        i = a === r ? B(n, r) : F(n, a);
      return i != null &&
        (!i.startsWith(m) ||
          (i.length === f &&
            o("WAWebPhoneUtils").isValidMobileForRegistration(
              m,
              i.slice(m.length),
            )))
        ? i
        : null;
    }
    function A(e) {
      return e
        .replace(u, function (e) {
          return e.normalize("NFKC");
        })
        .trim()
        .replace(s, "$1");
    }
    function F(e, t) {
      var n;
      return (n = d.test(e) ? M(O(t)) : null) != null ? n : M(t);
    }
    function O(e) {
      var t,
        n = o("WAPhoneFindCC").findCC(e),
        a = e.slice(n.length),
        i = ((t = r("WACountriesTrunkPrefixes")[n]) != null ? t : [])
          .filter(function (e) {
            return e.startsWith("0") && a.startsWith(e);
          })
          .reduce(function (e, t) {
            return t.length > e.length ? t : e;
          }, "");
      return "" + n + a.slice(i.length);
    }
    function B(e, t) {
      var n = o("WAWebPhoneUtils").isValidMobileForRegistration(
        m,
        t.slice(0, _),
      );
      return n && t.length === _ ? "" + m + t : n && p.test(e) ? null : M(t);
    }
    function W(e, t) {
      var n;
      return {
        directoryMember: e,
        displayName: o("WAWebOrgAdminPersonName").getOrgAdminPersonName(e, t),
        key: "directory:" + e.lid,
        memberTag:
          (n = t == null ? void 0 : t.memberTag) != null ? n : e.memberTag,
        rosterEntries: t == null ? void 0 : t.entries,
        secondaryMemberTag: t == null ? void 0 : t.secondaryMemberTag,
        source: "directory",
      };
    }
    function q(e, t) {
      var n;
      return {
        directoryMember: t,
        displayName: o("WAWebOrgAdminPersonName").getOrgAdminPersonName(
          null,
          e,
        ),
        key: "roster:" + e.id,
        memberTag:
          (n = e.memberTag) != null ? n : t == null ? void 0 : t.memberTag,
        rosterEntry: e,
        source: "roster",
      };
    }
    ((l.PHONE_NUMBER_INPUT_FORMATTING = e),
      (l.CLEAR_CALL_PREFIX = d),
      (l.directoryMemberToGroupCandidate = g),
      (l.rosterEntryToGroupCandidate = h),
      (l.getOrgAdminGroupCandidates = y),
      (l.keepOrgAdminAccountsAmongMembers = C),
      (l.withOrgAdminPeopleNotJoined = b),
      (l.getOrgAdminGroupCandidateIdentityLabel = S),
      (l.getOrgAdminGroupCandidateProfileLID = R),
      (l.getOrgAdminGroupCandidateLID = L),
      (l.getOrgAdminGroupCandidateRosterEntries = E),
      (l.getOrgAdminGroupCandidateEmailAddress = k),
      (l.getOrgAdminGroupCandidateSecondaryMemberTag = I),
      (l.getOrgAdminGroupCandidateEmailInviteID = T),
      (l.orgAdminGroupCandidateMatchesQuery = x),
      (l.canAddOrgAdminGroupCandidate = $),
      (l.isCurrentUserOrgAdminRosterEntry = P),
      (l.normalizeOrgAdminRosterPhoneNumber = M),
      (l.normalizeOrgAdminRosterPhoneNumberInput = w),
      (l.readPhoneNumberInput = A));
  },
  98,
);
