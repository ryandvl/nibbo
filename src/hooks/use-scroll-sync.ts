import { useEffect } from "react";

export function useScrollSync(firstElement: HTMLElement | null, secondElement: HTMLElement | null) {
  useEffect(() => {
    if (!firstElement || !secondElement) return;

    let ignored: HTMLElement | null = null;

    function sync(source: HTMLElement, target: HTMLElement) {
      if (ignored === source) {
        ignored = null;
        return;
      }

      const sourceMax = source.scrollHeight - source.clientHeight;
      const targetMax = target.scrollHeight - target.clientHeight;

      if (sourceMax <= 0) return;

      const previous = target.scrollTop;
      target.scrollTop = (source.scrollTop / sourceMax) * targetMax;

      if (target.scrollTop !== previous) ignored = target;
    }

    const handleFirstElement = () => sync(firstElement, secondElement);
    const handleSecondElement = () => sync(secondElement, firstElement);

    firstElement.addEventListener("scroll", handleFirstElement);
    secondElement.addEventListener("scroll", handleSecondElement);

    return () => {
      firstElement.removeEventListener("scroll", handleFirstElement);
      secondElement.removeEventListener("scroll", handleSecondElement);
    };
  }, [firstElement, secondElement]);
}
