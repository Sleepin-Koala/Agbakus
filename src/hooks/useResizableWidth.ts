import { useCallback, useRef, useState } from "react";
import type {
  PointerEvent as ReactPointerEvent,
  KeyboardEvent as ReactKeyboardEvent,
} from "react";

type Options = {
  initialWidth: number;
  minWidth: number;
  maxWidth: number;
  step?: number;
};

type DragState = {
  pointerId: number;
  startX: number;
  startWidth: number;
};

const clamp = (value: number, min: number, max: number) => {
  return Math.min(Math.max(value, min), max);
};

export function useResizableWidth({
  initialWidth,
  minWidth,
  maxWidth,
  step = 10,
}: Options) {
  const [width, setWidth] = useState(() =>
    clamp(initialWidth, minWidth, maxWidth)
  );

  const [isResizing, setIsResizing] = useState(false);

  // Informations nécessaires pendant un drag.
  const dragRef = useRef<DragState | null>(null);

  // Début du déplacement.
  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      // On ignore les clics droits.
      if (event.button !== 0) return;

      event.preventDefault();

      // Continue à recevoir les événements même si le pointeur
      // sort de la poignée.
      event.currentTarget.setPointerCapture(event.pointerId);

      dragRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startWidth: width,
      };

      setIsResizing(true);
    },
    [width]
  );

  // Déplacement de la souris / du pointeur.
  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;

      if (!drag || drag.pointerId !== event.pointerId) return;

      const deltaX = event.clientX - drag.startX;

      const newWidth = clamp(
        drag.startWidth + deltaX,
        minWidth,
        maxWidth
      );

      setWidth(newWidth);
    },
    [minWidth, maxWidth]
  );

  // Fin du déplacement.
  const stopResizing = useCallback(() => {
    dragRef.current = null;
    setIsResizing(false);
  }, []);

  const onPointerUp = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (dragRef.current?.pointerId !== event.pointerId) return;

      stopResizing();
    },
    [stopResizing]
  );

  const onPointerCancel = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (dragRef.current?.pointerId !== event.pointerId) return;

      stopResizing();
    },
    [stopResizing]
  );

  // Redimensionnement au clavier.
  const onKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLDivElement>) => {
      const increment = event.shiftKey ? step * 3 : step;

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          setWidth((current) =>
            clamp(current - increment, minWidth, maxWidth)
          );
          break;

        case "ArrowRight":
          event.preventDefault();
          setWidth((current) =>
            clamp(current + increment, minWidth, maxWidth)
          );
          break;

        case "Home":
          event.preventDefault();
          setWidth(minWidth);
          break;

        case "End":
          event.preventDefault();
          setWidth(maxWidth);
          break;
      }
    },
    [step, minWidth, maxWidth]
  );

  // Double-clic : retour à la largeur initiale.
  const onDoubleClick = useCallback(() => {
    setWidth(clamp(initialWidth, minWidth, maxWidth));
  }, [initialWidth, minWidth, maxWidth]);

  return {
    width,
    isResizing,

    handleProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onKeyDown,
      onDoubleClick,
    },
  };
}