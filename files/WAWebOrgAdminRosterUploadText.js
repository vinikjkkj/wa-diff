__d(
  "WAWebOrgAdminRosterUploadText",
  [
    "fbt",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminRosterCSVParser",
    "WAWebPhoneUtils",
    "intlNumUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react"));
    function c(e, t) {
      return _([
        t
          ? s._(/*BTDS*/ "", [
              s._param(
                "row number",
                r("intlNumUtils").formatNumber(e.rowNumber),
              ),
            ])
          : null,
        e.emailText,
        t || !e.isPhoneSkipped ? I(e) : null,
        e.memberTag,
        e.secondaryMemberTag,
      ]);
    }
    c.displayName = c.name + " [from " + i.id + "]";
    function d() {
      return s._(/*BTDS*/ "");
    }
    function m(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    m.displayName = m.name + " [from " + i.id + "]";
    function p() {
      return s._(/*BTDS*/ "");
    }
    function _(e) {
      return e.filter(Boolean).map(function (e, t) {
        return u.jsxs(
          u.Fragment,
          {
            children: [
              t > 0 ? " \xB7 " : null,
              typeof e == "string" ? u.jsx("bdi", { children: e }) : e,
            ],
          },
          t,
        );
      });
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      return [
        e.added > 0
          ? s._(/*BTDS*/ "", [s._param("number of new people", e.added, [0])])
          : null,
        e.removed > 0
          ? s._(/*BTDS*/ "", [
              s._param("number of people removed", e.removed, [0]),
            ])
          : null,
        e.updated > 0
          ? s._(/*BTDS*/ "", [
              s._param("number of people updated", e.updated, [0]),
            ])
          : null,
        g(e),
        e.skippedPhones > 0
          ? s._(/*BTDS*/ "", [s._plural(e.skippedPhones, "number")])
          : null,
      ]
        .filter(Boolean)
        .map(function (e) {
          return e.toString();
        })
        .join(" \u2022 ");
    }
    function g(e) {
      var t = e.notImported;
      return t > 0 ? h(t) : null;
    }
    function h(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    h.displayName = h.name + " [from " + i.id + "]";
    function y(e, t, n) {
      return e.removed + e.updated > 0 || (t ? e.notImported > 0 : n)
        ? f(e)
        : t
          ? null
          : s._(/*BTDS*/ "").toString();
    }
    function C(e, t) {
      return e === 0
        ? null
        : t > 0
          ? s._(/*BTDS*/ "", [s._plural(t, "number")]).toString()
          : s._(/*BTDS*/ "").toString();
    }
    function b(e, t) {
      return e === "name" && !t
        ? s._(/*BTDS*/ "")
        : e === "name"
          ? s._(/*BTDS*/ "")
          : e === "email"
            ? s._(/*BTDS*/ "")
            : (function () {
                throw Error(
                  "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                    e,
                );
              })();
    }
    function v(e, t) {
      return e.blocker === "roster_unavailable"
        ? s._(/*BTDS*/ "")
        : e.blocker === "roster_truncated"
          ? s._(/*BTDS*/ "", [
              s._param(
                "maximum people",
                r("intlNumUtils").formatNumberWithThousandDelimiters(
                  o("WAWebOrgAdminRosterCSVParser")
                    .MAX_ORG_ADMIN_ROSTER_DISPLAY_ROWS,
                  0,
                ),
              ),
            ])
          : e.blocker === "too_many_people"
            ? s._(/*BTDS*/ "", [
                s._param(
                  "maximum people",
                  r("intlNumUtils").formatNumberWithThousandDelimiters(
                    e.maxRosterEntries,
                    0,
                  ),
                ),
                s._param(
                  "number of people",
                  r("intlNumUtils").formatNumberWithThousandDelimiters(
                    e.rosterCount,
                    0,
                  ),
                ),
              ])
            : e.blocker === "too_many_member_tags" && t != null
              ? s._(/*BTDS*/ "", [
                  s._param("field name", u.jsx("bdi", { children: t })),
                  s._param(
                    "maximum options",
                    r("intlNumUtils").formatNumber(
                      o("WAWebOrgAdminMemberTagOptions").MAX_MEMBER_TAG_OPTIONS,
                    ),
                  ),
                  s._param(
                    "number of new options",
                    r("intlNumUtils").formatNumberWithThousandDelimiters(
                      e.newMemberTags.length,
                      0,
                    ),
                  ),
                ])
              : e.blocker === "too_many_member_tags"
                ? s._(/*BTDS*/ "", [
                    s._param(
                      "maximum options",
                      r("intlNumUtils").formatNumber(
                        o("WAWebOrgAdminMemberTagOptions")
                          .MAX_MEMBER_TAG_OPTIONS,
                      ),
                    ),
                    s._param(
                      "number of new options",
                      r("intlNumUtils").formatNumberWithThousandDelimiters(
                        e.newMemberTags.length,
                        0,
                      ),
                    ),
                  ])
                : e.blocker === null || e.blocker === void 0
                  ? null
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e.blocker,
                      );
                    })();
    }
    function S(e, t, n, r) {
      return (
        r === void 0 && (r = !1),
        [
          e.added + e.updated + e.removed === 0 && r ? s._(/*BTDS*/ "") : null,
          e.added > 0 ? s._(/*BTDS*/ "", [s._plural(e.added, "number")]) : null,
          t > 0 ? s._(/*BTDS*/ "", [s._plural(t, "number")]) : null,
          e.updated > 0
            ? s._(/*BTDS*/ "", [s._plural(e.updated, "number")])
            : null,
          e.removed > 0
            ? s._(/*BTDS*/ "", [
                s._param("number of people removed", e.removed, [0]),
              ])
            : null,
          g(e),
          n > 0 ? s._(/*BTDS*/ "", [s._plural(n, "number")]) : null,
        ]
          .filter(Boolean)
          .map(function (e) {
            return e.toString();
          })
          .join(" \xB7 ")
      );
    }
    function R(e, t) {
      var n = e.done,
        o = e.total,
        a = e.type;
      return t
        ? a === "invites"
          ? E(n, o)
          : s._(/*BTDS*/ "", [
              s._plural(o, "number"),
              s._param(
                "saved count",
                r("intlNumUtils").formatNumberWithThousandDelimiters(n, 0),
              ),
              s._param(
                "change count",
                r("intlNumUtils").formatNumberWithThousandDelimiters(o, 0),
              ),
            ])
        : L(o, a);
    }
    R.displayName = R.name + " [from " + i.id + "]";
    function L(e, t) {
      return t === "invites"
        ? s._(/*BTDS*/ "", [s._plural(e, "invite count")])
        : s._(/*BTDS*/ "", [s._plural(e, "change count")]);
    }
    function E(e, t) {
      return s._(/*BTDS*/ "", [
        s._plural(t, "number"),
        s._param(
          "sent count",
          r("intlNumUtils").formatNumberWithThousandDelimiters(e, 0),
        ),
        s._param(
          "invite count",
          r("intlNumUtils").formatNumberWithThousandDelimiters(t, 0),
        ),
      ]);
    }
    E.displayName = E.name + " [from " + i.id + "]";
    function k(e) {
      var t = o(
        "WAWebOrgAdminGroupCandidate",
      ).normalizeOrgAdminRosterPhoneNumber(e);
      return t == null ? e : o("WAWebPhoneUtils").formatPhone(t);
    }
    function I(e) {
      var t = e.phone,
        n = e.phoneText;
      return t == null ? n : k(t);
    }
    ((l.getOrgAdminRosterUploadRowDetail = c),
      (l.getOrgAdminRosterUploadRepeatedStatus = d),
      (l.getOrgAdminRosterUploadRepeatedText = m),
      (l.getOrgAdminRosterUploadDownloadLabel = p),
      (l.joinOrgAdminRosterUploadValues = _),
      (l.getOrgAdminRosterUploadSummary = f),
      (l.getOrgAdminRosterUploadNotImportedText = h),
      (l.getOrgAdminRosterUploadReviewFootnote = y),
      (l.getOrgAdminRosterUploadInviteFootnote = C),
      (l.getOrgAdminRosterUploadMissingFieldMessage = b),
      (l.getOrgAdminRosterUploadBlockerMessage = v),
      (l.getOrgAdminRosterUploadSuccessMessage = S),
      (l.getOrgAdminRosterUploadProgressLabel = R),
      (l.formatOrgAdminRosterUploadPhone = k));
  },
  226,
);
