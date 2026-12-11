'use client';

import { useEffect } from 'react';
import './MaskedHeadings.css';

const SELECTOR = 'main h2,main h3,main h4,main h5,main h6';

function prepareHeading(heading, observe) {
  if (heading.hasAttribute('data-masked-heading')) return;
  // a heading laid out as a row or grid (a step number beside its text) would make every word its own item that can't wrap: leave it whole
  if (/flex|grid/.test(getComputedStyle(heading).display)) return;
  heading.setAttribute('data-masked-heading', '');
  const ink = getComputedStyle(heading).color;
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim() || node.parentElement?.closest('script,style,svg,[aria-hidden="true"]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  // a text node that starts right after a word (no space: "West Hollywood" + ", start to finish.") joins that word's span,
  // so the comma can never wrap onto a line of its own
  let lastWord = null;
  let lastEndsInWord = false;
  nodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    node.nodeValue.split(/(\s+)/).forEach((part, index) => {
      if (!part) return;
      if (/^\s+$/.test(part)) fragment.append(document.createTextNode(part));
      else if (index === 0 && lastWord && lastEndsInWord && lastWord.parentElement === node.parentElement) {
        lastWord.textContent += part;
        lastWord.dataset.word = lastWord.textContent;
      } else {
        const word = document.createElement('span');
        word.className = 'masked-heading-word';
        word.textContent = part;
        word.dataset.word = part;
        word.style.setProperty('--masked-ink', ink);
        word.style.setProperty('--masked-delay', `${index * 45}ms`);
        fragment.append(word);
        lastWord = word;
      }
    });
    lastEndsInWord = !/\s$/.test(node.nodeValue);
    node.replaceWith(fragment);
  });
  observe(heading);
}

export default function MaskedHeadings() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    const seen = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.dataset.maskedHeading = 'in';
        seen.unobserve(target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    const prepare = (root = document) => {
      if (root.matches?.(SELECTOR)) prepareHeading(root, (heading) => seen.observe(heading));
      root.querySelectorAll?.(SELECTOR).forEach((heading) => prepareHeading(heading, (item) => seen.observe(item)));
    };
    prepare();
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(({ addedNodes }) => addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) prepare(node);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => { observer.disconnect(); seen.disconnect(); };
  }, []);

  return null;
}
