"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Управляет прокруткой при переходах между страницами.
 *
 * - Обычный переход (меню, кнопки, футер): страница открывается с самого верха.
 * - Переход по ссылке с якорем (например, «Контакты» → #kontakty): прокрутка к этому блоку.
 * - Смена языка RU ⇄ KG: пользователь остаётся на том же блоке страницы
 *   (позиция сохраняется в saveLangScroll() перед переходом).
 * - Кнопки «Назад/Вперёд» браузера: не вмешиваемся, позицию восстанавливает браузер/Next.
 */

const KEY = "balans:lang-scroll";

type Saved = { to: string; index: number; ratio: number; y: number };

/** Блоки страницы, по которым сопоставляется позиция между языками (структура RU и KY одинакова). */
function blocks(): HTMLElement[] {
  const main = document.getElementById("main");
  return main ? (Array.from(main.children) as HTMLElement[]) : [];
}

const headerOffset = () => document.querySelector("header")?.getBoundingClientRect().height ?? 0;

function scrollInstant(top: number) {
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" });
}

/** Вызывается при клике по RU/KG: запоминаем блок в верхней части экрана и смещение внутри него. */
export function saveLangScroll(to: string) {
  try {
    const line = window.scrollY + headerOffset();
    const list = blocks();
    let index = -1;
    let ratio = 0;
    list.forEach((el, i) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const h = el.offsetHeight || 1;
      if (top <= line && line < top + h) {
        index = i;
        ratio = (line - top) / h;
      }
    });
    const saved: Saved = { to, index, ratio, y: window.scrollY };
    sessionStorage.setItem(KEY, JSON.stringify(saved));
  } catch {
    /* sessionStorage недоступен — просто откроется верх страницы */
  }
}

function restoreLangScroll(pathname: string): boolean {
  let saved: Saved | null = null;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) {
      sessionStorage.removeItem(KEY);
      saved = JSON.parse(raw) as Saved;
    }
  } catch {
    return false;
  }
  if (!saved || saved.to !== pathname) return false;

  const apply = () => {
    const el = saved.index >= 0 ? blocks()[saved.index] : undefined;
    if (!el) return scrollInstant(saved.y);
    const top = el.getBoundingClientRect().top + window.scrollY;
    scrollInstant(top + saved.ratio * el.offsetHeight - headerOffset());
  };
  apply();
  // Повтор после загрузки шрифтов/картинок, если высота блоков изменилась
  requestAnimationFrame(() => requestAnimationFrame(apply));
  return true;
}

function scrollToHashOrTop() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
  else scrollInstant(0);
}

export function ScrollManager() {
  const pathname = usePathname();
  const first = useRef(true);
  const popped = useRef(false);

  useEffect(() => {
    const onPop = () => {
      popped.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    // Смена языка (работает и при мягком переходе, и при полной перезагрузке страницы)
    if (restoreLangScroll(pathname)) {
      first.current = false;
      popped.current = false;
      return;
    }
    if (first.current) {
      // Первая загрузка: браузер сам обрабатывает якорь и перезагрузку
      first.current = false;
      return;
    }
    if (popped.current) {
      popped.current = false;
      return;
    }
    scrollToHashOrTop();
  }, [pathname]);

  return null;
}
