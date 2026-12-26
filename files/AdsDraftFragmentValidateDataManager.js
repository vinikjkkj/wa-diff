__d(
  "AdsDraftFragmentValidateDataManager",
  [
    "AdsAbstractDataManager",
    "AdsDraftDraftFragmentValidateErrorDataAction",
    "AdsDraftDraftFragmentValidatedDataAction",
    "AdsDraftFragmentValidationProvider",
    "AdsGraphAPI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n =
          (t = r("AdsDraftFragmentValidationProvider")().get(e.id)) == null
            ? void 0
            : t.fragment_version;
      return n != null && Number(n) > Number(e.fragment_version);
    }
    var s = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.forceValidationFor = function (n, r) {
            var t = this;
            return (
              r === void 0 && (r = 1),
              o("AdsGraphAPI")
                .get(i.id)
                .object("addraft_fragment", n.id)
                .edge("validate")
                .batched()
                .post()
                .then(
                  function (r) {
                    e(n) ||
                      t.__handleSuccess(
                        ["update"],
                        n.id,
                        null,
                        babelHelpers.extends({}, n, r),
                      );
                  },
                  function (o) {
                    if (r > 0) return t.forceValidationFor(n, r - 1);
                    e(n) ||
                      t.__handleError(
                        ["update"],
                        n.id,
                        null,
                        babelHelpers.extends({}, n, {
                          validation_request_error: o,
                        }),
                      );
                  },
                )
            );
          }),
          (a.__onBatchUpdated = function (t) {
            r("AdsDraftDraftFragmentValidatedDataAction").dispatch(
              { fragments: t },
              {
                line: "75",
                module: "AdsDraftFragmentValidateDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (a.__onBatchUpdateError = function (t) {
            r("AdsDraftDraftFragmentValidateErrorDataAction").dispatch(
              { fragments: t },
              {
                line: "84",
                module: "AdsDraftFragmentValidateDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          n
        );
      })(r("AdsAbstractDataManager")),
      u = new s();
    l.default = u;
  },
  98,
);
