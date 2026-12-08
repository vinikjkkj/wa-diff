__d(
  "WAWebContactImportMexDiscovery",
  [
    "WAJids",
    "WALogger",
    "WAPhoneFindCC",
    "WAWebBackendErrors",
    "WAWebContactSyncLogger",
    "WAWebMexContactDiscoveryJob",
    "WAWebUsync",
    "WAWebUsyncContact",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 500;
    async function u(e, t) {
      var n = await d(e, t),
        r = t.includeVerifiedPhoneJid === !0,
        o = {};
      return (
        n.forEach(function (t, n) {
          var a = m(t, r);
          a != null && (o[e[n]] = a);
        }),
        o
      );
    }
    async function c(e, t) {
      var n = await d(e, t),
        r = {};
      return (
        n.forEach(function (t, n) {
          t.type === "resolved" &&
            (r[e[n]] = o("WAJids").toLidUserJid(t.lid.user));
        }),
        r
      );
    }
    async function d(t, n) {
      var r = n.errorCode,
        a = n.requestOrigin,
        i = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          protocols: [
            new (o("WAWebUsyncContact").USyncContactProtocol)(
              o("WAWebUsync").USYNC_ADDRESSING_MODE.LID,
            ),
          ],
          requestedCount: t.length,
          requestOrigin: a,
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
        }),
        l;
      try {
        var u = await o("WAWebMexContactDiscoveryJob").mexContactDiscovery({
          contacts: t.map(function (e) {
            return { kind: "phone", rawPn: e };
          }),
          context: "BULK_IMPORT",
        });
        l = u.outcomes;
      } catch (e) {
        if (
          (o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            i,
            e instanceof o("WAWebBackendErrors").ServerStatusCodeError
              ? e.statusCode
              : void 0,
            void 0,
            r,
          ),
          e instanceof o("WAWebBackendErrors").ServerStatusCodeError)
        )
          return t.map(function () {
            return { type: "failed" };
          });
        throw e;
      }
      var c = l.filter(function (e) {
        return e.type === "failed";
      }).length;
      return (
        c > 0 &&
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contact-import] MEX discovery left ",
                  " of ",
                  " numbers unanswered",
                ])),
              c,
              t.length,
            )
            .tags("contact-sync"),
        c > 0 && c === t.length
          ? o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
              i,
              s,
              void 0,
              r,
            )
          : o("WAWebContactSyncLogger").contactSyncLogger.logMexSuccess(
              i,
              t.length - c,
            ),
        l
      );
    }
    function m(e, t) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "resolved" &&
          "lid" in e &&
          "normalizedPhone" in e
        ) {
          var n = e.lid,
            r = e.normalizedPhone;
          return p(o("WAJids").toLidUserJid(n.user), r, t);
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          e.type === "withheld" &&
          "normalizedPhone" in e
        ) {
          var a = e.normalizedPhone;
          return p(void 0, a, t);
        }
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "not_on_whatsapp") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "invalid")
        )
          return { isWhatsAppUser: !1 };
        if (
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "failed") ||
          (((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "username_error")
        )
          return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      })(e);
    }
    function p(e, t, n) {
      var r = n && t != null ? o("WAPhoneFindCC").extractDigits(t) : "";
      return r === ""
        ? { isWhatsAppUser: !0, lid: e }
        : {
            isWhatsAppUser: !0,
            lid: e,
            verifiedPhoneJid: o("WAJids").toPhoneUserJid(r),
          };
    }
    ((l.verifyWhatsAppUsersViaMex = u), (l.resolveLidsFromPhonesViaMex = c));
  },
  98,
);
