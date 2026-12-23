__d(
  "WAWebBorderlessQuoteMentions",
  [
    "WABidi",
    "WAWebContactGetters",
    "WAWebFormat",
    "WAWebFormatConfiguration",
    "WAWebFormatMutator",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebGroupMentionFormatMutator",
    "WAWebMentionDisplayName",
    "WAWebMentionFormatMutator",
    "WAWebOrgMemberLidEligibility",
    "WAWebQuotedMsgUtils",
    "WAWebTextMentionFormatMutator",
    "WAWebUnformatSerializer",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n, r, a, i, l) {
      if ((t == null && n == null) || e.isViewOnce === !0) return null;
      if (!o("WAWebQuotedMsgUtils").quotedMsgShowsFormattedText(e.safe()))
        return s(e, t, n) ? "legacy" : null;
      var u = t != null ? Object.values(t) : [];
      return u.some(function (e) {
        return S(e, r).isPlaceholder || (a && R(e));
      })
        ? "legacy"
        : { groupMentions: n, groupMetadata: r, mentions: t };
    }
    function s(e, t, n) {
      var r = o("WAWebQuotedMsgUtils").formatQuotedMsg(e.safe()).toString();
      return d(t, n).some(function (e) {
        return r.includes(e);
      });
    }
    function u(e, t) {
      var n,
        a = o("WAWebQuotedMsgUtils")
          .getQuotedMsgFormattedText(e.safe())
          .toString(),
        i = r("WAWebFormat")(a, m(t), r("WAWebUnformatSerializer")),
        l = o("WAWebFrontendMsgGetters").getIsRTL(e) ? "rtl" : "ltr",
        s = (n = o("WABidi").bidiDir(c(a, t))) != null ? n : "ltr";
      return o("WABidi").bidiDir(i) === l && s === l
        ? i
        : "" + C[l] + b[s] + i + y;
    }
    function c(e, t) {
      var n = t.groupMentions,
        r = t.mentions;
      return d(r, n).reduce(function (e, t) {
        return e.replaceAll(t, "");
      }, e);
    }
    function d(e, t) {
      return [].concat(
        Object.keys(e != null ? e : {}),
        Object.keys(t != null ? t : {}),
      );
    }
    function m(e) {
      var t = e.groupMentions,
        n = e.groupMetadata,
        a = e.mentions;
      return o("WAWebFormatConfiguration")
        .Unformat({})
        .map(function (e) {
          return e.map(function (e) {
            var i = e[0],
              l = e[1];
            return i === r("WAWebTextMentionFormatMutator")
              ? [
                  p,
                  babelHelpers.extends({}, l, {
                    groupMetadata: n,
                    mentions: a,
                  }),
                ]
              : i === o("WAWebGroupMentionFormatMutator").GroupMention
                ? [
                    p,
                    babelHelpers.extends({}, l, {
                      groupMentions: t,
                      isGroupMention: !0,
                    }),
                  ]
                : [i, l];
          });
        });
    }
    var p = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (
        babelHelpers.inheritsLoose(t, e),
        (t.match = function (t, n) {
          return n == null
            ? []
            : n.isGroupMention === !0
              ? _.match(t, { groupMentions: n.groupMentions }).map(
                  function (e) {
                    var t = e[0],
                      n = e[1],
                      r = e[2],
                      o = e[3],
                      a = e[4].groupSubject;
                    return [t, n, r, o, v(a != null ? a : "")];
                  },
                )
              : r("WAWebMentionFormatMutator")
                  .match(t, { mentions: n.mentions })
                  .map(function (e) {
                    var t = e[0],
                      r = e[1],
                      o = e[2],
                      a = e[3],
                      i = e[4].contact;
                    return [t, r, o, a, v(S(i, n.groupMetadata).text)];
                  });
        }),
        t
      );
    })(r("WAWebFormatMutator"));
    ((p.compatibility = !0),
      (p.format = !1),
      (p.mutates = !0),
      (p.mutate = function (e, t) {
        return t;
      }));
    var _ = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WAWebGroupMentionFormatMutator").GroupMention),
      f = "\u2068",
      g = "\u2066",
      h = "\u2067",
      y = "\u2069",
      C = { ltr: "\u200E", rtl: "\u200F" },
      b = { ltr: g, rtl: h };
    function v(e) {
      var t = e.startsWith("@") ? e.slice(1) : e,
        n = (function (e) {
          if (e === "ltr") return g;
          if (e === "rtl") return h;
          if (e === void 0) return f;
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(o("WABidi").bidiDir(t));
      return f + "@" + n + t + y + y;
    }
    function S(e, t) {
      var n = o("WAWebFrontendContactGetters").getDisplayName(e),
        r = o("WAWebFrontendContactGetters").getDisplayNameType(e);
      if (o("WAWebMentionDisplayName").usesShortNameMentions(t)) {
        var a = o("WAWebContactGetters").getShortName(e);
        return o("WAWebMentionDisplayName").getShortNameMentionDisplayName({
          displayName: n,
          displayNameType: r,
          shortName: a,
          useShortName: t.hasUniqueShortNameMentionFor({
            isMyContact: o("WAWebFrontendContactGetters").getIsMyContact(e),
            shortName: a,
          }),
        });
      }
      return o("WAWebMentionDisplayName").getTextMentionDisplayName({
        displayName: n,
        displayNameType: r,
        formattedName: o("WAWebFrontendContactGetters").getFormattedName(e),
        formattedUsernameOrPhone: o(
          "WAWebFrontendContactGetters",
        ).getFormattedUsernameOrPhone(e),
        notifyName: o("WAWebContactGetters").getNotifyName(e),
      });
    }
    function R(e) {
      var t = o("WAWebOrgMemberLidEligibility").getWAWebOrgMemberLid(e.id);
      return (
        t != null &&
        !o("WAWebUserUtils").isMeAccount(t) &&
        !t.isAiHub() &&
        !o("WAWebFrontendContactGetters").getIsMyContact(e) &&
        o("WAWebFrontendContactGetters").getOrgPrimaryId(e) == null
      );
    }
    ((l.getQuoteMentions = e), (l.formatQuoteTextWithMentions = u));
  },
  98,
);
