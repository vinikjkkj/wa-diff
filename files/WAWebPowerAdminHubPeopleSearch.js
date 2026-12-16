__d(
  "WAWebPowerAdminHubPeopleSearch",
  [
    "WACountriesTrunkPrefixes",
    "WAPhoneFindCC",
    "WAWebApiContact",
    "WAWebL10NAccentFold",
    "WAWebLidMigrationUtils",
    "WAWebPhoneNumberSearch",
    "WAWebPhoneUtils",
    "WAWebPowerAdminHubHomePeopleFilter",
    "WAWebPowerAdminHubPastedPhones",
    "WAWebUserUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "nullthrows",
    "useWAWebPowerAdminHubPeopleRoster",
  ],
  function (t, n, r, o, a, i, l) {
    var e = new Map(Object.entries(r("WACountriesTrunkPrefixes")));
    function s(e, t) {
      var n = e.filter(function (e) {
          return o(
            "WAWebPowerAdminHubHomePeopleFilter",
          ).matchesHomePeopleFilter(e, "contacts");
        }),
        r = {
          contacts: n.length,
          everyone: e.length,
          non_contacts: e.length - n.length,
        },
        a =
          t === "everyone"
            ? e
            : t === "contacts"
              ? n
              : t === "non_contacts"
                ? e.filter(function (e) {
                    return o(
                      "WAWebPowerAdminHubHomePeopleFilter",
                    ).matchesHomePeopleFilter(e, "non_contacts");
                  })
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        t,
                    );
                  })();
      return { counts: r, matchingPeople: a };
    }
    function u(e, t) {
      var n = o("WAWebL10NAccentFold").accentFold(t.trim());
      if (n === "") return e;
      var r = o("WAWebPhoneNumberSearch").numberSearch(n.replace(/[./]/g, " "));
      return e.filter(function (e) {
        var t,
          a = o("useWAWebPowerAdminHubPeopleRoster").getPersonDisplayName(
            e.wid,
          ),
          i = a.displayName,
          l = a.type;
        return l !==
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER &&
          l !==
            o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.MASKED_PHONE_NUMBER &&
          o("WAWebL10NAccentFold").accentFold(i).includes(n)
          ? !0
          : r != null &&
              r !== "" &&
              ((t = c(e.wid)) == null
                ? void 0
                : t.replace(/\D/g, "").includes(r)) === !0;
      });
    }
    function c(e) {
      var t = e.isLid() ? o("WAWebLidMigrationUtils").toUserLid(e) : null,
        n = t == null ? e : o("WAWebApiContact").getPnIfLidIsLatestMapping(t);
      return n == null ? null : o("WAWebPhoneUtils").formatPhone(n.user);
    }
    function d(e, t) {
      var n = new Map();
      e.forEach(function (e) {
        var t,
          r = (t = c(e.wid)) == null ? void 0 : t.replace(/\D/g, "");
        r != null && r !== "" && n.set(r, e.key);
      });
      var a = m(),
        i = new Set(),
        l = new Set(),
        s = function (t) {
          return p(t, a).lookups.some(function (e) {
            return n.has(e);
          });
        };
      return (
        o("WAWebPowerAdminHubPastedPhones")
          .extractPastedPhoneCandidates(t, s)
          .forEach(function (e) {
            var t = p(e, a),
              o = t.lookups,
              s = t.unmatchedKey,
              u = o.find(function (e) {
                return n.has(e);
              });
            u != null ? i.add(r("nullthrows")(n.get(u))) : l.add(s);
          }),
        { keys: Array.from(i), unmatched: l.size }
      );
    }
    function m() {
      var e,
        t =
          (e = o("WAWebUserUtils").getMaybeMePnUser()) == null
            ? void 0
            : e.user,
        n =
          t != null && /^[1-9]\d+$/.test(t) ? o("WAPhoneFindCC").findCC(t) : "";
      return n === "" ? null : n;
    }
    function p(e, t) {
      var n = o("WAWebPowerAdminHubPastedPhones").isIddCandidate(e),
        r = n
          ? e.digits.slice(
              o("WAWebPowerAdminHubPastedPhones").IDD_PREFIX.length,
            )
          : e.digits;
      if (
        r.length < o("WAWebPowerAdminHubPastedPhones").MIN_PASTED_PHONE_DIGITS
      )
        return { lookups: [], unmatchedKey: e.digits };
      var a = f(r),
        i = a != null ? a : r,
        l = a == null ? [r] : [r, a];
      return e.hasPlus || n || t == null
        ? { lookups: l, unmatchedKey: i }
        : _(e.digits, l, i, t);
    }
    function _(e, t, n, r) {
      var a = g(r)
          .filter(function (t) {
            return e.startsWith(t);
          })
          .sort(function (e, t) {
            return t.length - e.length;
          })
          .map(function (t) {
            return e.slice(t.length);
          })
          .filter(function (e) {
            return e !== "";
          }),
        i = [].concat(
          t,
          ["" + r + e],
          a.map(function (e) {
            return "" + r + e;
          }),
        ),
        l = [].concat(a, [e]).find(function (e) {
          return o("WAWebPhoneUtils").isPotentiallyValid(r, e);
        }),
        s = l != null ? "" + r + l : n;
      return { lookups: i, unmatchedKey: s };
    }
    function f(e) {
      if (e.startsWith("0")) return null;
      var t = o("WAPhoneFindCC").findCC(e);
      if (t === "" || !g(t).includes("0")) return null;
      var n = e.slice(t.length).match(/^0+([1-9]\d*)$/);
      return n != null ? "" + t + n[1] : null;
    }
    function g(t) {
      var n;
      return (n = e.get(t)) != null ? n : [];
    }
    ((l.getStatusResults = s),
      (l.filterPeople = u),
      (l.getShownPhone = c),
      (l.matchPastedPeople = d));
  },
  98,
);
