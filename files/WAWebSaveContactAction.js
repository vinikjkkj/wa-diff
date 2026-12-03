__d(
  "WAWebSaveContactAction",
  [
    "WACustomError",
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
    "WAWebHandleUsernameSync",
    "WAWebLidMigrationUtils",
    "WAWebMexContactSyncGating",
    "WAWebNetworkStatus",
    "WAWebUsernameTypes",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
    "getErrorSafe",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y = (function (e) {
        function t(t) {
          var n;
          return (
            (n = e.call(this, t != null ? t : "") || this),
            (n.name = "NetworkUnavailable"),
            n
          );
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(o("WACustomError").CustomError);
    async function C(t, n) {
      try {
        return await n();
      } catch (n) {
        throw (
          o("WALogger")
            .ERROR(
              e || (e = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
              t,
            )
            .catching(r("getErrorSafe")(n))
            .sendLogs(t),
          n
        );
      }
    }
    async function b(e) {
      var t = e.firstName,
        n = e.isConvertingContactType,
        a = e.lastName;
      if (!r("WAWebNetworkStatus").online) throw new y();
      var i = [];
      if (e.phoneNumber != null) {
        var l = e.phoneNumber,
          u = e.prevPhoneNumber;
        (i.push({ type: "add", internationalPhoneNumber: l }),
          u != null &&
            u !== l &&
            i.push({
              type: "delete",
              contact: await C(
                "companion-contact-client-error-save-create-user-wid-prev-pn-usync",
                function () {
                  return o("WAWebWidFactory").createUserWidOrThrow(u);
                },
              ),
            }));
      } else i.push({ type: "add_username", lid: e.lid, username: e.username });
      var c = o("WAWebMexContactSyncGating").isMexContactsDeltaSyncEnabled()
          ? await E(e)
          : [],
        d = await o("WAWebContactDeltaSyncJob").syncContactDeltaViaMex(
          [].concat(i, c),
          {
            context: "MANUAL",
            requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
              .CONTACT_SAVE,
            clientErrorCode: o("WAWebContactSyncErrorCodes").SAVE_CONTACT,
            waitForUsernameFollowUp: !r("isStringNullOrEmpty")(e.username),
          },
        );
      d == null && (await k(i));
      var m = t && a ? t + " " + a : t || a;
      if (e.phoneNumber != null) {
        var p = await C(
            "companion-contact-client-error-save-create-user-wid-pn-syncd",
            function () {
              return o("WAWebWidFactory").createUserWidOrThrow(e.phoneNumber);
            },
          ),
          _ = e.lid;
        if (n === !0 && _ && !r("isStringNullOrEmpty")(e.username)) {
          var f = o("WAWebUsernameTypes").asUsername(e.username);
          await C(
            "companion-contact-client-error-save-syncd-send-username-contact-delete",
            function () {
              return o("WAWebContactEditSync").sendUsernameContactDelete(_, f);
            },
          );
        }
        await C(
          "companion-contact-client-error-save-syncd-send-contact-update",
          function () {
            var n;
            return o("WAWebContactEditSync").sendContactUpdate({
              contactId: p,
              fullName: m,
              lid:
                (n = e.lid) != null
                  ? n
                  : o("WAWebLidMigrationUtils").toUserLid(p),
              shortName: t || a,
              syncToAddressbook: e.syncToAddressbook,
              username: e.username,
            });
          },
        );
      } else {
        if (n === !0 && !r("isStringNullOrEmpty")(e.pn)) {
          var g = e.pn,
            h = await C(
              "companion-contact-client-error-save-create-user-wid-pn-converting",
              function () {
                return o("WAWebWidFactory").createUserWidOrThrow(g);
              },
            );
          await C(
            "companion-contact-client-error-save-syncd-send-contact-delete-converting",
            function () {
              return o("WAWebContactEditSync").sendContactDelete(h);
            },
          );
        }
        if (r("isStringNullOrEmpty")(e.username)) {
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[saveContactAction] username-only save missing username",
                ])),
            )
            .sendLogs("save-contact-username-only-missing-username");
          return;
        }
        var b = o("WAWebUsernameTypes").asUsername(e.username);
        await C(
          "companion-contact-client-error-save-syncd-send-username-contact-update",
          function () {
            return o("WAWebContactEditSync").sendUsernameContactUpdate(
              e.lid,
              m,
              t || a,
              b,
            );
          },
        );
        var v = e.prevLid,
          S = e.prevUsername;
        if (v != null && !v.equals(e.lid) && !r("isStringNullOrEmpty")(S)) {
          await C(
            "companion-contact-client-error-save-syncd-send-username-contact-delete-prev-lid",
            function () {
              return o("WAWebContactEditSync").sendUsernameContactDelete(
                v,
                o("WAWebUsernameTypes").asUsername(S),
              );
            },
          );
          var R = o("WAWebContactCollection").ContactCollection.get(v);
          R != null && o("WAWebContactUtils").setContactNotMine(R);
        }
      }
      if (e.prevPhoneNumber != null && e.prevPhoneNumber !== e.phoneNumber) {
        var I = e.prevPhoneNumber,
          T = await C(
            "companion-contact-client-error-save-create-user-wid-prev-pn-syncd",
            function () {
              return o("WAWebWidFactory").createUserWidOrThrow(I);
            },
          );
        await C(
          "companion-contact-client-error-save-syncd-send-contact-delete-prev-pn",
          function () {
            return o("WAWebContactEditSync").sendContactDelete(T);
          },
        );
        var D = o("WAWebContactCollection").ContactCollection.get(T);
        D != null && o("WAWebContactUtils").setContactNotMine(D);
      }
      await L(d);
    }
    async function v(e, t) {
      if ((t === void 0 && (t = []), !r("WAWebNetworkStatus").online))
        throw new y();
      if (!(e.length === 0 && t.length === 0)) {
        var n = [].concat(
            e.map(function (e) {
              return { type: "add", internationalPhoneNumber: e.phoneNumber };
            }),
            t.map(function (e) {
              return { type: "add_username", lid: e.lid, username: e.username };
            }),
          ),
          a = await o("WAWebContactDeltaSyncJob").syncContactDeltaViaMex(n, {
            context: "BULK_IMPORT",
            requestOrigin: o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN
              .CONTACT_SAVE,
            clientErrorCode: o("WAWebContactSyncErrorCodes").SAVE_CONTACT_BATCH,
            waitForUsernameFollowUp: t.length > 0,
          });
        if ((a == null && (await I(n)), e.length > 0)) {
          var i = e.map(R);
          await C(
            "companion-contact-client-error-save-batch-syncd-send-contact-update",
            function () {
              return o("WAWebContactEditSync").sendContactUpdateBatch(i);
            },
          );
        }
        (t.length > 0 &&
          (await C(
            "companion-contact-client-error-save-batch-syncd-send-username-contact-update",
            function () {
              return o("WAWebContactEditSync").sendUsernameContactUpdateBatch(
                t.map(S),
              );
            },
          )),
          await L(a));
      }
    }
    function S(e) {
      var t = e.firstName.trim(),
        n = e.lastName.trim();
      return {
        lid: e.lid,
        fullName: t && n ? t + " " + n : t || n,
        firstName: t,
        username: o("WAWebUsernameTypes").asUsername(e.username),
      };
    }
    function R(e) {
      var t = e.firstName.trim(),
        n = e.lastName.trim(),
        a = t && n ? t + " " + n : t || n,
        i;
      try {
        i = o("WAWebWidFactory").createUserWidOrThrow(e.phoneNumber);
      } catch (e) {
        throw (
          o("WALogger")
            .ERROR(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[saveContactBatchAction] createUserWid err",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(
              "companion-contact-client-error-save-batch-create-user-wid",
            ),
          e
        );
      }
      var l = o("WAWebLidMigrationUtils").toUserLid(i);
      return {
        contactId: i,
        fullName: a,
        shortName: t || n,
        syncToAddressbook: e.syncToAddressbook,
        lid: l,
      };
    }
    async function L(e) {
      e == null ||
        e.length === 0 ||
        (await o("WAWebContactSyncApi")
          .markContactsSyncCompleted(e)
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "[saveContactAction] markContactsSyncCompleted after SyncD failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("save-contact-mark-synced-after-syncd-error");
          }));
    }
    async function E(e) {
      if (e.phoneNumber != null) {
        var t = e.lid;
        return e.isConvertingContactType === !0 &&
          t != null &&
          !r("isStringNullOrEmpty")(e.username)
          ? [{ type: "delete", contact: t }]
          : [];
      }
      var n = [],
        a = e.pn,
        i = e.prevLid;
      return (
        e.isConvertingContactType === !0 &&
          !r("isStringNullOrEmpty")(a) &&
          n.push({
            type: "delete",
            contact: await C(
              "companion-contact-client-error-save-create-user-wid-pn-converting-mex",
              function () {
                return o("WAWebWidFactory").createUserWidOrThrow(a);
              },
            ),
          }),
        i != null &&
          !i.equals(e.lid) &&
          !r("isStringNullOrEmpty")(e.prevUsername) &&
          n.push({ type: "delete", contact: i }),
        n
      );
    }
    async function k(e) {
      var t,
        n,
        a,
        i = await o("WAWebContactSyncUtils").constructUsyncDeltaQuery(e),
        l = (a = o(
          "WAWebContactSyncLogger",
        )).contactSyncLogger.createEventContext({
          syncType: a.getSyncTypeString("interactive", "delta"),
          requestOrigin: a.SYNC_REQUEST_ORIGIN.CONTACT_SAVE,
          requestedCount: e.length,
          protocols: i.protocols,
        }),
        s = await a.contactSyncLogger.executeWithLogging(
          l,
          function () {
            return i.execute();
          },
          o("WAWebContactSyncErrorCodes").SAVE_CONTACT,
        ),
        u = s.error.all || s.error.contact;
      if (u)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            l,
            u.errorCode,
            s,
            o("WAWebContactSyncErrorCodes").SAVE_CONTACT,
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
            "[saveContactAction] usyncListSize=",
            " ",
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
                  "[saveContactAction] handleLidSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("save-contact-handle-lid-sync-error"),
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
                  "[saveContactAction] handleUsernameSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("save-contact-handle-username-sync-error"),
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
                  "[saveContactAction] markContactsSyncCompleted e:",
                  "",
                ])),
              e,
            )
            .sendLogs("save-contact-mark-sync-completed-error"),
          e
        );
      }
    }
    async function I(e) {
      var t,
        n = await o("WAWebContactSyncUtils").constructUsyncDeltaQuery(e),
        a = (t = o(
          "WAWebContactSyncLogger",
        )).contactSyncLogger.createEventContext({
          syncType: t.getSyncTypeString("interactive", "delta"),
          requestOrigin: t.SYNC_REQUEST_ORIGIN.CONTACT_SAVE,
          requestedCount: e.length,
          protocols: n.protocols,
        }),
        i = await t.contactSyncLogger.executeWithLogging(
          a,
          function () {
            return n.execute();
          },
          o("WAWebContactSyncErrorCodes").SAVE_CONTACT_BATCH,
        ),
        l = i.error.all || i.error.contact;
      if (l)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            a,
            l.errorCode,
            i,
            o("WAWebContactSyncErrorCodes").SAVE_CONTACT_BATCH,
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
                  "[saveContactBatchAction] handleLidSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("save-contact-batch-handle-lid-sync-error"),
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
                  "[saveContactBatchAction] handleUsernameSync err:",
                  "",
                ])),
              e,
            )
            .sendLogs("save-contact-batch-handle-username-sync-error"),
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
                  "[saveContactBatchAction] markContactsSyncCompleted e:",
                  "",
                ])),
              e,
            )
            .sendLogs("save-contact-batch-mark-contacts-sync-completed-error"),
          e
        );
      }
    }
    ((l.NetworkUnavailable = y),
      (l.runOrSendClientErrorLogs = C),
      (l.saveContactAction = b),
      (l.saveContactBatchAction = v));
  },
  98,
);
