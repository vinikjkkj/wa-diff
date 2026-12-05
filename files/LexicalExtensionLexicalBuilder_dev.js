__d(
  "LexicalExtensionLexicalBuilder.dev",
  [
    "Lexical",
    "LexicalExtensionConfig",
    "LexicalExtensionInitialStateExtension",
  ],
  function $module_LexicalExtensionLexicalBuilder_dev(
    global,
    require,
    requireDynamic,
    requireLazy,
    module,
    exports,
  ) {
    "use strict";
    var _excluded = ["$initialEditorState", "onError", "onWarn"];
    function _readOnlyError(r) {
      throw new TypeError('"' + r + '" is read-only');
    }

    function formatDevErrorMessage(message) {
      throw new Error(message);
    }

    function readLexicalVersion() {
      var envLexicalVersion;
      try {
        envLexicalVersion = "0.54.0+dev.cjs";
      } catch (_unused) {}
      return envLexicalVersion != null
        ? envLexicalVersion
        : '"<unknown>+source"';
    }
    var LEXICAL_VERSION = readLexicalVersion();

    var UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);
    function deepThemeMergeInPlace(a, b) {
      if (
        a &&
        b &&
        !Array.isArray(b) &&
        typeof a === "object" &&
        typeof b === "object"
      ) {
        var aObj = a;
        var bObj = b;
        for (var k in bObj) {
          if (
            UNSAFE_KEYS.has(k) ||
            !Object.prototype.hasOwnProperty.call(bObj, k)
          ) {
            continue;
          }
          aObj[k] = deepThemeMergeInPlace(aObj[k], bObj[k]);
        }
        return a;
      }
      return b;
    }

    var ExtensionRepStateIds = {
      unmarked: 0,
      temporary: 1,
      permanent: 2,
      configured: 3,
      initialized: 4,
      built: 5,
      registered: 6,
      afterRegistration: 7,
    };
    function isExactlyUnmarkedExtensionRepState(state) {
      return state.id === ExtensionRepStateIds.unmarked;
    }
    function isExactlyTemporaryExtensionRepState(state) {
      return state.id === ExtensionRepStateIds.temporary;
    }
    function isExactlyPermanentExtensionRepState(state) {
      return state.id === ExtensionRepStateIds.permanent;
    }
    function isConfiguredExtensionRepState(state) {
      return state.id >= ExtensionRepStateIds.configured;
    }
    function isInitializedExtensionRepState(state) {
      return state.id >= ExtensionRepStateIds.initialized;
    }
    function isBuiltExtensionRepState(state) {
      return state.id >= ExtensionRepStateIds.built;
    }
    function isAfterRegistrationState(state) {
      return state.id >= ExtensionRepStateIds.afterRegistration;
    }
    function applyTemporaryMark(state) {
      if (!isExactlyUnmarkedExtensionRepState(state)) {
        formatDevErrorMessage(
          "LexicalBuilder: Can not apply a temporary mark from state id " +
            String(state.id) +
            " (expected " +
            String(ExtensionRepStateIds.unmarked) +
            " unmarked)",
        );
      }
      return Object.assign(state, {
        id: ExtensionRepStateIds.temporary,
      });
    }
    function applyPermanentMark(state) {
      if (!isExactlyTemporaryExtensionRepState(state)) {
        formatDevErrorMessage(
          "LexicalBuilder: Can not apply a permanent mark from state id " +
            String(state.id) +
            " (expected " +
            String(ExtensionRepStateIds.temporary) +
            " temporary)",
        );
      }
      return Object.assign(state, {
        id: ExtensionRepStateIds.permanent,
      });
    }
    function applyConfiguredState(state, config, registerState) {
      return Object.assign(state, {
        config: config,
        id: ExtensionRepStateIds.configured,
        registerState: registerState,
      });
    }
    function applyInitializedState(state, initResult, registerState) {
      return Object.assign(state, {
        id: ExtensionRepStateIds.initialized,
        initResult: initResult,
        registerState: registerState,
      });
    }
    function applyBuiltState(state, output, registerState) {
      return Object.assign(state, {
        id: ExtensionRepStateIds.built,
        output: output,
        registerState: registerState,
      });
    }
    function applyRegisteredState(state) {
      return Object.assign(state, {
        id: ExtensionRepStateIds.registered,
      });
    }
    function applyAfterRegistrationState(state) {
      return Object.assign(state, {
        id: ExtensionRepStateIds.afterRegistration,
      });
    }
    function rollbackToBuiltState(state) {
      return Object.assign(state, {
        id: ExtensionRepStateIds.built,
      });
    }
    var emptySet = new Set();
    var _ExtensionRep = (function () {
      function ExtensionRep(builder, extension) {
        this.builder = builder;
        this.extension = extension;
        this.configs = new Set();
        this.state = {
          id: ExtensionRepStateIds.unmarked,
        };
      }
      var _proto = ExtensionRep.prototype;
      _proto.mergeConfigs = function mergeConfigs() {
        var config = this.extension.config || {};
        var mergeConfig = this.extension.mergeConfig
          ? this.extension.mergeConfig.bind(this.extension)
          : require("Lexical").shallowMergeConfig;
        for (var cfg of this.configs) {
          config = mergeConfig(config, cfg);
        }
        return config;
      };
      _proto.init = function init(editorConfig) {
        var initialState = this.state;
        if (!isExactlyPermanentExtensionRepState(initialState)) {
          formatDevErrorMessage(
            "ExtensionRep: Can not configure from state id " +
              String(initialState.id),
          );
        }
        var initState = {
          getDependency: this.getInitDependency.bind(this),
          getDirectDependentNames: this.getDirectDependentNames.bind(this),
          getPeer: this.getInitPeer.bind(this),
          getPeerNameSet: this.getPeerNameSet.bind(this),
        };
        var buildState = babelHelpers["extends"]({}, initState, {
          getDependency: this.getDependency.bind(this),
          getInitResult: this.getInitResult.bind(this),
          getPeer: this.getPeer.bind(this),
        });

        var state = applyConfiguredState(
          initialState,
          this.mergeConfigs(),
          initState,
        );
        this.state = state;
        var initResult;
        if (this.extension.init) {
          initResult = this.extension.init(
            editorConfig,
            state.config,
            initState,
          );
        }
        this.state = applyInitializedState(state, initResult, buildState);
      };
      _proto.build = function build(editor) {
        var state = this.state;
        if (!(state.id === ExtensionRepStateIds.initialized)) {
          formatDevErrorMessage(
            "ExtensionRep: register called in state id " +
              String(state.id) +
              " (expected " +
              String(ExtensionRepStateIds.built) +
              " initialized)",
          );
        }
        var output;
        if (this.extension.build) {
          output = this.extension.build(
            editor,
            state.config,
            state.registerState,
          );
        }
        var registerState = babelHelpers["extends"]({}, state.registerState, {
          getOutput: function getOutput() {
            return output;
          },
          getSignal: this.getSignal.bind(this),
        });

        this.state = applyBuiltState(state, output, registerState);
      };
      _proto.register = function register(editor, signal) {
        var _this = this;
        this._signal = signal;
        var state = this.state;
        if (!(state.id === ExtensionRepStateIds.built)) {
          formatDevErrorMessage(
            "ExtensionRep: register called in state id " +
              String(state.id) +
              " (expected " +
              String(ExtensionRepStateIds.built) +
              " built)",
          );
        }
        var cleanup =
          this.extension.register &&
          this.extension.register(editor, state.config, state.registerState);
        this.state = applyRegisteredState(state);
        return function () {
          var afterRegistrationState = _this.state;
          if (
            !(
              afterRegistrationState.id ===
              ExtensionRepStateIds.afterRegistration
            )
          ) {
            formatDevErrorMessage(
              "ExtensionRep: rollbackToBuiltState called in state id " +
                String(state.id) +
                " (expected " +
                String(ExtensionRepStateIds.afterRegistration) +
                " afterRegistration)",
            );
          }
          _this.state = rollbackToBuiltState(afterRegistrationState);
          if (cleanup) {
            cleanup();
          }
        };
      };
      _proto.afterRegistration = function afterRegistration(editor) {
        var state = this.state;
        if (!(state.id === ExtensionRepStateIds.registered)) {
          formatDevErrorMessage(
            "ExtensionRep: afterRegistration called in state id " +
              String(state.id) +
              " (expected " +
              String(ExtensionRepStateIds.registered) +
              " registered)",
          );
        }
        var rval;
        if (this.extension.afterRegistration) {
          rval = this.extension.afterRegistration(
            editor,
            state.config,
            state.registerState,
          );
        }
        this.state = applyAfterRegistrationState(state);
        return rval;
      };
      _proto.getSignal = function getSignal() {
        if (!(this._signal !== undefined)) {
          formatDevErrorMessage(
            "ExtensionRep.getSignal() called before register",
          );
        }
        return this._signal;
      };
      _proto.getInitResult = function getInitResult() {
        if (!(this.extension.init !== undefined)) {
          formatDevErrorMessage(
            "ExtensionRep: getInitResult() called for Extension " +
              this.extension.name +
              " that does not define init",
          );
        }
        var state = this.state;
        if (!isInitializedExtensionRepState(state)) {
          formatDevErrorMessage(
            "ExtensionRep: getInitResult() called for ExtensionRep in state id " +
              String(state.id) +
              " < " +
              String(ExtensionRepStateIds.initialized) +
              " (initialized)",
          );
        }
        return state.initResult;
      };
      _proto.getInitPeer = function getInitPeer(name) {
        var rep = this.builder.extensionNameMap.get(name);
        return rep ? rep.getExtensionInitDependency() : undefined;
      };
      _proto.getExtensionInitDependency =
        function getExtensionInitDependency() {
          var state = this.state;
          if (!isConfiguredExtensionRepState(state)) {
            formatDevErrorMessage(
              "ExtensionRep: getExtensionInitDependency called in state id " +
                String(state.id) +
                " (expected >= " +
                String(ExtensionRepStateIds.configured) +
                " configured)",
            );
          }
          return {
            config: state.config,
          };
        };
      _proto.getPeer = function getPeer(name) {
        var rep = this.builder.extensionNameMap.get(name);
        return rep ? rep.getExtensionDependency() : undefined;
      };
      _proto.getInitDependency = function getInitDependency(dep) {
        var rep = this.builder.getExtensionRep(dep);
        if (!(rep !== undefined)) {
          formatDevErrorMessage(
            "LexicalExtensionBuilder: Extension " +
              this.extension.name +
              " missing dependency extension " +
              dep.name +
              " to be in registry",
          );
        }
        return rep.getExtensionInitDependency();
      };
      _proto.getDependency = function getDependency(dep) {
        var rep = this.builder.getExtensionRep(dep);
        if (!(rep !== undefined)) {
          formatDevErrorMessage(
            "LexicalExtensionBuilder: Extension " +
              this.extension.name +
              " missing dependency extension " +
              dep.name +
              " to be in registry",
          );
        }
        return rep.getExtensionDependency();
      };
      _proto.getState = function getState() {
        var state = this.state;
        if (!isAfterRegistrationState(state)) {
          formatDevErrorMessage(
            "ExtensionRep getState called in state id " +
              String(state.id) +
              " (expected " +
              String(ExtensionRepStateIds.afterRegistration) +
              " afterRegistration)",
          );
        }
        return state;
      };
      _proto.getDirectDependentNames = function getDirectDependentNames() {
        return this.builder.incomingEdges.get(this.extension.name) || emptySet;
      };
      _proto.getPeerNameSet = function getPeerNameSet() {
        var s = this._peerNameSet;
        if (!s) {
          s = new Set(
            (this.extension.peerDependencies || []).map(function (_ref) {
              var name = _ref[0];
              return name;
            }),
          );
          this._peerNameSet = s;
        }
        return s;
      };
      _proto.getExtensionDependency = function getExtensionDependency() {
        if (!this._dependency) {
          var state = this.state;
          if (!isBuiltExtensionRepState(state)) {
            formatDevErrorMessage(
              "Extension " +
                this.extension.name +
                " used as a dependency before build",
            );
          }
          this._dependency = {
            config: state.config,
            init: state.initResult,
            output: state.output,
          };
        }
        return this._dependency;
      };
      return ExtensionRep;
    })();

    var builderSymbol = Symbol["for"]("LexicalExtensionLexicalBuilder");

    function buildEditorFromExtensions() {
      for (
        var _len = arguments.length, extensions = new Array(_len), _key = 0;
        _key < _len;
        _key++
      ) {
        extensions[_key] = arguments[_key];
      }
      return _LexicalBuilder.fromExtensions(extensions).buildEditor();
    }

    function noop() {}

    function defaultOnError(err) {
      throw err;
    }

    function maybeWithBuilder(editor) {
      return editor;
    }
    function normalizeExtensionArgument(arg) {
      return Array.isArray(arg) ? arg : [arg];
    }
    var PACKAGE_VERSION = LEXICAL_VERSION;
    var _LexicalBuilder = (function () {
      function LexicalBuilder(roots) {
        this.outgoingConfigEdges = new Map();
        this.incomingEdges = new Map();
        this.extensionNameMap = new Map();
        this.conflicts = new Map();
        this.PACKAGE_VERSION = PACKAGE_VERSION;
        this.roots = roots;
        for (var extension of roots) {
          this.addExtension(extension);
        }
      }
      LexicalBuilder.fromExtensions = function fromExtensions(extensions) {
        var roots = [
          normalizeExtensionArgument(
            require("LexicalExtensionInitialStateExtension")
              .InitialStateExtension,
          ),
        ];
        for (var extension of extensions) {
          roots.push(normalizeExtensionArgument(extension));
        }
        return new LexicalBuilder(roots);
      };
      LexicalBuilder.maybeFromEditor = function maybeFromEditor(editor) {
        var builder = maybeWithBuilder(editor)[builderSymbol];
        if (builder) {
          if (!(builder.PACKAGE_VERSION === PACKAGE_VERSION)) {
            formatDevErrorMessage(
              "LexicalBuilder.fromEditor: The given editor was created with LexicalBuilder " +
                builder.PACKAGE_VERSION +
                " but this version is " +
                PACKAGE_VERSION +
                ". A project should have exactly one copy of LexicalBuilder",
            );
          }
          if (!(builder instanceof LexicalBuilder)) {
            formatDevErrorMessage(
              "LexicalBuilder.fromEditor: There are multiple copies of the same version of LexicalBuilder in your project, and this editor was created with another one. Your project, or one of its dependencies, has its package.json and/or bundler configured incorrectly.",
            );
          }
        }
        return builder;
      };
      LexicalBuilder.fromEditor = function fromEditor(editor) {
        var builder = LexicalBuilder.maybeFromEditor(editor);
        if (!(builder !== undefined)) {
          formatDevErrorMessage(
            "LexicalBuilder.fromEditor: The given editor was not created with LexicalBuilder",
          );
        }
        return builder;
      };
      var _proto2 = LexicalBuilder.prototype;
      _proto2.constructEditor = function constructEditor() {
        var _Object$assign;
        var _this$buildCreateEdit = this.buildCreateEditorArgs(),
          _$initialEditorState = _this$buildCreateEdit.$initialEditorState,
          _onError = _this$buildCreateEdit.onError,
          _onWarn = _this$buildCreateEdit.onWarn,
          editorConfig = babelHelpers.objectWithoutPropertiesLoose(
            _this$buildCreateEdit,
            _excluded,
          );
        var editor = Object.assign(
          require("Lexical").createEditor(
            babelHelpers["extends"](
              {},
              editorConfig,
              _onError
                ? {
                    onError: function onError(err) {
                      _onError(err, editor);
                    },
                  }
                : {},
              _onWarn
                ? {
                    onWarn: function onWarn(err) {
                      _onWarn(err, editor);
                    },
                  }
                : {},
            ),
          ),
          ((_Object$assign = {}),
          (_Object$assign[builderSymbol] = this),
          _Object$assign),
        );
        for (var extensionRep of this.sortedExtensionReps()) {
          extensionRep.build(editor);
        }
        return editor;
      };
      _proto2.buildEditor = function buildEditor() {
        var _Object$assign2;
        var disposeOnce = noop;
        function dispose() {
          try {
            disposeOnce();
          } finally {
            disposeOnce = noop;
          }
        }
        var editor = Object.assign(
          this.constructEditor(),
          ((_Object$assign2 = {
            dispose: dispose,
          }),
          (_Object$assign2[
            typeof Symbol === "function" ? Symbol.dispose : "@@dispose"
          ] = dispose),
          _Object$assign2),
        );
        disposeOnce = require("Lexical").mergeRegister(
          this.registerEditor(editor),
          function () {
            return editor.setRootElement(null);
          },
        );
        return editor;
      };
      _proto2.hasExtensionByName = function hasExtensionByName(name) {
        return this.extensionNameMap.has(name);
      };
      _proto2.getExtensionRep = function getExtensionRep(extension) {
        var rep = this.extensionNameMap.get(extension.name);
        if (rep) {
          if (!(rep.extension === extension)) {
            formatDevErrorMessage(
              "LexicalBuilder: A registered extension with name " +
                extension.name +
                " exists but does not match the given extension",
            );
          }
          return rep;
        }
      };
      _proto2.addEdge = function addEdge(
        fromExtensionName,
        toExtensionName,
        configs,
      ) {
        var outgoing = this.outgoingConfigEdges.get(fromExtensionName);
        if (outgoing) {
          var existing = outgoing.get(toExtensionName);
          if (existing) {
            existing.push.apply(existing, Array.from(configs));
          } else {
            outgoing.set(toExtensionName, configs);
          }
        } else {
          this.outgoingConfigEdges.set(
            fromExtensionName,
            new Map([[toExtensionName, configs]]),
          );
        }
        var incoming = this.incomingEdges.get(toExtensionName);
        if (incoming) {
          incoming.add(fromExtensionName);
        } else {
          this.incomingEdges.set(toExtensionName, new Set([fromExtensionName]));
        }
      };
      _proto2.addExtension = function addExtension(arg) {
        if (!(this._sortedExtensionReps === undefined)) {
          formatDevErrorMessage(
            "LexicalBuilder: addExtension called after finalization",
          );
        }
        var normalized = normalizeExtensionArgument(arg);
        var extension = normalized[0];
        if (!(typeof extension.name === "string")) {
          formatDevErrorMessage(
            "LexicalBuilder: extension name must be string, not " +
              typeof extension.name,
          );
        }
        var extensionRep = this.extensionNameMap.get(extension.name);
        if (
          !(extensionRep === undefined || extensionRep.extension === extension)
        ) {
          formatDevErrorMessage(
            "LexicalBuilder: Multiple extensions registered with name " +
              extension.name +
              ", names must be unique",
          );
        }
        if (!extensionRep) {
          extensionRep = new _ExtensionRep(this, extension);
          this.extensionNameMap.set(extension.name, extensionRep);
          var hasConflict = this.conflicts.get(extension.name);
          if (typeof hasConflict === "string") {
            {
              formatDevErrorMessage(
                "LexicalBuilder: extension " +
                  extension.name +
                  " conflicts with " +
                  hasConflict,
              );
            }
          }
          for (var name of extension.conflictsWith || []) {
            if (!!this.extensionNameMap.has(name)) {
              formatDevErrorMessage(
                "LexicalBuilder: extension " +
                  extension.name +
                  " conflicts with " +
                  name,
              );
            }
            this.conflicts.set(name, extension.name);
          }
          for (var dep of extension.dependencies || []) {
            var normDep = normalizeExtensionArgument(dep);
            this.addEdge(extension.name, normDep[0].name, normDep.slice(1));
            this.addExtension(normDep);
          }
          for (var _ref3 of extension.peerDependencies || []) {
            var depName = _ref3[0];
            var _config = _ref3[1];
            this.addEdge(extension.name, depName, _config ? [_config] : []);
          }
        }
      };
      _proto2.sortedExtensionReps = function sortedExtensionReps() {
        var _this2 = this;
        if (this._sortedExtensionReps) {
          return this._sortedExtensionReps;
        }

        var sortedExtensionReps = [];
        var _visit = function visit(rep, fromExtensionName) {
          var mark = rep.state;
          if (isExactlyPermanentExtensionRepState(mark)) {
            return;
          }
          var extensionName = rep.extension.name;
          if (!isExactlyUnmarkedExtensionRepState(mark)) {
            formatDevErrorMessage(
              "LexicalBuilder: Circular dependency detected for Extension " +
                extensionName +
                " from " +
                (fromExtensionName || "[unknown]"),
            );
          }
          mark = applyTemporaryMark(mark);
          rep.state = mark;
          var outgoingConfigEdges =
            _this2.outgoingConfigEdges.get(extensionName);
          if (outgoingConfigEdges) {
            for (var toExtensionName of outgoingConfigEdges.keys()) {
              var toRep = _this2.extensionNameMap.get(toExtensionName);

              if (toRep) {
                _visit(toRep, extensionName);
              }
            }
          }
          mark = applyPermanentMark(mark);
          rep.state = mark;
          sortedExtensionReps.push(rep);
        };
        for (var rep of this.extensionNameMap.values()) {
          if (isExactlyUnmarkedExtensionRepState(rep.state)) {
            _visit(rep);
          }
        }
        for (var _rep of sortedExtensionReps) {
          for (var _ref5 of this.outgoingConfigEdges.get(_rep.extension.name) ||
            []) {
            var toExtensionName = _ref5[0];
            var configs = _ref5[1];
            if (configs.length > 0) {
              var toRep = this.extensionNameMap.get(toExtensionName);
              if (toRep) {
                for (var _config2 of configs) {
                  toRep.configs.add(_config2);
                }
              }
            }
          }
        }
        for (var _ref7 of this.roots) {
          var extension = _ref7[0];
          var _configs = babelHelpers.arrayLikeToArray(_ref7).slice(1);
          if (_configs.length > 0) {
            var _toRep = this.extensionNameMap.get(extension.name);
            if (!(_toRep !== undefined)) {
              formatDevErrorMessage(
                "LexicalBuilder: Expecting existing ExtensionRep for " +
                  extension.name,
              );
            }
            for (var _config3 of _configs) {
              _toRep.configs.add(_config3);
            }
          }
        }
        this._sortedExtensionReps = sortedExtensionReps;
        return this._sortedExtensionReps;
      };
      _proto2.registerEditor = function registerEditor(editor) {
        var extensionReps = this.sortedExtensionReps();
        var controller = new AbortController();
        var cleanups = [
          function () {
            return controller.abort();
          },
        ];
        var signal = controller.signal;
        for (var extensionRep of extensionReps) {
          var cleanup = extensionRep.register(editor, signal);
          if (cleanup) {
            cleanups.push(cleanup);
          }
        }
        for (var _extensionRep of extensionReps) {
          var _cleanup = _extensionRep.afterRegistration(editor);
          if (_cleanup) {
            cleanups.push(_cleanup);
          }
        }
        return require("Lexical").mergeRegister.apply(
          require("Lexical"),
          Array.from(cleanups),
        );
      };
      _proto2.buildCreateEditorArgs = function buildCreateEditorArgs() {
        var config$1 = {};
        var nodes = new Set();
        var replacedNodes = new Map();
        var htmlExport = new Map();
        var htmlImport = {};
        var theme = {};
        var extensionReps = this.sortedExtensionReps();
        for (var extensionRep of extensionReps) {
          var extension = extensionRep.extension;
          if (extension.onError !== undefined) {
            config$1.onError = extension.onError;
          }
          if (extension.onWarn !== undefined) {
            config$1.onWarn = extension.onWarn;
          }
          if (extension.disableEvents !== undefined) {
            config$1.disableEvents = extension.disableEvents;
          }
          if (extension.parentEditor !== undefined) {
            config$1.parentEditor = extension.parentEditor;
          }
          if (extension.editable !== undefined) {
            config$1.editable = extension.editable;
          }
          if (extension.namespace !== undefined) {
            config$1.namespace = extension.namespace;
          }
          if (extension.$initialEditorState !== undefined) {
            config$1.$initialEditorState = extension.$initialEditorState;
          }
          if (extension.nodes) {
            for (var node of require("LexicalExtensionConfig").getNodeConfig(
              extension,
            )) {
              if (typeof node !== "function") {
                var conflictExtension = replacedNodes.get(node.replace);
                if (conflictExtension) {
                  {
                    formatDevErrorMessage(
                      "LexicalBuilder: Extension " +
                        extension.name +
                        " can not register replacement for node " +
                        node.replace.name +
                        " because " +
                        conflictExtension.extension.name +
                        " already did",
                    );
                  }
                }
                replacedNodes.set(node.replace, extensionRep);
              }
              nodes.add(node);
            }
          }
          if (extension.html) {
            if (extension.html["export"]) {
              for (var _ref9 of extension.html["export"].entries()) {
                var k = _ref9[0];
                var v = _ref9[1];
                htmlExport.set(k, v);
              }
            }
            if (extension.html["import"]) {
              Object.assign(htmlImport, extension.html["import"]);
            }
          }
          if (extension.theme) {
            deepThemeMergeInPlace(theme, extension.theme);
          }
        }
        if (Object.keys(theme).length > 0) {
          config$1.theme = theme;
        }
        if (nodes.size) {
          config$1.nodes = Array.from(nodes);
        }
        var hasImport = Object.keys(htmlImport).length > 0;
        var hasExport = htmlExport.size > 0;
        if (hasImport || hasExport) {
          config$1.html = {};
          if (hasImport) {
            config$1.html["import"] = htmlImport;
          }
          if (hasExport) {
            config$1.html["export"] = htmlExport;
          }
        }
        for (var _extensionRep2 of extensionReps) {
          _extensionRep2.init(config$1);
        }
        if (!config$1.onError) {
          config$1.onError = defaultOnError;
        }
        return config$1;
      };
      return LexicalBuilder;
    })();

    exports.LexicalBuilder = _LexicalBuilder;
    exports.buildEditorFromExtensions = buildEditorFromExtensions;
    exports.builderSymbol = builderSymbol;
  },
  null,
);
