__d(
  "WAWebFormatChangeUsernameTemplateText",
  [
    "fbt",
    "WALogger",
    "WAWebContactCollection",
    "WAWebFrontendContactGetters",
    "WAWebFrontendMsgGetters",
    "WAWebLidMigrationUtils",
    "WAWebWamEnumOppositeVisibleIdentificationType",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWidFormat",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = function (t) {
        var e = t.newUsername,
          n = t.phoneNumber;
        return s._(/*BTDS*/ "", [
          s._param("phoneNumber", n),
          s._param("newUsername", e.toString()),
        ]);
      },
      m = function (t) {
        var e = t.newUsername,
          n = t.savedName;
        return s._(/*BTDS*/ "", [
          s._param("contactName", n),
          s._param("newUsername", e.toString()),
        ]);
      },
      p = function (t) {
        var e = t.newUsername,
          n = t.oldUsername;
        return s._(/*BTDS*/ "", [
          s._param("oldUsername", n),
          s._param("newUsername", e.toString()),
        ]);
      },
      _ = function (t) {
        var e = t.newUsername,
          n = t.savedName;
        return s._(/*BTDS*/ "", [
          s._param("contactName", n),
          s._param("newUsername", e.toString()),
        ]);
      },
      f = function (t) {
        var e = t.oldUsername;
        return s._(/*BTDS*/ "", [s._param("oldUsername", e)]);
      },
      g = function (t) {
        var e = t.savedName;
        return s._(/*BTDS*/ "", [s._param("contactName", e)]);
      },
      h = function (t) {
        var e = t.newUsername;
        return s._(/*BTDS*/ "", [s._param("newUsername", e.toString())]);
      },
      y = function (t) {
        var e = t.newUsername;
        return s._(/*BTDS*/ "", [s._param("newUsername", e.toString())]);
      },
      C = function (t) {
        var e = t.newUsername;
        return s._(/*BTDS*/ "", [s._param("newUsername", e.toString())]);
      },
      b = function (t) {
        var e = t.oldUsername;
        return s._(/*BTDS*/ "");
      },
      v = {
        oneOnOne_noSavedName_noPhoneNumber_created_consumer: h,
        oneOnOne_noSavedName_phoneNumber_created_consumer: d,
        oneOnOne_savedName_noPhoneNumber_created_consumer: m,
        oneOnOne_savedName_phoneNumber_created_consumer: m,
        oneOnOne_noSavedName_noPhoneNumber_updated_consumer: p,
        oneOnOne_noSavedName_phoneNumber_updated_consumer: p,
        oneOnOne_savedName_noPhoneNumber_updated_consumer: _,
        oneOnOne_savedName_phoneNumber_updated_consumer: _,
        oneOnOne_noSavedName_noPhoneNumber_deleted_consumer: f,
        oneOnOne_noSavedName_phoneNumber_deleted_consumer: f,
        oneOnOne_savedName_noPhoneNumber_deleted_consumer: g,
        oneOnOne_savedName_phoneNumber_deleted_consumer: g,
        group_noSavedName_noPhoneNumber_created_consumer: y,
        group_noSavedName_phoneNumber_created_consumer: d,
        group_savedName_noPhoneNumber_created_consumer: m,
        group_savedName_phoneNumber_created_consumer: m,
        group_noSavedName_noPhoneNumber_updated_consumer: p,
        group_noSavedName_phoneNumber_updated_consumer: p,
        group_savedName_noPhoneNumber_updated_consumer: _,
        group_savedName_phoneNumber_updated_consumer: _,
        group_noSavedName_noPhoneNumber_deleted_consumer: f,
        group_noSavedName_phoneNumber_deleted_consumer: f,
        group_savedName_noPhoneNumber_deleted_consumer: g,
        group_savedName_phoneNumber_deleted_consumer: g,
        oneOnOne_noSavedName_noPhoneNumber_created_business: C,
        oneOnOne_noSavedName_phoneNumber_created_business: d,
        oneOnOne_savedName_noPhoneNumber_created_business: m,
        oneOnOne_savedName_phoneNumber_created_business: m,
        oneOnOne_noSavedName_noPhoneNumber_updated_business: p,
        oneOnOne_noSavedName_phoneNumber_updated_business: p,
        oneOnOne_savedName_noPhoneNumber_updated_business: _,
        oneOnOne_savedName_phoneNumber_updated_business: _,
        oneOnOne_noSavedName_noPhoneNumber_deleted_business: b,
        oneOnOne_noSavedName_phoneNumber_deleted_business: f,
        oneOnOne_savedName_noPhoneNumber_deleted_business: g,
        oneOnOne_savedName_phoneNumber_deleted_business: g,
        group_noSavedName_noPhoneNumber_created_business: y,
        group_noSavedName_phoneNumber_created_business: d,
        group_savedName_noPhoneNumber_created_business: m,
        group_savedName_phoneNumber_created_business: m,
        group_noSavedName_noPhoneNumber_updated_business: p,
        group_noSavedName_phoneNumber_updated_business: p,
        group_savedName_noPhoneNumber_updated_business: _,
        group_savedName_phoneNumber_updated_business: _,
        group_noSavedName_noPhoneNumber_deleted_business: f,
        group_noSavedName_phoneNumber_deleted_business: f,
        group_savedName_noPhoneNumber_deleted_business: g,
        group_savedName_phoneNumber_deleted_business: g,
      };
    function S(t) {
      if (t.templateParams.length === 1)
        return s._(/*BTDS*/ "", [
          s._param("newUsername", t.templateParams[0].toString()),
        ]);
      var n = t.templateParams[1];
      if (typeof n != "string")
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[formatChangeUsernameTemplateText] invalid newUsername",
                ])),
            )
            .sendLogs(
              "formatChangeUsernameTemplateText-newUsername-not-a-string",
            ),
          ""
        );
      var a = t.templateParams[0];
      if (typeof a != "string")
        return (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[formatChangeUsernameTemplateText] invalid oldUsername",
                ])),
            )
            .sendLogs(
              "formatChangeUsernameTemplateText-oldUsername-not-a-string",
            ),
          ""
        );
      var i = a === "",
        l = n === "",
        d = o("WAWebFrontendMsgGetters").getChat(t),
        m = r("WAWebWid").isGroup(d.id),
        p = t.templateParams[2];
      if (p == null) return "";
      var _ = o("WAWebWidFactory").createUserWidOrThrow(p.toString()),
        f = o("WAWebContactCollection").ContactCollection.gadd(_, {
          silent: !0,
        }),
        g = R(f),
        h = o("WAWebWidFormat").widToFormattedUser(
          o("WAWebLidMigrationUtils").toPn(_),
        ),
        y = m ? "group" : "oneOnOne",
        C = r("isStringNullOrEmpty")(g) ? "noSavedName" : "savedName",
        b = r("isStringNullOrEmpty")(h) ? "noPhoneNumber" : "phoneNumber",
        S;
      i ? (S = "created") : l ? (S = "deleted") : (S = "updated");
      var L = f != null && f.isBusiness ? "business" : "consumer",
        E = y + "_" + C + "_" + b + "_" + S + "_" + L,
        k = v[E];
      if (k == null)
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[formatChangeUsernameTemplateText] invalid lookupKey ",
                  "",
                ])),
              E,
            )
            .sendLogs("formatChangeUsernameTemplateText-lookupKey-not-valid"),
          ""
        );
      var I = k({
        newUsername: n,
        savedName: g != null ? g : "",
        oldUsername: a != null ? a : "",
        phoneNumber: h,
      });
      return I;
    }
    function R(e) {
      var t = o(
        "WAWebFrontendContactGetters",
      ).getFormattedSavedNameOrPushnameWithType(e);
      return t != null &&
        t.type ===
          o("WAWebWamEnumOppositeVisibleIdentificationType")
            .OPPOSITE_VISIBLE_IDENTIFICATION_TYPE.SAVED_CONTACT_NAME
        ? t.displayName
        : o("WAWebFrontendContactGetters").getShownMemberName(e);
    }
    l.default = S;
  },
  226,
);
