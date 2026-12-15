import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { useReducedMotion } from 'motion/react';
import { projects } from '../data/projects';
import { Button } from './Button';
import { ProjectCard } from './ProjectCard';

const interval = 4000;
const duration = 460;
const wrapIndex = (index: number) => (index + projects.length) % projects.length;

export function ProjectCarousel() {
  const { state } = useLocation();
  const restoredIndex = projects.findIndex((project) => project.id === state?.projectId);
  const [index, setIndex] = useState(Math.max(0, restoredIndex));
  const [direction, setDirection] = useState<1 | -1 | null>(null);
  const [paused, setPaused] = useState(restoredIndex >= 0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();

  function move(next: 1 | -1) {
    if (direction !== null) return;
    if (reducedMotion) {
      setIndex((current) => wrapIndex(current + next));
    } else {
      setDirection(next);
    }
  }

  useEffect(() => {
    if (direction === null) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => wrapIndex(current + direction));
      setDirection(null);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [direction]);

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion || direction !== null) return;
    const timer = window.setTimeout(() => setDirection(1), interval);
    return () => window.clearTimeout(timer);
  }, [paused, hovered, focused, reducedMotion, direction, index]);

  const ordered = projects.map((_, offset) => projects[wrapIndex(index + offset)]);
  const before = projects[wrapIndex(index - 1)];

  return (
    <div className="carousel" aria-roledescription="캐러셀" aria-label="프로젝트 목록">
      <div
        className="carousel-window"
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}
      >
        <ul className="carousel-track" data-motion={direction ?? undefined}>
          <li aria-hidden="true" inert><ProjectCard project={before} /></li>
          {ordered.map((project) => (
            <li key={project.id}><ProjectCard project={project} /></li>
          ))}
          <li aria-hidden="true" inert><ProjectCard project={ordered[0]} /></li>
        </ul>
      </div>
      <div className="carousel-controls" lang="en">
        <Button onClick={() => move(-1)} aria-label="Previous project">Previous</Button>
        {!reducedMotion && <Button onClick={() => setPaused((current) => !current)}>{paused ? 'Play' : 'Pause'}</Button>}
        <Button onClick={() => move(1)} aria-label="Next project">Next</Button>
      </div>
    </div>
  );
}
