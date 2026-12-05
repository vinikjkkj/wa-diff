__d(
  "LexicalExtensionGetExtensionDependencyFromEditor.dev",
  ["LexicalExtensionLexicalBuilder"],
  function $module_LexicalExtensionGetExtensionDependencyFromEditor_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function getExtensionDependencyFromEditor(editor, extension) {
      var builder =
        require("LexicalExtensionLexicalBuilder").LexicalBuilder.fromEditor(
          editor,
        );
      var rep = builder.getExtensionRep(extension);
      if (!(rep !== undefined)) {
        formatDevErrorMessage(
          "getExtensionDependencyFromEditor: Extension " +
            extension.name +
            " was not built when creating this editor",
        );
      }
      return rep.getExtensionDependency();
    }

    exports.getExtensionDependencyFromEditor = getExtensionDependencyFromEditor;
  },
  null,
);
