__d(
  "WAWebDeleteContactAction",
  [
    "WALogger",
    "WAWebBackendErrors",
    "WAWebContactCollection",
    "WAWebContactDeltaSyncJob",
    "WAWebContactEditSync",
    "WAWebContactSyncApi",
    "WAWebContactSyncErrorCodes",
    "WAWebContactSyncLogger",
    "WAWebContactSyncUtils",
    "WAWebContactUtils",
    "WAWebFrontendContactGetters",
    "WAWebHandleUsernameSync",
    "WAWebNetworkStatus",
    "WAWebSaveContactAction",
    "WAWebUsernameTypes",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h;
    async function y(t) {
      if (!r("WAWebNetworkStatus").online)
        throw new (o("WAWebSaveContactAction").NetworkUnavailable)();
      var n = t.phoneNumber || t.lid,
        a = [{ type: "delete", contact: n }],
        i = await o("WAWebContactDeltaSyncJob").syncContactDeltaViaMex(a, {
          context: "MANUAL",
          requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
            .CONTACT_MUTATION_CONTACT_DELETE,
          clientErrorCode: o("WAWebContactSyncErrorCodes").DELETE_CONTACT,
        });
      i || (await v(a));
      var l = o("WAWebContactCollection").ContactCollection.get(n);
      if (!l || !o("WAWebFrontendContactGetters").getIsMyContact(l)) {
        o("WALogger").ERROR(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "[deleteContactAction] Contact is already deleted",
            ])),
        );
        return;
      }
      if ((o("WAWebContactUtils").setContactNotMine(l), t.lid)) {
        var u = t.lid,
          c = o("WAWebUsernameTypes").asMaybeUsername(t.username);
        if (c == null) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactAction] LID delete missing username",
                ])),
            )
            .sendLogs("delete-contact-lid-missing-username");
          return;
        }
        await o("WAWebSaveContactAction").runOrSendClientErrorLogs(
          "companion-contact-client-error-delete-syncd-send-username-contact-delete",
          function () {
            return o("WAWebContactEditSync").sendUsernameContactDelete(u, c);
          },
        );
      } else {
        var d = t.phoneNumber;
        await o("WAWebSaveContactAction").runOrSendClientErrorLogs(
          "companion-contact-client-error-delete-syncd-send-contact-delete",
          function () {
            return o("WAWebContactEditSync").sendContactDelete(d);
          },
        );
      }
    }
    async function C(e) {
      if (!r("WAWebNetworkStatus").online)
        throw new (o("WAWebSaveContactAction").NetworkUnavailable)();
      var t = e.map(b),
        n = t.map(function (e) {
          return { type: "delete", contact: e };
        }),
        a = await o("WAWebContactDeltaSyncJob").syncContactDeltaViaMex(n, {
          context: "MANUAL",
          requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
            .CONTACT_MUTATION_CONTACT_DELETE,
          clientErrorCode: o("WAWebContactSyncErrorCodes").DELETE_CONTACT_BATCH,
        });
      a || (await S(n));
      var i = [],
        l = 0,
        s = t.filter(function (e) {
          var t = o("WAWebContactCollection").ContactCollection.get(e);
          return !t || !o("WAWebFrontendContactGetters").getIsMyContact(t)
            ? (l++, i.length < 3 && i.push(e), !1)
            : (o("WAWebContactUtils").setContactNotMine(t), !0);
        });
      (l > 0 &&
        o("WALogger").ERROR(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[deleteContactBatchAction] ",
              " contacts are already deleted => ",
              "",
            ])),
          l,
          i,
        ),
        s.length > 0 &&
          (await o("WAWebSaveContactAction").runOrSendClientErrorLogs(
            "companion-contact-client-error-delete-batch-syncd-send-contact-delete",
            function () {
              return o("WAWebContactEditSync").sendContactDeleteBatch(s);
            },
          )));
    }
    function b(e) {
      try {
        return o("WAWebWidFactory").createUserWidOrThrow(e + "@c.us");
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactBatchAction] companion-contact-client-error-delete-batch-create-user-wid",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(
              "companion-contact-client-error-delete-batch-create-user-wid",
            ),
          e
        );
      }
    }
    async function v(e) {
      var t,
        n,
        a,
        i = await o("WAWebContactSyncUtils").constructUsyncDeltaQuery(e),
        l = (a = o(
          "WAWebContactSyncLogger",
        )).contactSyncLogger.createEventContext({
          syncType: a.getSyncTypeString("interactive", "delta"),
          requestOrigin: a.SYNC_REQUEST_ORIGIN.CONTACT_MUTATION_CONTACT_DELETE,
          requestedCount: 1,
          protocols: i.protocols,
        }),
        s = await a.contactSyncLogger.executeWithLogging(
          l,
          function () {
            return i.execute();
          },
          o("WAWebContactSyncErrorCodes").DELETE_CONTACT,
        ),
        u = s.error.all || s.error.contact;
      if (u)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            l,
            u.errorCode,
            s,
            o("WAWebContactSyncErrorCodes").DELETE_CONTACT,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            u.errorCode,
            u.errorText,
          )
        );
      o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(l, s);
      var c = (t = (n = s.list) == null ? void 0 : n.length) != null ? t : 0;
      o("WALogger").LOG(
        d ||
          (d = babelHelpers.taggedTemplateLiteralLoose([
            "[deleteContactAction] usyncListSize=",
            "",
          ])),
        c,
      );
      try {
        await o("WAWebContactSyncApi").handleLidSync(s);
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactAction] handleLidSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("delete-contact-handle-lid-sync-error"),
          e
        );
      }
      try {
        await o("WAWebHandleUsernameSync").handleUsernameSync(s);
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactAction] handleUsernameSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("delete-contact-handle-username-sync-error"),
          e
        );
      }
      try {
        s.list &&
          (await o("WAWebContactSyncApi").markContactsSyncCompleted(
            r("compactMap")(s.list, function (e) {
              return e.id instanceof r("WAWebWid") ? e.id : null;
            }),
          ));
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactAction] markContactsSyncCompleted err:",
                  "",
                ])),
              e,
            )
            .sendLogs("delete-contact-mark-sync-completed-error"),
          e
        );
      }
    }
    async function S(e) {
      var t,
        n = await o("WAWebContactSyncUtils").constructUsyncDeltaQuery(e),
        a = (t = o(
          "WAWebContactSyncLogger",
        )).contactSyncLogger.createEventContext({
          syncType: t.getSyncTypeString("interactive", "delta"),
          requestOrigin: t.SYNC_REQUEST_ORIGIN.CONTACT_MUTATION_CONTACT_DELETE,
          requestedCount: e.length,
          protocols: n.protocols,
        }),
        i = await t.contactSyncLogger.executeWithLogging(
          a,
          function () {
            return n.execute();
          },
          o("WAWebContactSyncErrorCodes").DELETE_CONTACT_BATCH,
        ),
        l = i.error.all || i.error.contact;
      if (l)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            a,
            l.errorCode,
            i,
            o("WAWebContactSyncErrorCodes").DELETE_CONTACT_BATCH,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            l.errorCode,
            l.errorText,
          )
        );
      o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(a, i);
      try {
        await o("WAWebContactSyncApi").handleLidSync(i);
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactBatchAction] handleLidSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("delete-contact-batch-handle-lid-sync-error"),
          e
        );
      }
      try {
        await o("WAWebHandleUsernameSync").handleUsernameSync(i);
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactBatchAction] handleUsernameSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("delete-contact-batch-handle-username-sync-error"),
          e
        );
      }
      try {
        i.list &&
          (await o("WAWebContactSyncApi").markContactsSyncCompleted(
            r("compactMap")(i.list, function (e) {
              return e.id instanceof r("WAWebWid") ? e.id : null;
            }),
          ));
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "[deleteContactBatchAction] markContactsSyncCompleted err:",
                  "",
                ])),
              e,
            )
            .sendLogs("delete-contact-batch-mark-sync-completed-error"),
          e
        );
      }
    }
    ((l.deleteContactAction = y), (l.deleteContactBatchAction = C));
  },
  98,
);
