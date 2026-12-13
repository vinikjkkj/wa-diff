__d(
  "WAWebBusinessProfileCollection",
  [
    "WALogger",
    "WAWebApiBusinessProfile",
    "WAWebBizBusinessProfileAction",
    "WAWebBusinessProfileModel",
    "WAWebBusinessProfileUtils",
    "WAWebContactCollection",
    "WAWebHandleBizBotAutomatedTypeAction",
    "WAWebHandleBizBotWelcomeMsgProtocolModeAction",
    "WAWebLidMigrationUtils",
    "WAWebMiscErrors",
    "WAWebStaleBaseCollection",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = "catalog_exists",
      c = (function (t) {
        function n() {
          for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++)
            r[o] = arguments[o];
          return (
            (e = t.call.apply(t, [this].concat(r)) || this),
            (e.findImpl = function (t) {
              return e.$BusinessProfileCollectionImpl$p_1(t, {
                queryCatalog: !0,
              });
            }),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a._update = function (t, n) {
            return this.$BusinessProfileCollectionImpl$p_1(t, {
              queryCatalog: !1,
              getMerchantCompliance:
                n == null ? void 0 : n.getMerchantCompliance,
            });
          }),
          (a.$BusinessProfileCollectionImpl$p_1 = async function (n, a) {
            var t = a.getMerchantCompliance,
              i = a.queryCatalog,
              l =
                n instanceof r("WAWebWid")
                  ? n
                  : o("WAWebWidFactory").createWid(n.toString()),
              u = this.gadd(l);
            if (!u.id.isUserNotPSA() || u.id.isFbidBot())
              return Promise.resolve({ id: l });
            var c = o("WAWebBizBusinessProfileAction").queryBusinessProfile(
                [{ wid: u.id, tag: u.tag }],
                t,
              ),
              d = await c;
            if (!Array.isArray(d)) {
              var m, p;
              throw (
                o("WALogger").WARN(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "Received invalid business profile response",
                    ])),
                ),
                new (o("WAWebMiscErrors").ModelCreateError)(
                  (m = (p = this.modelClass) == null ? void 0 : p.name) != null
                    ? m
                    : "Unknown",
                  null,
                )
              );
            }
            if (d.length === 0)
              return (
                o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "[BusinessProfile] #findAndParse: not found ",
                      "",
                    ])),
                  String(l),
                ),
                { id: l }
              );
            var _ = d[0],
              f = _.tag,
              g = _.wid,
              h = { id: g, tag: f, dataSource: "server" },
              y = _.profile;
            if (y) {
              var C = o("WAWebContactCollection").ContactCollection.get(l);
              C &&
                !C.isContactSyncCompleted &&
                (C.set("isBusiness", !0),
                C.set("forcedBusinessUpdateFromServer", !0));
              var b = o("WAWebBusinessProfileUtils").parseBusinessProfile({
                  id: _.wid,
                  profile: y,
                  queryCatalog: i,
                }),
                v = u.dataSource === "placeholder" ? null : u.automatedType,
                S = b.automatedType;
              await o(
                "WAWebHandleBizBotAutomatedTypeAction",
              ).handleBizBotAutomatedTypeTransition(u.id, v, S);
              var R =
                  u.dataSource === "placeholder"
                    ? null
                    : u.welcomeMsgProtocolMode,
                L = b.welcomeMsgProtocolMode;
              return (
                await o(
                  "WAWebHandleBizBotWelcomeMsgProtocolModeAction",
                ).handleBizBotWelcomeMsgProtocolModeTransition(u.id, R, L),
                await o(
                  "WAWebApiBusinessProfile",
                ).createOrMergeBusinessProfileRecordLidAware({
                  id: h.id,
                  automatedType: b.automatedType,
                  welcomeMsgProtocolMode: b.welcomeMsgProtocolMode,
                  prompts: b.prompts,
                  commands: b.commands,
                  commandsDescription: b.commandsDescription,
                  pills: y.pills,
                }),
                babelHelpers.extends({}, b, h)
              );
            }
            return h;
          }),
          (a.fetchBizProfile = function (t) {
            var e = this.get(t);
            return (e && e.markStale(), this.find(t));
          }),
          (a.getValid = function (t) {
            var e = this.get(t);
            if (e != null && e.isValid()) return e;
          }),
          (a.getMeBusinessProfile = function () {
            var e;
            for (var t of [
              o("WAWebUserUtils").getMeLidUserOrThrow(),
              o("WAWebUserPrefsMeUser").getMaybeMePnUser(),
            ])
              if (t != null) {
                var n = this.get(t);
                if (n != null) {
                  if (n.dataSource !== "placeholder") return n;
                  e = n;
                }
              }
            return e;
          }),
          (a.convertBusinessProfileIdForLidMigration = function (t) {
            var e =
              t instanceof r("WAWebWid")
                ? t
                : o("WAWebWidFactory").createWid(t.toString());
            if (e.isLid()) {
              var n = o("WAWebLidMigrationUtils").toPn(e);
              if (n != null) return n;
            }
            return e;
          }),
          n
        );
      })(o("WAWebStaleBaseCollection").StaleBaseCollection);
    c.model = o("WAWebBusinessProfileModel").BusinessProfile;
    var d = new c();
    ((l.CATALOG_EXISTS = u), (l.BusinessProfileCollection = d));
  },
  98,
);
