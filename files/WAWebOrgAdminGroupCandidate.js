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
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["adminRoster"],
      s =
        /(?:[\t-\r \(\)\x2D-\/\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u2015\u2028-\u202F\u205F-\u2064\u2066-\u206F\u2212\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])/g,
      u = /^(\d+)\.0$/,
      c = /[\uff01-\uff5e]+/g,
      d = /^(?:\+|00|011)/,
      m =
        /^(?:[\t-\r \(\xA0\xAD\u0600-\u0605\u061C\u06DD\u070F\u0890\u0891\u08E2\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u2064\u2066-\u206F\u3000\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD80D[\uDC30-\uDC3F]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F])*(?:\+|00)/,
      p = "1",
      _ = /^\D*\d{3}(?:\D*\d{3}\D*\d{4}\D+\d+|\D+\d{3}\D+\d{5})\D*$/,
      f = 10,
      g = 11;
    function h(e) {
      return H(e, null);
    }
    function y(e) {
      return G(e, null);
    }
    function C(e) {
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
          return H(e, s.get(e.lid));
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
              return !A(e, a, i);
            })
            .map(function (e) {
              return G(e, u.get(e.memberLID));
            }),
          l
            .filter(function (e) {
              return !c.has(e.lid);
            })
            .map(h),
        )
        .sort(S);
    }
    function b(e, t, n) {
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
    function v(e, t, n, r) {
      var o = new Set(
          e.map(function (e) {
            return e.source === "roster" ? e.rosterEntry.id : null;
          }),
        ),
        a = t
          .filter(function (e) {
            return e.memberLID == null && !o.has(e.id) && !A(e, n, r);
          })
          .map(y);
      return [].concat(e, a).sort(S);
    }
    function S(e, t) {
      return o("WAWebOrgAdminPersonName")
        .getOrgAdminPersonLabel(e.displayName)
        .localeCompare(
          o("WAWebOrgAdminPersonName").getOrgAdminPersonLabel(t.displayName),
        );
    }
    function R(t, n) {
      var r = n.adminRoster,
        o = babelHelpers.objectWithoutPropertiesLoose(n, e),
        a = o.adminRosterEnabled,
        i = o.directory,
        l = o.selfLID,
        s = o.selfPhoneNumber,
        u = a ? r : b(r, i, l),
        c = C(babelHelpers.extends({ adminRoster: u }, o));
      return L(t, a ? c : v(c, u, l, s), u);
    }
    function L(e, t, n) {
      var r = new Map(
          t.filter(w).flatMap(function (e) {
            return E(e).map(function (t) {
              return [t, e];
            });
          }),
        ),
        o = new Map(
          n.map(function (e) {
            var t = e.id,
              n = e.memberLID;
            return [t, n];
          }),
        ),
        a = e.flatMap(function (e) {
          var t,
            n =
              e.source === "directory"
                ? e.directoryMember.lid
                : (t = e.rosterEntry.memberLID) != null
                  ? t
                  : o.get(e.rosterEntry.id),
            a = [e.key, n]
              .map(function (e) {
                return r.get(e);
              })
              .find(function (e) {
                return e != null && (n == null || T(e) === n);
              });
          return a == null ? [] : [a];
        });
      return Array.from(new Set(a));
    }
    function E(e) {
      var t = T(e);
      return t == null ? [e.key] : [e.key, t];
    }
    function k(e) {
      if (e.source === "directory")
        return o(
          "WAWebOrgAdminDirectoryMemberDisplay",
        ).getOrgAdminDirectoryMemberIdentityLabel(e.directoryMember);
      var t = e.rosterEntry,
        n = t.emailAddress,
        r = t.phoneNumber,
        a = O(r);
      return n != null && n !== ""
        ? a == null
          ? n
          : n + " \xB7 " + o("WAWebPhoneUtils").formatPhone(a)
        : a == null
          ? null
          : o("WAWebPhoneUtils").formatPhone(a);
    }
    function I(e) {
      return e.source === "directory" ? e.directoryMember.lid : null;
    }
    function T(e) {
      return e.source === "directory"
        ? e.directoryMember.lid
        : e.rosterEntry.memberLID;
    }
    function D(e) {
      var t;
      return e.source === "roster"
        ? [e.rosterEntry]
        : (t = e.rosterEntries) != null
          ? t
          : [];
    }
    function x(e) {
      return e.source === "roster" ? e.rosterEntry.emailAddress : null;
    }
    function $(e) {
      return e.source === "roster"
        ? e.rosterEntry.secondaryMemberTag
        : e.secondaryMemberTag;
    }
    function P(e) {
      if (e.source !== "roster") return null;
      var t = e.rosterEntry,
        n = t.emailAddress,
        r = t.id;
      return n == null || n === "" ? null : r;
    }
    var N = o("WAWebOrgAdminSearch").createOrgAdminSearch(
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
      function (e) {
        var t;
        return e.source === "directory"
          ? o(
              "WAWebOrgAdminDirectoryMemberDisplay",
            ).getOrgAdminDirectoryMemberSearchedPhoneNumbers(e.directoryMember)
          : [(t = e.directoryMember) == null ? void 0 : t.phoneNumber];
      },
    );
    function M(e, t) {
      return (
        t === "" ||
        D(e).some(function (e) {
          return o(
            "WAWebOrgAdminManagedRosterUtils",
          ).orgAdminRosterEntryMatchesQuery(e, t);
        }) ||
        N(e, t)
      );
    }
    function w(e) {
      return T(e) != null || P(e) != null;
    }
    function A(e, t, n) {
      return F(e, new Set([t]), new Set([n]));
    }
    function F(e, t, n) {
      var a;
      if (e.memberLID != null) return t.has(e.memberLID);
      var i = O(e.phoneNumber);
      if (i == null) return !1;
      if (n.has(i)) return !0;
      var l = i + "@c.us";
      if (!r("WAWebWid").isWid(l)) return !1;
      var s =
        (a = o("WAWebApiContact").getCurrentLid(
          o("WAWebWidFactory").createUserWidOrThrow(l),
        )) == null
          ? void 0
          : a.user;
      return s != null && t.has(s);
    }
    function O(e) {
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
    function B(e) {
      var t = W(e),
        n = t.replace(s, ""),
        r = n.replace(d, ""),
        a = r === n ? V(t, n) : q(t, r);
      return a != null &&
        (!a.startsWith(p) ||
          (a.length === g &&
            o("WAWebPhoneUtils").isValidMobileForRegistration(
              p,
              a.slice(p.length),
            )))
        ? a
        : null;
    }
    function W(e) {
      return e
        .replace(c, function (e) {
          return e.normalize("NFKC");
        })
        .trim()
        .replace(u, "$1");
    }
    function q(e, t) {
      var n;
      return (n = m.test(e) ? O(U(t)) : null) != null ? n : O(t);
    }
    function U(e) {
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
    function V(e, t) {
      var n = o("WAWebPhoneUtils").isValidMobileForRegistration(
        p,
        t.slice(0, f),
      );
      return n && t.length === f ? "" + p + t : n && _.test(e) ? null : O(t);
    }
    function H(e, t) {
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
    function G(e, t) {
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
    ((l.PHONE_NUMBER_INPUT_FORMATTING = s),
      (l.CLEAR_CALL_PREFIX = m),
      (l.directoryMemberToGroupCandidate = h),
      (l.rosterEntryToGroupCandidate = y),
      (l.getOrgAdminGroupCandidates = C),
      (l.keepOrgAdminAccountsAmongMembers = b),
      (l.withOrgAdminPeopleNotJoined = v),
      (l.getCurrentOrgAdminGroupMembers = R),
      (l.followOrgAdminGroupMembers = L),
      (l.getOrgAdminGroupCandidateIDs = E),
      (l.getOrgAdminGroupCandidateIdentityLabel = k),
      (l.getOrgAdminGroupCandidateProfileLID = I),
      (l.getOrgAdminGroupCandidateLID = T),
      (l.getOrgAdminGroupCandidateRosterEntries = D),
      (l.getOrgAdminGroupCandidateEmailAddress = x),
      (l.getOrgAdminGroupCandidateSecondaryMemberTag = $),
      (l.getOrgAdminGroupCandidateEmailInviteID = P),
      (l.orgAdminGroupCandidateMatchesQuery = M),
      (l.canAddOrgAdminGroupCandidate = w),
      (l.isCurrentUserOrgAdminRosterEntry = A),
      (l.normalizeOrgAdminRosterPhoneNumber = O),
      (l.normalizeOrgAdminRosterPhoneNumberInput = B),
      (l.readPhoneNumberInput = W));
  },
  98,
);
