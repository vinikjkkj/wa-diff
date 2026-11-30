__d(
  "AdsPECrepeEditorStructurePackage-resolvers",
  [
    "AdsDML",
    "AdsDMLUtils",
    "AdsPECrepeEditorStructurePackageDataProvider",
    "LoadObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = o("AdsDMLUtils").storeToQuery({
      dataGetter: function (t, n) {
        return t == null || t === ""
          ? r("LoadObject").withValue(null, { creatorModuleID: i.id })
          : n.getState().get(t);
      },
      store: r("AdsPECrepeEditorStructurePackageDataProvider").toFluxStore(),
    });
    function s(t) {
      return o("AdsDML").subscribeQueryLive(e, t);
    }
    function u(e) {
      return e.actionMenuConfig;
    }
    function c(e) {
      return e.editorAppearances;
    }
    function d(e) {
      return e.editorLevels;
    }
    ((l.AdsPECrepeEditorStructurePackage = s),
      (l.action_menu_config = u),
      (l.editor_appearances = c),
      (l.editor_levels = d));
  },
  98,
);
