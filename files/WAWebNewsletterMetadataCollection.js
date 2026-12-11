__d(
  "WAWebNewsletterMetadataCollection",
  [
    "WALogger",
    "WAWebCollectionUtils",
    "WAWebNewsletterMetadataModel",
    "WAWebStaleBaseCollection",
    "WAWebWid",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (function (t) {
        function n() {
          for (var n, a = arguments.length, i = new Array(a), l = 0; l < a; l++)
            i[l] = arguments[l];
          return (
            (n = t.call.apply(t, [this].concat(i)) || this),
            (n.byInviteCode = o("WAWebCollectionUtils").aggregated(
              function (e) {
                return e.inviteCode;
              },
            )),
            (n.findImpl = async function (t) {
              var n = t.toString();
              if (r("WAWebWid").isNewsletter(n))
                return { id: o("WAWebWidFactory").createWid(n) };
              throw (
                o("WALogger").LOG(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "newsletterMetadata:find trying to fetch non-newsletter wid ",
                      "",
                    ])),
                  n,
                ),
                r("err")(
                  "newsletterMetadata:find trying to fetch non-newsletter  wid " +
                    n,
                )
              );
            }),
            babelHelpers.assertThisInitialized(n) ||
              babelHelpers.assertThisInitialized(n)
          );
        }
        return (babelHelpers.inheritsLoose(n, t), n);
      })(o("WAWebStaleBaseCollection").StaleBaseCollection);
    s.model = o("WAWebNewsletterMetadataModel").NewsletterMetadata;
    var u = new s();
    l.default = u;
  },
  98,
);
