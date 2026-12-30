__d(
  "WAWebOrgAdminRosterUploadText",
  [
    "fbt",
    "WAWebFbtIntlList",
    "WAWebOrgAdminGroupCandidate",
    "WAWebOrgAdminMemberTagOptions",
    "WAWebOrgAdminRosterCSVParser",
    "WAWebPhoneUtils",
    "intlNumUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = e || (e = o("react")),
      c = 4;
    function d(e, t) {
      return f([
        t
          ? s._(/*BTDS*/ "", [
              s._param(
                "row number",
                r("intlNumUtils").formatNumber(e.rowNumber),
              ),
            ])
          : null,
        e.emailText,
        t || !e.isPhoneSkipped ? x(e) : null,
        e.memberTag,
        e.secondaryMemberTag,
      ]);
    }
    d.displayName = d.name + " [from " + i.id + "]";
    function m() {
      return s._(/*BTDS*/ "");
    }
    function p(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _() {
      return s._(/*BTDS*/ "");
    }
    function f(e) {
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
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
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
        h(e),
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
    function h(e) {
      var t = e.notImported;
      return t > 0 ? y(t) : null;
    }
    function y(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    y.displayName = y.name + " [from " + i.id + "]";
    function C(e) {
      var t = r("WAWebFbtIntlList")(
          e.slice(0, c).map(function (e, t) {
            return u.jsx("bdi", { children: e }, t);
          }),
          "NONE",
          "COMMA",
        ),
        n = e.length - c;
      return n > 0
        ? s._(/*BTDS*/ "", [
            s._plural(n, "number"),
            s._param("column names", t),
          ])
        : s._(/*BTDS*/ "", [s._plural(e.length), s._param("column names", t)]);
    }
    function b(e, t, n) {
      return e.removed + e.updated > 0 || (t ? e.notImported > 0 : n)
        ? g(e)
        : t
          ? null
          : s._(/*BTDS*/ "").toString();
    }
    function v(e, t) {
      return e.removed > 0 && t > 0
        ? g(babelHelpers.extends({}, e, { notImported: 0, skippedPhones: 0 }))
        : null;
    }
    function S(e, t) {
      return e === 0
        ? null
        : t > 0
          ? s._(/*BTDS*/ "", [s._plural(t, "number")]).toString()
          : s._(/*BTDS*/ "").toString();
    }
    function R(e, t) {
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
    function L(e, t) {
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
    function E(e, t, n, r) {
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
          h(e),
          n > 0 ? s._(/*BTDS*/ "", [s._plural(n, "number")]) : null,
        ]
          .filter(Boolean)
          .map(function (e) {
            return e.toString();
          })
          .join(" \xB7 ")
      );
    }
    function k(e, t) {
      var n = e.done,
        o = e.total,
        a = e.type;
      return t
        ? a === "invites"
          ? T(n, o)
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
        : I(o, a);
    }
    k.displayName = k.name + " [from " + i.id + "]";
    function I(e, t) {
      return t === "invites"
        ? s._(/*BTDS*/ "", [s._plural(e, "invite count")])
        : s._(/*BTDS*/ "", [s._plural(e, "change count")]);
    }
    function T(e, t) {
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
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e) {
      var t = o(
        "WAWebOrgAdminGroupCandidate",
      ).normalizeOrgAdminRosterPhoneNumber(e);
      return t == null ? e : o("WAWebPhoneUtils").formatPhone(t);
    }
    function x(e) {
      var t = e.phone,
        n = e.phoneText;
      return t == null ? n : D(t);
    }
    ((l.getOrgAdminRosterUploadRowDetail = d),
      (l.getOrgAdminRosterUploadRepeatedStatus = m),
      (l.getOrgAdminRosterUploadRepeatedText = p),
      (l.getOrgAdminRosterUploadDownloadLabel = _),
      (l.joinOrgAdminRosterUploadValues = f),
      (l.getOrgAdminRosterUploadSummary = g),
      (l.getOrgAdminRosterUploadNotImportedText = y),
      (l.getOrgAdminRosterUploadSkippedColumnsText = C),
      (l.getOrgAdminRosterUploadReviewFootnote = b),
      (l.getOrgAdminRosterUploadRemovalFootnote = v),
      (l.getOrgAdminRosterUploadInviteFootnote = S),
      (l.getOrgAdminRosterUploadMissingFieldMessage = R),
      (l.getOrgAdminRosterUploadBlockerMessage = L),
      (l.getOrgAdminRosterUploadSuccessMessage = E),
      (l.getOrgAdminRosterUploadProgressLabel = k),
      (l.formatOrgAdminRosterUploadPhone = D));
  },
  226,
);
