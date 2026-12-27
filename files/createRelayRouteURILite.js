__d(
  "createRelayRouteURILite",
  ["invariant", "getURIBuilderLite"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e, t) {
      var n = r("getURIBuilderLite")(e);
      if (e.paramDefinitions) {
        var o = e.paramDefinitions;
        Object.keys(o).forEach(function (r) {
          var a = t[r],
            i = o[r];
          if (i && a != null)
            switch (i.type) {
              case "Float":
                n.setFloat(r, a);
                break;
              case "Int":
                n.setInt(r, a);
                break;
              case "String":
                n.setString(r, a);
                break;
              case "FBID":
                n.setFBID(r, a);
                break;
              case "Bool":
                n.setBool(r, a);
                break;
              case "StringVector":
                n.setStringVector(r, a);
                break;
              case "IntVector":
                n.setIntVector(r, a);
                break;
              case "FBIDVector":
                n.setFBIDVector(r, a);
                break;
              case "FloatVector":
                n.setFloatVector(r, a);
                break;
              case "IntSet":
                n.setIntSet(r, a);
                break;
              case "FBIDSet":
                n.setFBIDSet(r, a);
                break;
              case "StringSet":
                n.setStringSet(r, a);
                break;
              case "FloatSet":
                n.setFloatSet(r, a);
                break;
              case "StringToStringMap":
                n.setStringToStringMap(r, a);
                break;
              case "Exists":
                n.setExists(r, a);
                break;
              default:
                s(0, 11889, e.routeName, r, a, i.type);
            }
        });
      }
      return n.getURI();
    }
    l.default = e;
  },
  98,
);
