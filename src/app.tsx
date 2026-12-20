import { type ReactNode, useCallback, useState } from "react";

import { EditorScreen, WelcomeScreen } from "./screens";
import { TitleBar, Toolbar } from "./components";

type TScreen = "welcome" | "editor"

export function App() {
  const [screen, setScreen] = useState<TScreen>("welcome")

  const goToEditor = useCallback(() => setScreen("editor"), []);

  const screens: Record<TScreen, ReactNode> = {
    welcome: <WelcomeScreen onFinish={goToEditor} />,
    editor: <EditorScreen />
  }

  return (
    <div className="flex flex-col h-full">
      <TitleBar>
        {screen === "editor" && <Toolbar />}
      </TitleBar>

      <div className="min-h-0 flex-1">{screens[screen]}</div>
    </div>
  )
}

