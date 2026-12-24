__d(
  "WAWebFormatLinkNotification",
  [
    "fbt",
    "WALogger",
    "WAWebChatLockState",
    "WAWebEmojiText.react",
    "WAWebFormatParticipantNames",
    "WAWebPairList",
    "WAWebStringsWithMultiplePluralParts",
    "WAWebUserUtils",
    "WAWebWid",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S = v || (v = o("react")),
      R = function (t) {
        return t instanceof r("WAWebWid") && o("WAWebUserUtils").isMeAccount(t);
      };
    function L(e) {
      return !e;
    }
    function E(e) {
      var t = e.author,
        n = e.subject,
        r = e.subtype,
        o = e.templateParams;
      return k({
        author: t,
        clickable: !1,
        subject: n,
        subtype: r,
        templateParams: o,
      });
    }
    function k(t) {
      var n = t.asString,
        r = t.author,
        a = t.clickable,
        i = t.subject,
        l = t.subtype,
        s = t.templateParams,
        u = n != null ? n : !a,
        c = r
          ? o("WAWebFormatParticipantNames").getFormattedName({
              clickable: a,
              jid: r,
              subtype: l,
            })
          : null,
        d = i
          ? o("WAWebFormatParticipantNames").getFormattedName({
              clickable: a,
              jid: i,
            })
          : null;
      switch (l) {
        case "parent_group_link":
          return A(s, a, r, c, u);
        case "sibling_group_link":
          return F(s, a, r, c, l, u);
        case "sub_group_link":
          break;
        case "parent_group_unlink":
          return w(s, a, r, c, u);
        case "integrity_parent_group_unlink":
          return M(s, a, u);
        case "delete_parent_group_unlink":
        case "delete_parent_group":
          return N(s, c, r, a, u);
        case "sibling_group_unlink":
          return O(s, a, r, c, u);
        case "sub_group_unlink":
          break;
        case "community_create":
          return U(s, a, r, c, u);
        case "linked_group_join":
          return V(i, d);
        case "auto_add":
        case "default_sub_group_admin_add":
          return H(s, a, c, u);
        case "invite_auto_add":
          return G(s, a, i, d, u);
        default:
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "wa:formatLinkNotification:unknown message subtype: ",
                "",
              ])),
            l,
          );
          break;
      }
    }
    function I(e) {
      return s._(/*BTDS*/ "", [s._param("community_name", e)]);
    }
    I.displayName = I.name + " [from " + i.id + "]";
    function T() {
      return s._(/*BTDS*/ "");
    }
    T.displayName = T.name + " [from " + i.id + "]";
    function D(e, t) {
      return s._(/*BTDS*/ "", [
        s._param("author", e),
        s._param("community_name", t),
      ]);
    }
    D.displayName = D.name + " [from " + i.id + "]";
    function x(e) {
      return s._(/*BTDS*/ "", [s._param("author", e)]);
    }
    x.displayName = x.name + " [from " + i.id + "]";
    function $(e) {
      return s._(/*BTDS*/ "", [s._param("community_name", e)]);
    }
    $.displayName = $.name + " [from " + i.id + "]";
    function P() {
      return s._(/*BTDS*/ "");
    }
    P.displayName = P.name + " [from " + i.id + "]";
    function N(e, t, n, r, a) {
      var i,
        l = e[0];
      return (
        l != null &&
          typeof l == "string" &&
          !L(l) &&
          (i = o(
            "WAWebFormatParticipantNames",
          ).getClickableDeactivatedCommunityName(l, r)),
        i != null && t != null
          ? R(n)
            ? (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "generateDeleteParentGroupNotification: deactivate, isMe",
                  ])),
              ),
              s._(/*BTDS*/ "", [
                s._param(
                  "community",
                  o(
                    "WAWebFormatParticipantNames",
                  ).getCommunityNameInQuotationMarks(i, a),
                ),
              ]))
            : (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "generateDeleteParentGroupNotification: deactivate, !isMe",
                  ])),
              ),
              s._(/*BTDS*/ "", [
                s._param("author", t),
                s._param(
                  "community",
                  o(
                    "WAWebFormatParticipantNames",
                  ).getCommunityNameInQuotationMarks(i, a),
                ),
              ]))
          : R(n)
            ? s._(/*BTDS*/ "")
            : t != null
              ? s._(/*BTDS*/ "", [s._param("author", t)])
              : s._(/*BTDS*/ "")
      );
    }
    N.displayName = N.name + " [from " + i.id + "]";
    function M(e, t, n) {
      var r = o(
        "WAWebFormatParticipantNames",
      ).getClickableIntegrityDeactivateCommunityName({
        asString: !0,
        clickable: t,
        communityName: e[1],
        jid: e[0],
      });
      return r != null
        ? (o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "generateIntegrityParentGroupUnlinkNotification",
              ])),
          ),
          s._(/*BTDS*/ "", [
            s._param(
              "community",
              o("WAWebFormatParticipantNames").getCommunityNameInQuotationMarks(
                r,
                n,
              ),
            ),
          ]))
        : s._(/*BTDS*/ "");
    }
    M.displayName = M.name + " [from " + i.id + "]";
    function w(e, t, n, r, a) {
      var i = babelHelpers.arrayLikeToArray(e).slice(0),
        l = o(
          "WAWebFormatParticipantNames",
        ).getFormattedCommunityNameWithAlternative({
          jid: i[0],
          asString: a,
          clickable: t,
          alternativeStringName: i[1],
        });
      return l != null && R(n)
        ? (o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "generateParentGroupUnlinkNotification, I am author",
              ])),
          ),
          s._(/*BTDS*/ "", [
            s._param(
              "community",
              o("WAWebFormatParticipantNames").getCommunityNameInQuotationMarks(
                l,
                a,
              ),
            ),
          ]))
        : l == null && R(n)
          ? s._(/*BTDS*/ "")
          : l != null && n != null
            ? (o("WALogger").LOG(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "generateParentGroupUnlinkNotification, I am not author",
                  ])),
              ),
              s._(/*BTDS*/ "", [
                s._param("author", r),
                s._param(
                  "community",
                  o(
                    "WAWebFormatParticipantNames",
                  ).getCommunityNameInQuotationMarks(l, a),
                ),
              ]))
            : l != null && n == null
              ? (o("WALogger").LOG(
                  _ ||
                    (_ = babelHelpers.taggedTemplateLiteralLoose([
                      "generateParentGroupUnlinkNotification, no author",
                    ])),
                ),
                s._(/*BTDS*/ "", [
                  s._param(
                    "community",
                    o(
                      "WAWebFormatParticipantNames",
                    ).getCommunityNameInQuotationMarks(l, a),
                  ),
                ]))
              : l == null && n != null
                ? s._(/*BTDS*/ "", [s._param("author", r)])
                : s._(/*BTDS*/ "");
    }
    w.displayName = w.name + " [from " + i.id + "]";
    function A(e, t, n, r, a) {
      var i = o(
        "WAWebFormatParticipantNames",
      ).getFormattedCommunityNameWithAlternative({
        jid: e[0],
        asString: a,
        clickable: t,
        alternativeStringName: e[1],
      });
      return !L(i) && R(n)
        ? (o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "generateParentGroupLinkNotification, I am author",
              ])),
          ),
          s._(/*BTDS*/ "", [
            s._param(
              "community",
              o("WAWebFormatParticipantNames").getCommunityNameInQuotationMarks(
                i,
                a,
              ),
            ),
          ]))
        : L(i) && R(n)
          ? s._(/*BTDS*/ "")
          : !L(i) && n != null
            ? (o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "generateParentGroupLinkNotification, I am not author",
                  ])),
              ),
              s._(/*BTDS*/ "", [
                s._param("author", r),
                s._param(
                  "community",
                  o(
                    "WAWebFormatParticipantNames",
                  ).getCommunityNameInQuotationMarks(i, a),
                ),
              ]))
            : !L(i) && n == null
              ? (o("WALogger").LOG(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "generateParentGroupLinkNotification, no author",
                    ])),
                ),
                s._(/*BTDS*/ "", [
                  s._param(
                    "community",
                    o(
                      "WAWebFormatParticipantNames",
                    ).getCommunityNameInQuotationMarks(i, a),
                  ),
                ]))
              : L(i) && n != null
                ? s._(/*BTDS*/ "", [s._param("author", r)])
                : s._(/*BTDS*/ "");
    }
    A.displayName = A.name + " [from " + i.id + "]";
    function F(e, t, n, r, a, i) {
      var l = babelHelpers.arrayLikeToArray(e).slice(0),
        u = W(l)
          ? null
          : o("WAWebFormatParticipantNames").getFormattedGroupListForCommunity({
              asString: i,
              clickable: t,
              groups: l,
              subtype: a,
            }),
        c = o("WAWebPairList").unFlattenPairList(l).length;
      return n != null && !R(n)
        ? u == null
          ? s._(/*BTDS*/ "", [s._plural(c, "count"), s._param("author", r)])
          : s._(/*BTDS*/ "", [
              s._plural(c),
              s._param("author", r),
              s._param("groups", u),
            ])
        : u == null
          ? s._(/*BTDS*/ "", [s._plural(c, "count")])
          : i
            ? o(
                "WAWebStringsWithMultiplePluralParts",
              ).getCommunityGroupsAddedString({ formattedNames: u }, c)
            : o(
                "WAWebStringsWithMultiplePluralParts",
              ).getCommunityGroupsAddedStringComponent(
                { formattedNames: u, count: c },
                c,
              );
    }
    function O(e, t, n, r, a) {
      var i = babelHelpers.arrayLikeToArray(e).slice(0),
        l = W(i)
          ? null
          : o("WAWebFormatParticipantNames").getFormattedGroupListForCommunity({
              asString: a,
              clickable: t,
              groups: i,
            }),
        u = o("WAWebPairList").unFlattenPairList(i).length;
      return n != null && !R(n)
        ? l == null
          ? s._(/*BTDS*/ "", [s._plural(u, "count"), s._param("author", r)])
          : s._(/*BTDS*/ "", [
              s._plural(u),
              s._param("author", r),
              s._param("groups", l),
            ])
        : l == null
          ? s._(/*BTDS*/ "", [s._plural(u, "count")])
          : a
            ? o(
                "WAWebStringsWithMultiplePluralParts",
              ).getCommunityGroupsRemovedString({ formattedNames: l }, u)
            : o(
                "WAWebStringsWithMultiplePluralParts",
              ).getCommunityGroupsRemovedStringComponent(
                { formattedNames: l, count: u },
                u,
              );
    }
    function B(e, t) {
      return t == null ||
        (e !== "sibling_group_link" && e !== "sibling_group_unlink")
        ? null
        : q(t);
    }
    function W(e) {
      return q(e).some(o("WAWebChatLockState").isChatHiddenByLock);
    }
    function q(e) {
      return e.filter(function (e, t) {
        return t % 2 === 0;
      });
    }
    function U(e, t, n, r, a) {
      var i = o(
        "WAWebFormatParticipantNames",
      ).getFormattedCommunityNameWithAlternative({
        jid: e[0],
        asString: a,
        clickable: t,
        alternativeStringName: e[1],
      });
      return L(i)
        ? r != null
          ? x(r)
          : R(n)
            ? T()
            : P()
        : R(n)
          ? I(i)
          : r != null
            ? D(r, i)
            : $(i);
    }
    function V(e, t) {
      return R(e)
        ? s._(/*BTDS*/ "")
        : s._(/*BTDS*/ "", [s._param("author", t)]);
    }
    V.displayName = V.name + " [from " + i.id + "]";
    function H(e, t, n, r) {
      if (e && e.length >= 2) {
        var a = o(
          "WAWebFormatParticipantNames",
        ).getFormattedCommunityNameWithAlternative({
          jid: e[0],
          asString: r,
          clickable: t,
          alternativeStringName: e[1],
        });
        return L(a)
          ? s._(/*BTDS*/ "", [s._param("author", n)])
          : (o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "generateAddNotification",
                ])),
            ),
            s._(/*BTDS*/ "", [
              s._param("author", n),
              s._param(
                "community",
                o(
                  "WAWebFormatParticipantNames",
                ).getCommunityNameInQuotationMarks(a, r),
              ),
            ]));
      }
      return s._(/*BTDS*/ "", [s._param("author", n)]);
    }
    H.displayName = H.name + " [from " + i.id + "]";
    function G(e, t, n, r, a) {
      var i,
        l = !1;
      return (
        e &&
          e.length >= 3 &&
          ((i = o("WAWebFormatParticipantNames").getFormattedNameIfExists(
            e[0],
            a,
            void 0,
            t,
          )),
          i == null &&
            (i =
              a || L(e[1])
                ? e[1]
                : S.jsx(o("WAWebEmojiText.react").EmojiText, { text: e[1] })),
          o("WAWebChatLockState").canShowChatName(e[0]) || (i = null),
          (l = e[2] === "true")),
        l
          ? R(n)
            ? L(i)
              ? s._(/*BTDS*/ "")
              : (o("WALogger").LOG(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "generateInviteAutoAddNotification: isMe, hasSubgroup",
                    ])),
                ),
                s._(/*BTDS*/ "", [
                  s._param(
                    "group-name",
                    o(
                      "WAWebFormatParticipantNames",
                    ).getCommunityNameInQuotationMarks(i, a),
                  ),
                ]))
            : s._(/*BTDS*/ "", [s._param("user_name", r)])
          : R(n)
            ? L(i)
              ? s._(/*BTDS*/ "")
              : (o("WALogger").LOG(
                  C ||
                    (C = babelHelpers.taggedTemplateLiteralLoose([
                      "generateInviteAutoAddNotification: isMe, !inCommunity",
                    ])),
                ),
                s._(/*BTDS*/ "", [
                  s._param(
                    "group-name",
                    o(
                      "WAWebFormatParticipantNames",
                    ).getCommunityNameInQuotationMarks(i, a),
                  ),
                ]))
            : s._(/*BTDS*/ "", [s._param("user_name", r)])
      );
    }
    ((G.displayName = G.name + " [from " + i.id + "]"),
      (l.formatLinkNotifAsFbt = E),
      (l.formatLinkNotification = k),
      (l.getGroupIdsNamedBySiblingNotice = B));
  },
  226,
);
