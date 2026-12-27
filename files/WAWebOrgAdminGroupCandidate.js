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
      return A(e, null);
    }
    function h(e) {
      return F(e, null);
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
          return A(e, s.get(e.lid));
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
              return !T(e, a, i);
            })
            .map(function (e) {
              return F(e, u.get(e.memberLID));
            }),
          l
            .filter(function (e) {
              return !c.has(e.lid);
            })
            .map(g),
        )
        .sort(function (e, t) {
          return o("WAWebOrgAdminPersonName")
            .getOrgAdminPersonLabel(e.displayName)
            .localeCompare(
              o("WAWebOrgAdminPersonName").getOrgAdminPersonLabel(
                t.displayName,
              ),
            );
        });
    }
    function C(e) {
      if (e.source === "directory")
        return o(
          "WAWebOrgAdminDirectoryMemberDisplay",
        ).getOrgAdminDirectoryMemberIdentityLabel(e.directoryMember);
      var t = e.rosterEntry,
        n = t.emailAddress,
        r = t.phoneNumber,
        a = D(r);
      return n != null && n !== ""
        ? a == null
          ? n
          : n + " \xB7 " + o("WAWebPhoneUtils").formatPhone(a)
        : a == null
          ? null
          : o("WAWebPhoneUtils").formatPhone(a);
    }
    function b(e) {
      return e.source === "directory" ? e.directoryMember.lid : null;
    }
    function v(e) {
      return e.source === "directory"
        ? e.directoryMember.lid
        : e.rosterEntry.memberLID;
    }
    function S(e) {
      return e.source === "roster" ? e.rosterEntry.emailAddress : null;
    }
    function R(e) {
      return e.source === "roster"
        ? e.rosterEntry.secondaryMemberTag
        : e.secondaryMemberTag;
    }
    function L(e) {
      if (e.source !== "roster") return null;
      var t = e.rosterEntry,
        n = t.emailAddress,
        r = t.id;
      return n == null || n === "" ? null : r;
    }
    var E = o("WAWebOrgAdminSearch").createOrgAdminSearch(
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
    function k(e, t) {
      var n,
        r =
          e.source === "roster"
            ? [e.rosterEntry]
            : (n = e.rosterEntries) != null
              ? n
              : [];
      return (
        t === "" ||
        r.some(function (e) {
          return o(
            "WAWebOrgAdminManagedRosterUtils",
          ).orgAdminRosterEntryMatchesQuery(e, t);
        }) ||
        E(e, t)
      );
    }
    function I(e) {
      return v(e) != null || L(e) != null;
    }
    function T(e, t, n) {
      if (e.memberLID != null) return e.memberLID === t;
      var r = D(e.phoneNumber);
      if (r == null) return !1;
      if (r === n) return !0;
      try {
        var a;
        return (
          ((a = o("WAWebApiContact").getCurrentLid(
            o("WAWebWidFactory").createUserWidOrThrow(r),
          )) == null
            ? void 0
            : a.user) === t
        );
      } catch (e) {
        return !1;
      }
    }
    function D(e) {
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
    function x(t) {
      var n = P(t),
        r = n.replace(e, ""),
        a = r.replace(c, ""),
        i = a === r ? w(n, r) : N(n, a);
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
    function $(t) {
      var n = P(t).replace(e, "");
      return x(t) === "" + m + n;
    }
    function P(e) {
      return e
        .replace(u, function (e) {
          return e.normalize("NFKC");
        })
        .trim()
        .replace(s, "$1");
    }
    function N(e, t) {
      var n;
      return (n = d.test(e) ? D(M(t)) : null) != null ? n : D(t);
    }
    function M(e) {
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
    function w(e, t) {
      var n = o("WAWebPhoneUtils").isValidMobileForRegistration(
        m,
        t.slice(0, _),
      );
      return n && t.length === _ ? "" + m + t : n && p.test(e) ? null : D(t);
    }
    function A(e, t) {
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
    function F(e, t) {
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
      (l.getOrgAdminGroupCandidateIdentityLabel = C),
      (l.getOrgAdminGroupCandidateProfileLID = b),
      (l.getOrgAdminGroupCandidateLID = v),
      (l.getOrgAdminGroupCandidateEmailAddress = S),
      (l.getOrgAdminGroupCandidateSecondaryMemberTag = R),
      (l.getOrgAdminGroupCandidateEmailInviteID = L),
      (l.orgAdminGroupCandidateMatchesQuery = k),
      (l.canAddOrgAdminGroupCandidate = I),
      (l.isCurrentUserOrgAdminRosterEntry = T),
      (l.normalizeOrgAdminRosterPhoneNumber = D),
      (l.normalizeOrgAdminRosterPhoneNumberInput = x),
      (l.isOrgAdminRosterPhoneNumberInputWithoutCountryCode = $),
      (l.readPhoneNumberInput = P));
  },
  98,
);
