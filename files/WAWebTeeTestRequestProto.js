__d(
  "WAWebTeeTestRequestProto",
  ["WAWebProtobufsAITee.pb", "decodeProtobuf", "encodeProtobuf"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2;
    function s(t) {
      var n = t.identifier,
        r = t.maxTokens,
        a = t.message,
        i = t.nowMs,
        l = t.testCase;
      return o("encodeProtobuf")
        .encodeProtobuf(o("WAWebProtobufsAITee.pb").TEERequestSpec, {
          commonMetadata: {
            identifier: n,
            locale: navigator.language,
            timezoneOffsetHour: Math.trunc(
              -new Date(i).getTimezoneOffset() / 60,
            ),
            timestampSeconds: Math.floor(i / 1e3),
            clientSurface: o("WAWebProtobufsAITee.pb").TEEClientSurface
              .TEE_CLIENT_WA,
            requestFormatVersion: e,
          },
          testRequest: {
            message: a,
            maxTokens: r,
            config_overrides: new Map([
              ["test_case", { stringConfigValue: l }],
            ]),
          },
        })
        .readByteArrayView();
    }
    function u(e) {
      var t,
        n,
        r,
        a = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsAITee.pb").TEEResponseSpec,
          e,
        ),
        i = (t = a.commonMetadata) == null ? void 0 : t.status;
      return {
        identifier: (n = a.commonMetadata) == null ? void 0 : n.identifier,
        response: (r = a.testResponse) == null ? void 0 : r.response,
        status: i == null ? void 0 : i,
      };
    }
    ((l.encodeTeeTestRequest = s), (l.decodeTeeTestResponse = u));
  },
  98,
);
