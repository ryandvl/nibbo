import { type ReactNode, useCallback, useState } from "react";

import { EditorScreen, WelcomeScreen } from "@/screens";
import { FooterBar, TitleBar, Toolbar } from "@/components";
import { FilesProvider, ThemeProvider } from "@/contexts";

type TScreen = "welcome" | "editor";

export function App() {
  const [screen, setScreen] = useState<TScreen>("welcome");

  const goToEditor = useCallback(() => setScreen("editor"), []);

  const screens: Record<TScreen, ReactNode> = {
    welcome: <WelcomeScreen onFinish={goToEditor} />,
    editor: <EditorScreen />,
  };

  return (
    <ThemeProvider>
      <FilesProvider>
        <div className="flex h-full flex-col">
          <TitleBar>{screen === "editor" && <Toolbar />}</TitleBar>

          <div className="min-h-0 flex-1">{screens[screen]}</div>

          {screen === "editor" && <FooterBar />}
        </div>
      </FilesProvider>
    </ThemeProvider>
  );
}
