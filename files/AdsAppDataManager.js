__d(
  "AdsAppDataManager",
  [
    "fbt",
    "invariant",
    "AdsAppBatchLoadErrorDataAction",
    "AdsAppBatchLoadedDataAction",
    "AdsBaseDataManager",
    "AdsGraphAPI",
    "GraphAPIFieldUtils",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = ["account_id", "name"],
      c = [
        "name",
        "object_store_urls",
        "owner_business",
        "picture",
        o("GraphAPIFieldUtils").getFieldWithSubfields(
          "authorized_adaccounts",
          e,
        ),
      ],
      d = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return (
          (n.loadAll = function (t) {
            var e = this;
            t.forEach(function (t) {
              return e.load(t);
            });
          }),
          (n.load = function (t) {
            var e = this;
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("app", t)
                .batched()
                .get({ fields: c }),
              function (n) {
                return e.__handleSuccess(["load"], t, null, n);
              },
              function (n) {
                return e.__handleError(["load"], t, null, n);
              },
            );
          }),
          (n.__onBatchLoaded = function (t) {
            r("AdsAppBatchLoadedDataAction").dispatch(
              { apps: t },
              { line: "55", module: "AdsAppDataManager.js", moduleID: i.id },
            );
          }),
          (n.__onBatchLoadError = function (t) {
            r("AdsAppBatchLoadErrorDataAction").dispatch(
              { errors: t },
              { line: "59", module: "AdsAppDataManager.js", moduleID: i.id },
            );
          }),
          (n.__getObjectTypeLabel = function () {
            return s._(/*BTDS*/ "");
          }),
          (n.delete = function (t) {
            u(0, 1537, this.constructor.name, "delete");
          }),
          t
        );
      })(r("AdsBaseDataManager")),
      m = new d();
    l.default = m;
  },
  226,
);
