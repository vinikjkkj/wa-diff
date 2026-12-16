__d(
  "WAWebContactInfoSecondaryTitle",
  [
    "fbt",
    "WAWebChatContactUtils",
    "WAWebFrontendContactGetters",
    "WAWebUsernameGatingUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "WAWebWid",
    "WAWebWidFormat",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e = ["hidePhoneNumber"],
      u = new Set([
        o("WAWebWamEnumOppositeVisibleIdentificationType")
          .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER,
        o("WAWebWamEnumOppositeVisibleIdentificationType")
          .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.MASKED_PHONE_NUMBER,
      ]);
    function c(t) {
      var n = t.hidePhoneNumber,
        r = babelHelpers.objectWithoutPropertiesLoose(t, e),
        o = d(r);
      return n && u.has(o.type) ? m(r.notifyName) : o;
    }
    function d(e) {
      var t = e.formattedUserAndType,
        n = e.formattedUsernameOrPhoneAndType,
        a = e.id,
        i = e.isMyContact,
        l = e.name,
        u = e.notifyName,
        c = e.phoneNumberContact;
      if (r("WAWebWid").isPSA(a)) {
        var d = s._(/*BTDS*/ "");
        return {
          title: d,
          type: o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.VERIFIED_BUSINESS_NAME,
        };
      }
      if (o("WAWebUsernameGatingUtils").usernameDisplayedEnabled())
        e: {
          if (
            t.type ===
              o("WAWebWamEnumOppositeVisibleIdentificationType")
                .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER ||
            t.type ===
              o("WAWebWamEnumOppositeVisibleIdentificationType")
                .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.MASKED_PHONE_NUMBER ||
            t.type ===
              o("WAWebWamEnumOppositeVisibleIdentificationType")
                .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.USERNAME
          )
            break e;
          {
            var m = n.displayName,
              p = n.type;
            return m === l
              ? { title: null, type: null }
              : { title: m, type: p };
          }
        }
      else {
        if (!a.isLid() && i)
          return {
            title: o("WAWebWidFormat").widToFormattedUser(a),
            type: o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER,
          };
        if (
          a.isLid() &&
          c != null &&
          o("WAWebFrontendContactGetters").getIsMyContact(c)
        )
          return {
            title: o("WAWebWidFormat").widToFormattedUser(c.id),
            type: o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PHONE_NUMBER,
          };
      }
      return u != null
        ? {
            title: "~" + u,
            type: o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PUSHNAME,
          }
        : { title: null, type: null };
    }
    function m(e) {
      var t = o("WAWebChatContactUtils").getFormattedNotifyName(e, !1);
      return t === ""
        ? { title: null, type: null }
        : {
            title: t,
            type: o("WAWebWamEnumOppositeVisibleIdentificationType")
              .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.PUSHNAME,
          };
    }
    l.getContactSecondaryTitle = c;
  },
  226,
);
