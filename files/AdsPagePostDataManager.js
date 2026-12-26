__d(
  "AdsPagePostDataManager",
  [
    "fbt",
    "invariant",
    "AdsBaseDataManager",
    "AdsGraphAPI",
    "AdsPagePostBatchLoadErrorDataAction",
    "AdsPagePostBatchLoadedDataAction",
    "AdsPostFields",
    "adsObserveRuntimeType",
    "adsPagePostResponseShaper",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = "U",
      c = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.loadAll = function (t) {
            var e = this;
            t.forEach(function (t) {
              return e.load(t);
            });
          }),
          (a.load = function (n) {
            var t = this;
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .object("page_post", n)
                .batched()
                .get({
                  date_format: e,
                  fields: o("AdsPostFields").getPagePostObjectFields(),
                  execution_options: ["validate_only"],
                }),
              function (e) {
                (o("adsObserveRuntimeType").adsObserveRuntimeType(
                  "page_post_response",
                  "PagePostResponseType",
                  e,
                ),
                  e.sponsor_tags != null &&
                    o("adsObserveRuntimeType").adsObserveRuntimeType(
                      "page_post_sponsor_tags",
                      "PagePostResponseType['sponsor_tags']",
                      e.sponsor_tags,
                    ));
                var a = r("adsPagePostResponseShaper")(e);
                return t.__handleSuccess(["load"], n, null, a);
              },
              function (e) {
                return t.__handleError(["load"], n, null, e);
              },
            );
          }),
          (a.__onBatchLoaded = function (t, n) {
            r("AdsPagePostBatchLoadedDataAction").dispatch(
              { posts: t, versions: n },
              {
                line: "76",
                module: "AdsPagePostDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (a.__onBatchLoadError = function (t, n) {
            var e = this,
              o = new Map();
            (t.forEach(function (t, n) {
              o.set(n, e.__getObjectError(n, t));
            }),
              r("AdsPagePostBatchLoadErrorDataAction").dispatch(
                { errors: o, versions: n },
                {
                  line: "90",
                  module: "AdsPagePostDataManager.js",
                  moduleID: i.id,
                },
              ));
          }),
          (a.__getObjectTypeLabel = function () {
            return s._(/*BTDS*/ "");
          }),
          (a.delete = function (t) {
            u(0, 1537, this.constructor.name, "delete");
          }),
          n
        );
      })(r("AdsBaseDataManager")),
      d = new c(),
      m = d;
    l.default = m;
  },
  226,
);
