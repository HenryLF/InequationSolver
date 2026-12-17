import { useEffect } from "preact/hooks";
import { inequationTex } from "solver-math/inequation";
import { translate } from "../i18n";
import { useSolver } from "../store";
import Drawing from "./Drawing";
import History from "./History";
import HistoryActions from "./HistoryActions";
import InequationForm from "./InequationForm";
import KaTeX from "./KaTeX";
import LanguageSwitch from "./LanguageSwitch";
import OperationBar from "./OperationBar";
import StatusBanner from "./StatusBanner";

export default function App() {
  const lang = useSolver((s) => s.lang);
  const steps = useSolver((s) => s.steps);
  const historyOpen = useSolver((s) => s.historyOpen);
  const current = steps[steps.length - 1];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translate(lang, "app.title");
  }, [lang]);

  return (
    <div class="app">
      <header class="app__header">
        <h1 class="app__title">{translate(lang, "app.title")}</h1>
        <LanguageSwitch />
      </header>
      {current === undefined ? (
        <InequationForm />
      ) : (
        <main class="app__main">
          <div class="app__content">
            <KaTeX
              class="app__equation"
              tex={inequationTex(current.inequation)}
            />
            <StatusBanner />
            <Drawing />
            <OperationBar />
            <HistoryActions />
          </div>
          <div class={`app__side${historyOpen ? "" : " app__side--collapsed"}`}>
            <History />
          </div>
        </main>
      )}
    </div>
  );
}
