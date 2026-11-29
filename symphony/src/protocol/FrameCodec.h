#pragma once

#include <QByteArray>
#include <QString>

namespace symphony {

// Content-Length framing shared by LSP (JSON-RPC) and DAP.
enum class FrameStatus {
  NeedMore,
  Ok,
  Corrupt,
};

class FrameCodec {
 public:
  FrameCodec() = delete;

  [[nodiscard]] static QByteArray encode(const QByteArray& payload);
  // On NeedMore the buffer is unchanged. On Ok the frame is removed and payload is set.
  // On Corrupt the bad header is dropped and error is set.
  [[nodiscard]] static FrameStatus takeFrame(QByteArray* buffer, QByteArray* payload, QString* error);
};

}  // namespace symphony
