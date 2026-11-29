cmake_minimum_required(VERSION 3.25)

# /dev/null: Symphony
# Configure (Ninja, Release):
#   cmake -S . -B build -G Ninja -DCMAKE_BUILD_TYPE=Release
#   cmake --build build
# Headless config check (no window):
#   ./build/devnull-symphony --verify-config

project(DevNullSymphony
  VERSION 0.1.0
  DESCRIPTION "/dev/null: Symphony — multi-AI desktop IDE"
  LANGUAGES CXX
)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

if(NOT CMAKE_BUILD_TYPE AND NOT CMAKE_CONFIGURATION_TYPES)
  set(CMAKE_BUILD_TYPE Release CACHE STRING "Build type" FORCE)
  set_property(CACHE CMAKE_BUILD_TYPE PROPERTY STRINGS Debug Release RelWithDebInfo MinSizeRel)
endif()

if(MSVC)
  add_compile_options(/W4 /permissive- /EHsc /utf-8 /Zc:__cplusplus)
  add_compile_definitions(NOMINMAX WIN32_LEAN_AND_MEAN _CRT_SECURE_NO_WARNINGS)
  set(CMAKE_CXX_FLAGS_RELEASE "${CMAKE_CXX_FLAGS_RELEASE} /O2")
else()
  add_compile_options(-Wall -Wextra -Wpedantic -Wshadow -Wnon-virtual-dtor)
  set(CMAKE_CXX_FLAGS_RELEASE "${CMAKE_CXX_FLAGS_RELEASE} -O3")
  if(CMAKE_CXX_COMPILER_ID MATCHES "GNU|Clang")
    add_compile_options(-fno-plt)
  endif()
endif()

include(CheckIPOSupported)
check_ipo_supported(RESULT SYMPHONY_IPO_OK OUTPUT SYMPHONY_IPO_ERR)
if(SYMPHONY_IPO_OK)
  set(CMAKE_INTERPROCEDURAL_OPTIMIZATION_RELEASE ON)
endif()

set(CMAKE_AUTOMOC ON)
set(CMAKE_AUTORCC ON)
set(CMAKE_AUTOUIC ON)

find_package(Qt6 6.5 REQUIRED COMPONENTS Widgets)
qt_standard_project_setup()

option(SYMPHONY_ENABLE_WEBENGINE
  "Link Qt WebEngine so HandlerDock can attach live provider pages"
  OFF
)

option(SYMPHONY_SELF_BUILD
  "Configure started by the in-app self compiler"
  OFF
)

qt_add_executable(devnull-symphony
  src/main.cpp
  src/theme/ThemeEngine.h
  src/theme/ThemeEngine.cpp
  src/bridge/DomBridge.h
  src/bridge/DomBridge.cpp
  src/bridge/InterfaceScanner.h
  src/bridge/InterfaceScanner.cpp
  src/orchestrator/OrchestratorEngine.h
  src/orchestrator/OrchestratorEngine.cpp
  src/orchestrator/DebateJournal.h
  src/orchestrator/DebateJournal.cpp
  src/dock/HandlerDock.h
  src/dock/HandlerDock.cpp
  src/dock/ProjectTree.h
  src/dock/ProjectTree.cpp
  src/dock/ConsoleDock.h
  src/dock/ConsoleDock.cpp
  src/dock/SimDock.h
  src/dock/SimDock.cpp
  src/dock/BrainDock.h
  src/dock/BrainDock.cpp
  src/dock/DesignDock.h
  src/dock/DesignDock.cpp
  src/dock/CommandPalette.h
  src/dock/CommandPalette.cpp
  src/dock/SettingsDialog.h
  src/dock/SettingsDialog.cpp
  src/brain/LocalEmbedder.h
  src/brain/LocalEmbedder.cpp
  src/brain/Cabla.h
  src/brain/Cabla.cpp
  src/brain/CassBrain.h
  src/brain/CassBrain.cpp
  src/brain/SettingsStore.h
  src/brain/SettingsStore.cpp
  src/sim/GuestRun.h
  src/sim/GuestRun.cpp
  src/editor/CodeEditor.h
  src/editor/CodeEditor.cpp
  src/editor/EditorTabs.h
  src/editor/EditorTabs.cpp
  src/editor/DiffEngine.h
  src/editor/DiffEngine.cpp
  src/editor/PatchReview.h
  src/editor/PatchReview.cpp
  src/protocol/FrameCodec.h
  src/protocol/FrameCodec.cpp
  src/build/BuildRunner.h
  src/build/BuildRunner.cpp
  src/crypto/Sha256.h
  src/crypto/Sha256.cpp
  src/sign/ArtifactSigner.h
  src/sign/ArtifactSigner.cpp
  src/update/SelfUpdater.h
  src/update/SelfUpdater.cpp
  src/lsp/LspClient.h
  src/lsp/LspClient.cpp
  src/dap/DapClient.h
  src/dap/DapClient.cpp
  src/window/MainWindow.h
  src/window/MainWindow.cpp
  resources/symphony.qrc
)

target_include_directories(devnull-symphony PRIVATE
  "${CMAKE_CURRENT_SOURCE_DIR}/src"
)

target_compile_definitions(devnull-symphony PRIVATE
  SYMPHONY_VERSION="${PROJECT_VERSION}"
  SYMPHONY_APP_NAME="/dev/null: Symphony"
)

if(SYMPHONY_SELF_BUILD)
  target_compile_definitions(devnull-symphony PRIVATE SYMPHONY_SELF_BUILD=1)
endif()

target_link_libraries(devnull-symphony PRIVATE Qt6::Widgets)

if(SYMPHONY_ENABLE_WEBENGINE)
  find_package(Qt6 6.5 REQUIRED COMPONENTS WebEngineWidgets)
  target_link_libraries(devnull-symphony PRIVATE Qt6::WebEngineWidgets)
  target_compile_definitions(devnull-symphony PRIVATE SYMPHONY_HAS_WEBENGINE=1)
endif()

if(WIN32)
  target_link_libraries(devnull-symphony PRIVATE dwmapi)
endif()

add_custom_command(TARGET devnull-symphony POST_BUILD
  COMMAND ${CMAKE_COMMAND} -E copy_directory
          "${CMAKE_CURRENT_SOURCE_DIR}/resources/config"
          "$<TARGET_FILE_DIR:devnull-symphony>/config"
  COMMENT "Copy workspace_modes.json and ai_selectors.json beside the binary"
)

install(TARGETS devnull-symphony RUNTIME DESTINATION bin)
install(DIRECTORY resources/config/ DESTINATION bin/config)
