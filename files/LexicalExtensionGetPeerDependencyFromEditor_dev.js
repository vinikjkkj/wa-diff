__d(
  "LexicalExtensionGetPeerDependencyFromEditor.dev",
  ["LexicalExtensionLexicalBuilder"],
  function $module_LexicalExtensionGetPeerDependencyFromEditor_dev(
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

    function getPeerDependencyFromEditor(editor, extensionName) {
      var builder =
        require("LexicalExtensionLexicalBuilder").LexicalBuilder.maybeFromEditor(
          editor,
        );
      if (!builder) return undefined;
      var peer = builder.extensionNameMap.get(extensionName);
      return peer ? peer.getExtensionDependency() : undefined;
    }

    function getPeerDependencyFromEditorOrThrow(editor, extensionName) {
      var dep = getPeerDependencyFromEditor(editor, extensionName);
      if (!(dep !== undefined)) {
        formatDevErrorMessage(
          "getPeerDependencyFromEditorOrThrow: Editor was not built with Extension " +
            extensionName,
        );
      }
      return dep;
    }

    exports.getPeerDependencyFromEditor = getPeerDependencyFromEditor;
    exports.getPeerDependencyFromEditorOrThrow =
      getPeerDependencyFromEditorOrThrow;
  },
  null,
);
