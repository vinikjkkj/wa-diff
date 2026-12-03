__d(
  "SignalsUploaderUtils",
  [
    "SignalsUploaderColumnMapperConstants",
    "fastDeepCopy",
    "getSignalsNormalizationErrorSummary",
    "getSignalsSchemaSummary",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 128,
      s = 1024,
      u = 0.95,
      c = { chunkSize: e * s };
    function d(e) {
      for (var t = {}, n = 0; n < e.length; n++) t[n] = e[n];
      return t;
    }
    function m(e, t) {
      var n = r("getSignalsSchemaSummary")(t),
        o = n.pathForSimplePropKeys,
        a = n.extraPropsCollectors[0],
        i = {};
      return (
        e.forEach(function (e, t) {
          var r;
          (typeof e == "string" &&
            (o[e]
              ? (r = o[e])
              : a != null
                ? (r = a + "." + e)
                : n.id === "subscriber_list_schema" && (r = e)),
            r && (i[t] = r));
        }),
        i
      );
    }
    function p(e) {
      var t = 8,
        n = 4,
        r = 128,
        o = 2048,
        a = 65536,
        i = 2097152,
        l = 67108864,
        s = 3,
        u = 4,
        c = 5,
        d = 6;
      if (typeof e == "number") return t;
      if (typeof e == "boolean") return n;
      if (typeof e == "string") {
        for (var m = 0, p = 0; p < e.length; p++) {
          var _ = e.charCodeAt(p);
          _ < r
            ? (m += 1)
            : _ < o
              ? (m += 2)
              : _ < a
                ? (m += s)
                : _ < i
                  ? (m += u)
                  : _ < l
                    ? (m += c)
                    : (m += d);
        }
        return m;
      }
      return 1;
    }
    function _(e) {
      var t = { mappings: [], values: [] };
      if (e != null) {
        t.mappings = Object.keys(e);
        for (var n = 0; n < t.mappings.length; n++)
          t.values.push(e[t.mappings[n]]);
      }
      return t;
    }
    function f(e, t, n) {
      var o = r("fastDeepCopy")(e);
      return (
        n.forEach(function (e, n) {
          o[n + t] = e;
        }),
        o
      );
    }
    function g(e) {
      var t = e.columnStatuses,
        n = e.customTypes,
        o = e.infoForNormalization,
        a = e.mapping,
        i = e.schemaSummary,
        l = a.map(function (e, a) {
          var l = o.get(String(a)),
            s;
          if (
            t == null ||
            t.get(a) !==
              r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                .MAPPED_WITH_ERROR
          ) {
            if (
              e ===
              r("SignalsUploaderColumnMapperConstants").CUSTOM_COLUMN_TYPE_VALUE
            ) {
              var u = n.get(String(a));
              s = u && u.key ? u.key : void 0;
            } else
              l !==
                r("SignalsUploaderColumnMapperConstants")
                  .SKIP_ADDITIONAL_INFO_VALUE &&
                l !==
                  r("SignalsUploaderColumnMapperConstants")
                    .UNDEFINED_ADDITIONAL_INFO_VALUE &&
                ((s = i.keysForSimplePropPaths[e]),
                i.id === "subscriber_list_schema" &&
                  !s &&
                  e != null &&
                  (s = e));
            return s;
          }
        }),
        s = o.reduce(function (e, t, n) {
          var o = i.keysForSimplePropPaths[a.get(Number(n))];
          return o &&
            t !==
              r("SignalsUploaderColumnMapperConstants")
                .SKIP_ADDITIONAL_INFO_VALUE &&
            t !==
              r("SignalsUploaderColumnMapperConstants")
                .UNDEFINED_ADDITIONAL_INFO_VALUE
            ? e.set(o, t)
            : e;
        }, r("immutable").Map()),
        u = r("immutable").Map(
          n.reduce(function (e, t) {
            return ((e[t.key] = t), e);
          }, {}),
        );
      return { customTypeInfos: u, infoForNormalization: s, mapping: l };
    }
    function h(e, t, n) {
      return e.some(function (e, o) {
        return (
          e === n &&
          (t == null ? void 0 : t.get(o)) !==
            r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
              .MAPPED_WITH_ERROR
        );
      });
    }
    function y(e, t) {
      var n = [];
      return (
        e.forEach(function (e, o) {
          e != null &&
            (t == null ? void 0 : t.get(o)) ===
              r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                .MAPPED_WITH_ERROR &&
            n.push(e);
        }),
        n
      );
    }
    function C(e) {
      for (
        var t = e.customTypeDefintion,
          n = e.infoForNormalization,
          o = e.mapping,
          a = e.normalizationResults,
          i = e.numColumns,
          l = e.preMappedColumnMapping,
          s = e.errorThreshold != null ? e.errorThreshold : u,
          c =
            e.requireOnlyOneRightValueMappedTypes != null
              ? e.requireOnlyOneRightValueMappedTypes
              : [],
          d = o;
        d.size < i;
      )
        d = d.push(void 0);
      var m,
        p = a.size,
        _ = r("getSignalsNormalizationErrorSummary")(a.toArray());
      p > 0
        ? (m = d.map(function (e, o) {
            if (l != null && l.includes(o))
              return r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                .PRE_MAPPED;
            if (
              e ===
              r("SignalsUploaderColumnMapperConstants").CUSTOM_COLUMN_TYPE_VALUE
            ) {
              var a = t.get(String(o));
              if (a == null || a.key == null || a.key === "")
                return r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                  .NON_MAPPED;
            }
            var i = n.get(String(o));
            if (
              e == null ||
              i ===
                r("SignalsUploaderColumnMapperConstants")
                  .UNDEFINED_ADDITIONAL_INFO_VALUE ||
              i ===
                r("SignalsUploaderColumnMapperConstants")
                  .SKIP_ADDITIONAL_INFO_VALUE
            )
              return r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                .NON_MAPPED;
            var u = (_.invalidColumns.get(String(o)) || { count: 0 }).count,
              d = Math.max(1, Math.round(s * p));
            return u < d || (c.indexOf(e) > -1 && u < p)
              ? r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                  .MAPPED_RIGHT
              : r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                  .MAPPED_WITH_ERROR;
          }))
        : (m = r("immutable").List());
      var f = 0,
        g = 0,
        h = 0;
      return (
        m.forEach(function (e) {
          ((f += +(
            e ===
            r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES.MAPPED_RIGHT
          )),
            (g += +(
              e ===
              r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES
                .MAPPED_WITH_ERROR
            )),
            (h += +(
              e ===
              r("SignalsUploaderColumnMapperConstants").ITEM_STATUSES.NON_MAPPED
            )));
        }),
        {
          columnStatuses: m,
          errorSummary: _,
          mappedRightColumns: f,
          mappedWithErrorColumns: g,
          mapping: d,
          nonMappedColumns: h,
          sampleNormalizationResults: a,
        }
      );
    }
    function b(e) {
      return e
        ? typeof e == "string"
          ? e
          : e.error_user_msg
            ? e.error_user_msg
            : e.message
        : null;
    }
    ((l.COLUMN_MAPPING_ERROR_THRESHOLD = u),
      (l.uploadForNumberOfLinesEstimationConfig = c),
      (l.arrayToObject = d),
      (l.getPropKeysForTypes = m),
      (l.getByteLength = p),
      (l.getPresetValueConfigFromObject = _),
      (l.getMappingWithPreset = f),
      (l.getArgumentsForNormalizationFromColumnMapping = g),
      (l.isColumnTypeKeptForUpload = h),
      (l.getColumnTypesDroppedForErrors = y),
      (l.getColumnStatuses = C),
      (l.getHumanFriendlyAPIErrorMessage = b));
  },
  98,
);
