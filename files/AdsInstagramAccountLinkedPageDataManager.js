__d(
  "AdsInstagramAccountLinkedPageDataManager",
  [
    "invariant",
    "AdsBaseDataManager",
    "AdsGraphAPI",
    "AdsInstagramAccountLinkedPageErrorDataAction",
    "AdsInstagramAccountLinkedPageSuccessDataAction",
    "GraphAPIFieldUtils",
    "err",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = ["id", "name", "is_instagram_account_backed_page", "picture"],
      u = (function (t) {
        function n() {
          return t.apply(this, arguments) || this;
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.loadInstagramAccountLinkedPage = function () {
            r("promiseDone")(
              o("AdsGraphAPI")
                .get(i.id)
                .me()
                .get({
                  fields: [
                    o("GraphAPIFieldUtils").getFieldWithSubfields(
                      "instagram_account_linked_page",
                      e,
                    ),
                  ],
                }),
              function (e) {
                var t = e.instagram_account_linked_page;
                t != null
                  ? r(
                      "AdsInstagramAccountLinkedPageSuccessDataAction",
                    ).dispatch(
                      { instagramAccountLinkedPage: t },
                      {
                        line: "49",
                        module: "AdsInstagramAccountLinkedPageDataManager.js",
                        moduleID: i.id,
                      },
                    )
                  : r("AdsInstagramAccountLinkedPageErrorDataAction").dispatch(
                      { error: r("err")("No linked page found") },
                      {
                        line: "53",
                        module: "AdsInstagramAccountLinkedPageDataManager.js",
                        moduleID: i.id,
                      },
                    );
              },
              function (e) {
                r("AdsInstagramAccountLinkedPageErrorDataAction").dispatch(
                  { error: e },
                  {
                    line: "59",
                    module: "AdsInstagramAccountLinkedPageDataManager.js",
                    moduleID: i.id,
                  },
                );
              },
            );
          }),
          (a.delete = function (t) {
            s(0, 1537, this.constructor.name, "delete");
          }),
          (a.load = function (t) {
            s(0, 1537, this.constructor.name, "load");
          }),
          (a.loadAll = function (t) {
            s(0, 1537, this.constructor.name, "loadAll");
          }),
          n
        );
      })(r("AdsBaseDataManager")),
      c = new u();
    l.default = c;
  },
  98,
);
