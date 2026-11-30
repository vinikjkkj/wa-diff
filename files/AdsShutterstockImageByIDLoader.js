__d(
  "AdsShutterstockImageByIDLoader",
  [
    "AdsGraphAPI",
    "AdsShutterstockImageByIDLoadErrorAction",
    "AdsShutterstockImageByIDLoadStartAction",
    "AdsShutterstockImageByIDLoadSuccessAction",
    "promiseDone",
    "setImmediate",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["id", "preview", "preview_url", "thumbnail"];
    function s(t) {
      r("setImmediate")(function () {
        (r("AdsShutterstockImageByIDLoadStartAction").dispatch(
          { shutterstockImageID: t },
          {
            line: "33",
            module: "AdsShutterstockImageByIDLoader.js",
            moduleID: i.id,
          },
        ),
          o("AdsGraphAPI").get(i.id).root(t).get({ fields: e }),
          r("promiseDone")(
            o("AdsGraphAPI").get(i.id).root(t).get({ fields: e }),
            function (e) {
              r("AdsShutterstockImageByIDLoadSuccessAction").dispatch(
                {
                  shutterstockImageID: t,
                  result: babelHelpers.extends({}, e, { id: t }),
                },
                {
                  line: "42",
                  module: "AdsShutterstockImageByIDLoader.js",
                  moduleID: i.id,
                },
              );
            },
            function (e) {
              r("AdsShutterstockImageByIDLoadErrorAction").dispatch(
                { shutterstockImageID: t, error: e },
                {
                  line: "51",
                  module: "AdsShutterstockImageByIDLoader.js",
                  moduleID: i.id,
                },
              );
            },
          ));
      });
    }
    l.loadImageByID = s;
  },
  98,
);
