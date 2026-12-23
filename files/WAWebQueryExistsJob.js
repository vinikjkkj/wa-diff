__d(
  "WAWebQueryExistsJob",
  [
    "WALogger",
    "WAPhoneFindCC",
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebApiContactUsernameFields",
    "WAWebBackendErrors",
    "WAWebContactSyncErrorCodes",
    "WAWebContactSyncLogger",
    "WAWebContactSyncPrivacyHints",
    "WAWebDBCreateLidPnMappings",
    "WAWebHandleUsernameSync",
    "WAWebMexContactSyncGating",
    "WAWebMexUsersGetUsername",
    "WAWebNullFunc",
    "WAWebSetUsernameJob",
    "WAWebUpdateDisappearingModeForContact",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebUsync",
    "WAWebUsyncUser",
    "WAWebWid",
    "WAWebWidFactory",
    "WAWebWorkAccountContactAction",
    "getErrorSafe",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("requireDeferred")("WAWebContactDiscoveryJob").__setRef(
        "WAWebQueryExistsJob",
      );
    function m(e, t) {
      return e.isLid()
        ? g({ type: "lid", wid: e }, t)
        : g({ type: "phone", phone: "+" + e.toString() }, t);
    }
    function p(e, t) {
      return g({ type: "phone", phone: e }, t);
    }
    async function _(e, t) {
      return e.isLid()
        ? h(await S({ type: "lid", wid: e }, t))
        : f("+" + e.toString(), t);
    }
    async function f(e, t) {
      return o("WAWebMexContactSyncGating").isMexContactDiscoveryEnabled()
        ? y(await C(e, t))
        : h(await S({ type: "phone", phone: e }, t));
    }
    async function g(e, t) {
      if (
        e.type === "phone" &&
        o("WAWebMexContactSyncGating").isMexContactDiscoveryEnabled()
      ) {
        var n,
          r = await C(e.phone, t);
        return r == null ? null : (n = r.profile) != null ? n : r.result;
      }
      return S(e, t);
    }
    function h(e) {
      return e == null ? null : { result: e, profile: null };
    }
    function y(e) {
      if (e == null) return null;
      var t = e.profile,
        n = e.result;
      return {
        result: n,
        profile: t == null ? void 0 : t.catch(o("WAWebNullFunc").returnNull),
      };
    }
    async function C(e, t) {
      var n = await d.load(),
        r = n.discoverContactForSearch,
        a = n.storeDiscoveredLidPnMapping,
        i = k({ type: "phone", phone: e }),
        l = await r(
          {
            kind: "phone",
            rawPn: b(e),
            cachedLid: i != null ? o("WAWebApiContact").getCurrentLid(i) : null,
          },
          t,
          o("WAWebContactSyncErrorCodes").QUERY_EXIST,
        );
      if (l.type !== "resolved") return null;
      var s = l.lid;
      await a(s, l.normalizedPhone);
      var u = { wid: s, biz: !1, isUsernameSearch: !1 };
      return { result: u, profile: v(s, u, t) };
    }
    function b(e) {
      var t = e.indexOf("@");
      return t === -1 ? e : e.slice(0, t);
    }
    async function v(t, n, a) {
      try {
        var i = await S({ type: "lid", wid: t }, a);
        return i == null
          ? n
          : babelHelpers.extends({}, i, {
              wid: n.wid,
              isUsernameSearch: n.isUsernameSearch,
            });
      } catch (t) {
        throw (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contact-discovery] profile follow-up failed",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .tags("contact-sync")
            .sendLogs("contact-discovery-profile-follow-up-failed"),
          t
        );
      }
    }
    async function S(e, t) {
      var n = new (o("WAWebUsyncUser").USyncUser)(),
        r = new (o("WAWebUsync").USyncQuery)();
      (e.type === "phone"
        ? (r.withContactProtocol(o("WAWebUsync").USYNC_ADDRESSING_MODE.LID),
          n.withPhone(e.phone))
        : n.withId(e.wid),
        o("WAWebABProps").getABPropConfigValue(
          "username_antiscraping_send_cached_un",
        ) === !0 && (await I(n, e)),
        o("WAWebContactSyncPrivacyHints").usyncPrivacyHintsEnabled() &&
          (await T(n, e)),
        r.withUser(n),
        r.withBusinessProtocol(),
        r.withDisappearingModeProtocol(),
        r.withUsernameProtocol());
      var a = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
          requestOrigin:
            t != null
              ? t
              : o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.UNKNOWN,
          requestedCount: 1,
          protocols: r.protocols,
        }),
        i = await o(
          "WAWebContactSyncLogger",
        ).contactSyncLogger.executeWithLogging(
          a,
          function () {
            return r.execute();
          },
          o("WAWebContactSyncErrorCodes").QUERY_EXIST,
        ),
        l = i.error.all || i.error.contact;
      if (l)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            a,
            l.errorCode,
            i,
            o("WAWebContactSyncErrorCodes").QUERY_EXIST,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            l.errorCode,
            l.errorText,
          )
        );
      var s = i.list;
      if (s.length !== 1)
        return (
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(a, i),
          null
        );
      var u = s[0],
        c = u.business,
        d = u.contact,
        m = u.disappearing_mode,
        p = u.id,
        _ = u.lid,
        f = u.pn,
        g = u.username,
        h = E(m);
      if (e.type === "phone" && (d == null ? void 0 : d.type) !== "in")
        return (
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(a, i),
          null
        );
      var y = {
        wid: p,
        biz: c != null,
        bizInfo: c,
        isUsernameSearch: e.type === "phone" ? !1 : void 0,
      };
      (o("WAWebUsernameGatingUtils").usernameSearchEnabled() &&
        g != null &&
        (y.username = g),
        h != null && (y.disappearingMode = h));
      var C = null,
        b = null;
      return (
        p.isLid()
          ? ((C = f), (b = p))
          : ((C = p),
            _ != null &&
              (b = o("WAWebWidFactory").createUserWidOrThrow(_, "lid"))),
        C != null &&
          b != null &&
          (await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
            mappings: [{ pn: C, lid: b }],
            write: "now",
            learningSource: "usync",
          }),
          p.isLid() || (y.wid = b)),
        (d == null ? void 0 : d.isWorkAccount) === !0 &&
          b != null &&
          (await o(
            "WAWebWorkAccountContactAction",
          ).rememberWorkAccountsFromContactSync([b])),
        await R(p, f, c),
        y.disappearingMode != null && (await L(y.wid, y.disappearingMode)),
        await o("WAWebHandleUsernameSync").handleUsernameSync(i),
        o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(a, i),
        y
      );
    }
    async function R(e, t, n) {
      var r = n == null ? void 0 : n.pn;
      if (
        !(
          !o("WAWebMexContactSyncGating").isMexContactDiscoveryEnabled() ||
          !e.isLid() ||
          t != null ||
          r == null
        )
      ) {
        var a = await o("WAWebApiContact").getContactRecord(e);
        if ((a == null ? void 0 : a.usernameSoftDeleted) !== !0) {
          await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
            mappings: [{ pn: r, lid: e }],
            write: "now",
            learningSource: "usync",
          });
          var i = a == null ? void 0 : a.username;
          i != null &&
            (await o("WAWebSetUsernameJob").setUsernamesJob([
              { userId: e, username: i },
            ]));
        }
      }
    }
    async function L(e, t) {
      try {
        await o(
          "WAWebUpdateDisappearingModeForContact",
        ).updateDisappearingModeForContact({
          contactId: e,
          newDuration: t.duration,
          newSettingTimestamp: t.settingTimestamp,
          newEphemeralityDisabled: t.isEphemeralityDisabled === !0,
        });
      } catch (e) {
        o("WALogger")
          .ERROR(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "queryExist: updateDisappearingModeForContact failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("query-exist-disappearing-mode-update-failed");
      }
    }
    function E(e) {
      return (function (e) {
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "duration" in e &&
          "t" in e &&
          e.ephemeralityDisabled === !0
        ) {
          var t = e.duration,
            n = e.t;
          return {
            duration: t,
            settingTimestamp: n,
            isEphemeralityDisabled: !0,
          };
        }
        if (
          ((typeof e == "object" && e !== null) || typeof e == "function") &&
          "duration" in e &&
          "t" in e
        ) {
          var r = e.duration,
            o = e.t;
          return { duration: r, settingTimestamp: o };
        }
        return null;
      })(e);
    }
    function k(e) {
      if (e.type === "lid") return e.wid;
      var t = o("WAPhoneFindCC").extractDigits(e.phone) + "@c.us";
      return r("WAWebWid").isWid(t)
        ? o("WAWebWidFactory").createUserWidOrThrow(t)
        : null;
    }
    async function I(e, t) {
      var n = k(t);
      if (n != null) {
        var r = o("WAWebUsernameTypes").serializeMaybeUsername(
          await o("WAWebApiContactUsernameFields").getContactUsername(n),
        );
        r != null && e.withUsername(r);
      }
    }
    async function T(e, t) {
      var n = k(t);
      if (n != null) {
        var r = await o("WAWebContactSyncPrivacyHints").getUsyncPrivacyHint(n);
        r != null && e.withTcToken(r.tcToken).withCommonGid(r.commonGid);
      }
    }
    async function D(e) {
      if (e.isLid()) {
        var t,
          n,
          r = o("WAWebWidFactory").createUserWidOrThrow(e.toString()),
          a = await o("WAWebMexUsersGetUsername").getMexUserUsername(r);
        if (a.error === !0)
          return (
            o("WALogger")
              .WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[usync] username MEX lookup failed",
                  ])),
              )
              .sendLogs("username-mex-query-failed"),
            {
              username: void 0,
              usernameChanged: !1,
              wasPreviouslyKnown: !1,
              errored: !0,
            }
          );
        a.username != null
          ? (t = o("WAWebUsernameTypes").serializeMaybeUsername(a.username))
          : a.noChange !== !0 && (n = !0);
        var i = !1,
          l = !1,
          s = !1,
          c,
          d = o("WAWebUsernameTypes").asMaybeUsername(t);
        if (d != null) {
          var m = await o("WAWebSetUsernameJob").setUsernamesJob([
              { userId: r, username: d },
            ]),
            p = m.get(r.toString());
          ((i = (p == null ? void 0 : p.usernameChanged) === !0),
            (l = (p == null ? void 0 : p.wasPreviouslyKnown) === !0),
            (s = (p == null ? void 0 : p.isPhoneNumberKnown) === !0),
            (c = o("WAWebUsernameTypes").serializeMaybeUsername(
              p == null ? void 0 : p.oldUsername,
            )));
        } else if (n === !0) {
          var _ = await o("WAWebSetUsernameJob").setUsernamesJob([
              { userId: r, deleteUsername: !0 },
            ]),
            f = _.get(r.toString());
          ((i = (f == null ? void 0 : f.usernameChanged) === !0),
            (l = (f == null ? void 0 : f.wasPreviouslyKnown) === !0),
            (s = (f == null ? void 0 : f.isPhoneNumberKnown) === !0),
            (c = o("WAWebUsernameTypes").serializeMaybeUsername(
              f == null ? void 0 : f.oldUsername,
            )));
        }
        return {
          username: t,
          usernameChanged: i,
          wasPreviouslyKnown: l,
          isPhoneNumberKnown: s,
          oldUsername: c != null ? c : void 0,
        };
      }
    }
    async function x(e, t, n) {
      var r,
        o = await N(e, t, n, { withProfile: !0 });
      return o == null ? null : (r = o.profile) != null ? r : o.result;
    }
    async function $(e, t, n) {
      return y(await N(e, t, n, { withProfile: !0 }));
    }
    async function P(e, t, n) {
      var r = await N(e, t, n, { withProfile: !1 });
      return r == null ? void 0 : r.result;
    }
    async function N(e, t, n, r) {
      return e.length < o("WAWebUsernameGatingUtils").usernameMinLength() ||
        e.length > o("WAWebUsernameGatingUtils").usernameMaxLength()
        ? null
        : o("WAWebMexContactSyncGating").isMexContactDiscoveryEnabled()
          ? M(e, t, n, r)
          : h(await F(e, t, n));
    }
    async function M(e, t, n, r) {
      var a = r.withProfile,
        i = await d.load(),
        l = i.discoverContactForSearch,
        s = await l(
          { kind: "username", rawUsername: e, pin: t },
          n,
          o("WAWebContactSyncErrorCodes").QUERY_USERNAME_EXIST,
        );
      if (s.type === "username_error")
        return {
          result: { keyRequired: !0, username: e, isUsernameSearch: !0 },
          profile: null,
        };
      if (s.type !== "resolved") return null;
      var u = s.displayUsername,
        c = s.lid,
        m = {
          wid: c,
          biz: !1,
          bizInfo: null,
          username: u != null ? u : e,
          wasUpdated: await w(c, u),
          isUsernameSearch: !0,
        };
      return { result: m, profile: a ? A(c, u, m, n) : null };
    }
    async function w(e, t) {
      var n = o("WAWebUsernameTypes").asMaybeUsername(t);
      if (n == null) return !1;
      var r = await o("WAWebSetUsernameJob").setUsernamesJob([
          { userId: e, username: n },
        ]),
        a = r.get(e.toString());
      return (
        (a == null ? void 0 : a.usernameChanged) === !0 ||
        (a == null ? void 0 : a.countryCodeChanged) === !0
      );
    }
    async function A(e, t, n, a) {
      try {
        var i = await d.load(),
          l = i.fetchBusinessForLid,
          s = await l(
            e,
            a,
            o("WAWebContactSyncErrorCodes").QUERY_USERNAME_EXIST,
          );
        return s == null
          ? n
          : (s.pn != null && (await w(e, t)),
            babelHelpers.extends({}, n, {
              biz: !0,
              bizInfo: { verifiedName: s.verifiedName },
            }));
      } catch (e) {
        throw (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[contact-discovery] business follow-up failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("contact-sync")
            .sendLogs("contact-discovery-business-follow-up-failed"),
          e
        );
      }
    }
    async function F(e, t, n) {
      var r = new (o("WAWebUsyncUser").USyncUser)(),
        a = new (o("WAWebUsync").USyncQuery)();
      (a.withUser(r),
        a.withContactProtocol(o("WAWebUsync").USYNC_ADDRESSING_MODE.LID),
        a.withBusinessProtocol(),
        r.withUsername(e),
        t != null && r.withUsernameKey(t));
      var i = o("WAWebContactSyncLogger").contactSyncLogger.createEventContext({
          syncType: o("WAWebContactSyncLogger").getSyncTypeString(
            "interactive",
            "query",
          ),
          requestOrigin:
            n != null
              ? n
              : o("WAWebContactSyncLogger").SYNC_REQUEST_ORIGIN.UNKNOWN,
          requestedCount: 1,
          protocols: a.protocols,
        }),
        l = await o(
          "WAWebContactSyncLogger",
        ).contactSyncLogger.executeWithLogging(
          i,
          function () {
            return a.execute();
          },
          o("WAWebContactSyncErrorCodes").QUERY_USERNAME_EXIST,
        ),
        s = l.error.all || l.error.contact;
      if (s)
        throw (
          o("WAWebContactSyncLogger").contactSyncLogger.logFailure(
            i,
            s.errorCode,
            l,
            o("WAWebContactSyncErrorCodes").QUERY_USERNAME_EXIST,
          ),
          new (o("WAWebBackendErrors").ServerStatusCodeError)(
            s.errorCode,
            s.errorText,
          )
        );
      var u = l.list;
      if (u.length !== 1)
        return (
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(i, l),
          null
        );
      var c = u[0],
        d = c.business,
        m = c.contact,
        p = c.id,
        _ = m.type,
        f = m.username;
      if (_ === "out")
        return (
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(i, l),
          null
        );
      if (p != null) {
        (p.isLid() &&
          d != null &&
          d.pn != null &&
          (await o("WAWebDBCreateLidPnMappings").createLidPnMappings({
            mappings: [{ pn: d.pn, lid: p }],
            write: "now",
            learningSource: "usync",
          })),
          m.isWorkAccount === !0 &&
            (await o(
              "WAWebWorkAccountContactAction",
            ).rememberWorkAccountsFromContactSync([p])));
        var g = !1,
          h = o("WAWebUsernameTypes").asMaybeUsername(f);
        if (h != null) {
          var y = await o("WAWebSetUsernameJob").setUsernamesJob([
              { userId: p, username: h },
            ]),
            C = y.get(p.toString());
          g =
            (C == null ? void 0 : C.usernameChanged) === !0 ||
            (C == null ? void 0 : C.countryCodeChanged) === !0;
        } else {
          var b = await o("WAWebSetUsernameJob").setUsernamesJob([
              { userId: p, deleteUsername: !0 },
            ]),
            v = b.get(p.toString());
          g =
            (v == null ? void 0 : v.usernameChanged) === !0 ||
            (v == null ? void 0 : v.countryCodeChanged) === !0;
        }
        return (
          o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(i, l),
          {
            wid: p,
            biz: d != null,
            bizInfo: d,
            username: f,
            wasUpdated: g,
            isUsernameSearch: !0,
          }
        );
      }
      return (
        o("WAWebContactSyncLogger").contactSyncLogger.logSuccess(i, l),
        { keyRequired: !0, username: f, isUsernameSearch: !0 }
      );
    }
    ((l.queryWidExists = m),
      (l.queryPhoneExists = p),
      (l.queryWidExistsDeferred = _),
      (l.queryPhoneExistsDeferred = f),
      (l.queryExist = g),
      (l.storeDisappearingMode = L),
      (l.toDisappearingMode = E),
      (l.queryWidUsernameExists = D),
      (l.queryUsernameExists = x),
      (l.queryUsernameExistsDeferred = $),
      (l.queryUsernameExistsWithoutProfile = P));
  },
  98,
);
