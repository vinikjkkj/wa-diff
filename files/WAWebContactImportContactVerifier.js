__d(
  "WAWebContactImportContactVerifier",
  [
    "JSResourceForInteraction",
    "WAJids",
    "WALogger",
    "WAWebContactSyncLogger",
    "WAWebContactSyncPrivacyHints",
    "WAWebLazyLoadedRetriable",
    "WAWebMexContactSyncGating",
    "WAWebPerformanceUtils",
    "WAWebUsync",
    "WAWebUsyncUser",
    "isEmptyObject",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")("WAWebContactImportMexDiscovery")
          .__setRef("WAWebContactImportContactVerifier")
          .load();
      }, "WAWebContactImportMexDiscovery");
    async function m(t, n) {
      var a = n.errorCode,
        i = n.logTag,
        l = n.requestOrigin,
        u = new (o("WAWebUsync").USyncQuery)()
          .withMode("query")
          .withContext("interactive");
      (n.withBusinessProtocol === !0 && u.withBusinessProtocol(),
        n.withPictureProtocol === !0 && u.withPictureProtocol(),
        n.includeVerifiedPhoneJid === !0
          ? u
              .withContactProtocol(o("WAWebUsync").USYNC_ADDRESSING_MODE.PN)
              .withLidProtocol()
          : u.withContactProtocol(o("WAWebUsync").USYNC_ADDRESSING_MODE.LID));
      var c = t.map(function (e) {
        return new (o("WAWebUsyncUser").USyncUser)().withPhone(e);
      });
      n.withPictureProtocol === !0 &&
        (await o("WAWebContactSyncPrivacyHints").attachUsyncPrivacyHints(
          c.map(function (e, n) {
            return {
              user: e,
              wid: o("WAWebContactSyncPrivacyHints").userWidFromPhone(t[n]),
            };
          }),
        ));
      var d = self.performance.now();
      c.forEach(function (e) {
        u.withUser(e);
      });
      var m = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          protocols: u.protocols,
          requestedCount: t.length,
          requestOrigin: l,
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
        }),
        p = await o(
          "WAWebContactSyncLogger",
        ).contactSyncLogger.executeWithLogging(
          m,
          function () {
            return u.execute();
          },
          a,
        );
      p.error &&
        !r("isEmptyObject")(p.error) &&
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[",
                "] USync errors for ",
                " numbers",
              ])),
            i,
            t.length,
          )
          .sendLogs("business-broadcast-contact-verify-errors"),
        Object.entries(p.error).forEach(function (e) {
          var t = e[0],
            n = e[1];
        }));
      var _ = o("WAWebPerformanceUtils").getElapsedTimeMs(d);
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[",
              "] done in ",
              " for ",
              " numbers",
            ])),
          i,
          _,
          t.length,
        ),
        p.error && p.error.all
          ? o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
              m,
              p.error.all.errorCode,
              p,
              a,
            )
          : o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(m, p),
        p
      );
    }
    async function p(e, t) {
      if (
        o("WAWebMexContactSyncGating").isMexContactDiscoveryBulkImportEnabled()
      ) {
        var n = await d(),
          r = n.verifyWhatsAppUsersViaMex;
        return r(e, t);
      }
      var a = await m(
          e,
          babelHelpers.extends({}, t, {
            logTag: "contact-import:contact-verifier",
            withBusinessProtocol: !0,
            withPictureProtocol: !0,
          }),
        ),
        i = {},
        l = 0;
      return (
        a.list &&
          a.list.length > 0 &&
          a.list.forEach(function (e) {
            var n, r;
            if (!e.id) {
              l++;
              return;
            }
            var o = (n = e.contact) == null ? void 0 : n.content;
            if (o != null) {
              var a = ((r = e.contact) == null ? void 0 : r.type) === "in";
              if (a) {
                var s,
                  u = e.id.isLid() ? e.pn : e.id,
                  c = t.includeVerifiedPhoneJid === !0 ? g(u) : null;
                i[o] = babelHelpers.extends(
                  {
                    isWhatsAppUser: !0,
                    lid: (s = f(e.id, e.lid)) != null ? s : void 0,
                  },
                  c != null ? { verifiedPhoneJid: c } : {},
                );
              } else i[o] = { isWhatsAppUser: !1 };
            }
          }),
        l > 0 &&
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "[contact-verifier] verifyWhatsAppUsers: ",
                  " no id",
                ])),
              l,
            )
            .sendLogs("business-broadcast-contact-verify-no-id"),
        i
      );
    }
    async function _(e, t) {
      if (
        o("WAWebMexContactSyncGating").isMexContactDiscoveryBulkImportEnabled()
      ) {
        var n = await d(),
          r = n.resolveLidsFromPhonesViaMex;
        return r(e, t);
      }
      var a = await m(
          e,
          babelHelpers.extends({}, t, {
            logTag: "contact-import:lid-resolver",
          }),
        ),
        i = {},
        l = 0;
      return (
        a.list &&
          a.list.length > 0 &&
          a.list.forEach(function (e) {
            var t, n;
            if (!e.id) {
              l++;
              return;
            }
            var r = (t = e.contact) == null ? void 0 : t.content,
              o = ((n = e.contact) == null ? void 0 : n.type) === "in";
            if (o && r != null) {
              var a = f(e.id, e.lid);
              a != null && (i[r] = a);
            }
          }),
        l > 0 &&
          o("WALogger").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "[lid-resolver] resolveLidsFromPhones: ",
                " no id",
              ])),
            l,
          ),
        i
      );
    }
    function f(e, t) {
      return e.isLid()
        ? o("WAJids").toLidUserJid(e.user)
        : typeof t == "string"
          ? t
          : null;
    }
    function g(e) {
      if (e == null) return null;
      var t = o("WAJids").interpretAndValidateJid(e.toJid());
      return t.jidType === "phoneUser" ? t.userJid : null;
    }
    ((l.verifyWhatsAppUsers = p), (l.resolveLidsFromPhones = _));
  },
  98,
);
