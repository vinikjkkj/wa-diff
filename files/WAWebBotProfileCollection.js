__d(
  "WAWebBotProfileCollection",
  [
    "WALogger",
    "WAWebBaseCollection",
    "WAWebBotProfileAction",
    "WAWebBotProfileModel",
    "WAWebMiscErrors",
    "WAWebPersistBotProfiles",
    "WAWebWid",
    "WAWebWidFactory",
    "cr:10195",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c = (function (t) {
        function n() {
          for (var e, n = arguments.length, a = new Array(n), i = 0; i < n; i++)
            a[i] = arguments[i];
          return (
            (e = t.call.apply(t, [this].concat(a)) || this),
            (e.findImpl = async function (t) {
              var n = await e.$BotProfileCollectionImpl$p_1(
                t instanceof r("WAWebWid") ? t : t.toString(),
              );
              if (n == null) {
                var a, i;
                throw new (o("WAWebMiscErrors").ModelCreateError)(
                  (a = (i = e.modelClass) == null ? void 0 : i.name) != null
                    ? a
                    : "Unknown",
                  n,
                );
              }
              return n;
            }),
            babelHelpers.assertThisInitialized(e) ||
              babelHelpers.assertThisInitialized(e)
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.getDefaultBot = function () {
            return this.findFirst(function (e) {
              return e.isDefault === !0;
            });
          }),
          (a.$BotProfileCollectionImpl$p_1 = async function (n) {
            var t,
              r = o("WAWebWidFactory").createWidFromWidLike(n);
            if (!r.isFbidBot())
              return (
                o("WALogger").ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "_findAndParse only supports FBID bots",
                    ])),
                ),
                null
              );
            var a = (t = this.get(r)) == null ? void 0 : t.personaId,
              i = await o("WAWebBotProfileAction").queryBotProfile(r, a);
            return (
              o("WALogger").LOG(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[BotProfileCollection] query bot profile",
                  ])),
              ),
              i
                ? (await o("WAWebPersistBotProfiles").persistBotProfiles([i]),
                  babelHelpers.extends({}, i))
                : (o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "Unable to find bot profile with id",
                      ])),
                  ),
                  null)
            );
          }),
          n
        );
      })(o("WAWebBaseCollection").BaseCollection);
    c.model = r("WAWebBotProfileModel");
    var d = new c();
    l.BotProfileCollection = d;
  },
  98,
);
