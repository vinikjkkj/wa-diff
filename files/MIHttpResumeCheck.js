__d(
  "MIHttpResumeCheck",
  [
    "FBLogger",
    "MIHandleResumeCheckResponse",
    "MIMediaUploadAuth",
    "MIMediaUrl",
    "fetch",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    async function e(e, t) {
      var n = e + "&" + o("MIMediaUploadAuth").buildMIAuthQueryString();
      try {
        var a = await r("fetch")(n, {
          cache: "no-cache",
          credentials: "include",
          headers: babelHelpers.extends(
            { resume: "1" },
            o("MIMediaUrl").getMIUploadFlowHeaders(t),
          ),
          method: "GET",
          mode: "cors",
        });
        return (
          r("FBLogger")("mi_upload").info(
            "MIHttpResumeCheck: response status %s",
            a.status,
          ),
          o("MIHandleResumeCheckResponse").handleMIResumeCheckResponse(a)
        );
      } catch (e) {
        throw (
          r("FBLogger")("mi_upload")
            .catching(r("getErrorSafe")(e))
            .mustfix("MIHttpResumeCheck: fail to initiate fetch"),
          e
        );
      }
    }
    l.miHttpResumeCheck = e;
  },
  98,
);
