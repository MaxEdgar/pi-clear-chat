import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { unlink } from "node:fs/promises";

export default function (pi: ExtensionAPI) {
  pi.registerCommand("clear", {
    description: "Delete this chat and start a new one",
    handler: async (_args, ctx) => {
      await ctx.waitForIdle();
      const oldFile = ctx.sessionManager.getSessionFile();
      const ok = await ctx.ui.confirm("Clear chat?", "This deletes the current chat permanently.");
      if (!ok) return;

      await ctx.newSession({
        withSession: async (newCtx) => {
          if (oldFile) await unlink(oldFile).catch(() => {});
          newCtx.ui.notify("Chat cleared", "info");
        },
      });
    },
  });
}
